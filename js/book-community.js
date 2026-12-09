(() => {
  const section = document.getElementById("community-vocabulary");
  if (!section) return;
  const ui = section.querySelector("[data-book-community-ui]");
  const status = section.querySelector("[data-book-community-status]");
  const list = section.querySelector("[data-book-community-items]");
  const refresh = section.querySelector("[data-book-community-refresh]");
  const messages = new Map(Array.from(section.querySelectorAll("template[data-community-message]"),
    template => [template.dataset.communityMessage, template.content]));
  const label = key => messages.get(key).cloneNode(true);
  const show = key => status.replaceChildren(...(key ? [label(key)] : []));

  function sourceUrl(value) {
    if (typeof value !== "string" || !/^https?:\/\//i.test(value) || /[\s\\]/u.test(value)) return null;
    try {
      const url = new URL(value);
      const host = url.hostname.replace(/\.$/, "");
      if (url.username || url.password || url.port || value.slice(value.indexOf("//") + 2).split(/[/?#]/,1)[0].includes("@") ||
          !/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z](?:[a-z0-9-]*[a-z0-9])?$/i.test(host) ||
          /(?:^|\.)(?:localhost|local|internal|lan|home|test|invalid|onion)$/i.test(host)) return null;
      return url.href;
    } catch {
      return null;
    }
  }

  function paragraph(content) {
    const node = document.createElement("p");
    node.append(content);
    return node;
  }

  function card(item) {
    const article = document.createElement("article");
    article.className = "card";
    const title = document.createElement("h3");
    title.append(item.title || label("untitled"));
    article.append(paragraph(label("label")),title,paragraph(item.alias || label("anonymous")));
    for (const text of [item.body,item.relation]) {
      if (typeof text === "string" && text) article.append(paragraph(text));
    }
    const url = sourceUrl(item.link);
    if (url) {
      const link = document.createElement("a");
      link.href = url;
      link.rel = "nofollow ugc noreferrer";
      link.append(label("source"));
      article.append(paragraph(link),paragraph(url));
    } else {
      article.append(paragraph(label(item.link ? "invalid-source" : "no-source")));
    }
    return article;
  }

  let loading = false;
  async function load() {
    if (loading) return;
    loading = true;
    refresh.disabled = true;
    list.replaceChildren();
    show("loading");
    try {
      const response = await fetch("/api/inspiration",{cache:"no-store",signal:AbortSignal.timeout(12000)});
      if (!response.ok) throw new Error("Community list unavailable");
      const {items} = await response.json();
      if (!Array.isArray(items)) throw new Error("Invalid community list");
      const vocabulary = items.filter(item => Array.isArray(item?.categories) && item.categories.includes("vocabulary"));
      list.replaceChildren(...vocabulary.map(card));
      show(vocabulary.length ? "" : "empty");
    } catch {
      show("unavailable");
    } finally {
      loading = false;
      refresh.disabled = false;
    }
  }

  refresh.addEventListener("click", () => {
    observer?.disconnect();
    load();
  });
  ui.hidden = false;
  const observer = typeof IntersectionObserver === "function" ? new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    load();
  },{rootMargin:"150px"}) : null;
  if (location.hash === "#community-vocabulary") {
    section.scrollIntoView({behavior:"instant"});
    load();
  } else if (observer) observer.observe(section);
  else load();
})();
