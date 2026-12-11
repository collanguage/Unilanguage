(() => {
  const page = document.querySelector("[data-inspiration-enabled]");
  if (!page) return;

  const find = selector => page.querySelector(selector);
  const ui = find("[data-inspiration-ui]");
  const draft = find("[data-draft]");
  const previewForm = find("[data-preview]");
  const manager = find("[data-manage]");
  const withdrawal = find("[data-withdraw]");
  const reportForm = find("[data-report]");
  const credentialResult = find("[data-credential-result]");
  const credentialOutput = find("[data-credential-output]");
  const savedCheckbox = find("[data-save-code]");
  const copyStatus = find("[data-copy-status]");
  const feed = find("[data-feed]");
  const filter = find("[data-inspiration-filter]");
  const categories = new Set(Array.from(filter.options, option => option.value).filter(value => value !== "all"));
  const itemCategories = item => {
    const known = Array.isArray(item.categories) ? item.categories.filter(category => categories.has(category)) : [];
    return known.length ? known : ["other"];
  };
  const requestedCategory = new URL(location.href).searchParams.get("category");
  filter.value = categories.has(requestedCategory) ? requestedCategory : "all";
  let loadedItems = null;
  const status = find("[data-inspiration-status]");
  const templates = new Map(Array.from(page.querySelectorAll("template[data-idea-message]"),
    template => [template.dataset.ideaMessage, template]));
  const message = key => templates.get(key)?.content.cloneNode(true);
  let draftApproval, owner, reportedId, pending, draftKey;
  let refreshVersion = 0;

  function show(target, key) {
    target.replaceChildren(...(key ? [message(key) ?? message("unavailable")] : []));
  }

  async function request(input) {
    const response = await fetch("/api/inspiration", input ? {
      method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(input),
      cache:"no-store", signal:AbortSignal.timeout(12000),
    } : {cache:"no-store", signal:AbortSignal.timeout(12000)});
    const data = await response.json();
    if (!response.ok) throw new Error(data.code);
    return data;
  }

  function article(item, withReport = false) {
    const node = document.createElement("article");
    node.className = "card";
    const label = document.createElement("p");
    show(label,"label");
    const title = document.createElement("h3");
    const firstLine = Array.from(item.body.split(/\r?\n/)[0]).slice(0,60).join("");
    if (item.title || firstLine) title.textContent = item.title || firstLine;
    else show(title,item.kind);
    const alias = document.createElement("p");
    if (item.alias) alias.textContent = item.alias;
    else show(alias,"anonymous");
    const body = document.createElement("p");
    body.className = "inspiration-text";
    body.textContent = item.body;
    node.append(label,title,alias);
    const tags = document.createElement("ul");
    tags.className = "inspiration-categories";
    for (const category of itemCategories(item)) {
      const tag = document.createElement("li");
      show(tag,"category-"+category);
      tags.append(tag);
    }
    node.append(tags);
    if (item.body) node.append(body);
    if (item.relation) {
      const relation = document.createElement("p");
      relation.className = "inspiration-text";
      const label = document.createElement("strong");
      show(label,"relation-label");
      const description = document.createElement("span");
      description.textContent = item.relation;
      relation.append(label, " · ", description);
      node.append(relation);
    }
    if (item.link && URL.canParse(item.link) && /^https?:\/\//.test(item.link)) {
      const work = document.createElement("a");
      work.href = item.link;
      work.rel = "nofollow ugc noreferrer";
      show(work,"work-link");
      const destination = document.createElement("span");
      destination.textContent = item.link;
      const paragraph = document.createElement("p");
      paragraph.className = "inspiration-work";
      paragraph.append(work, " ", destination);
      node.append(paragraph);
    }
    if (withReport) {
      const button = document.createElement("button");
      button.type = "button";
      show(button,"report");
      button.addEventListener("click", () => {
        if (pending) return;
        reportedId = item.id;
        reportForm.hidden = false;
        reportForm.reset();
        reportForm.elements.reason.focus();
      });
      node.append(button);
    }
    return node;
  }

  function renderFeed() {
    const visible = filter.value === "all" ? loadedItems :
      loadedItems.filter(item => itemCategories(item).includes(filter.value));
    feed.replaceChildren(...visible.map(item => article(item,true)));
    show(find("[data-feed-status]"), visible.length ? "" : filter.value === "all" ? "empty" : "empty-category");
  }

  filter.addEventListener("change", () => {
    const url = new URL(location.href);
    if (filter.value === "all") url.searchParams.delete("category");
    else url.searchParams.set("category",filter.value);
    history.replaceState(history.state,"",url);
    if (loadedItems) renderFeed();
  });

  async function refresh() {
    const version = ++refreshVersion;
    show(find("[data-feed-status]"), "loading");
    loadedItems = null;
    feed.replaceChildren();
    try {
      const {items} = await request();
      if (version !== refreshVersion) return;
      loadedItems = items;
      renderFeed();
    } catch {
      if (version === refreshVersion) show(find("[data-feed-status]"), "unavailable");
    }
  }

  function invalidate() {
    draftApproval = null;
    previewForm.hidden = true;
    previewForm.reset();
    credentialOutput.value = "";
    credentialResult.open = false;
    savedCheckbox.hidden = true;
    show(copyStatus,"");
    credentialResult.hidden = true;
  }

  function updateShareFields() {
    const hasWork = draft.elements.kind.value !== "text";
    find("[data-work-link]").hidden = !hasWork;
    draft.elements.link.disabled = !hasWork;
    draft.elements.link.required = hasWork;
    find("[data-work-relation]").hidden = !hasWork;
    draft.elements.relation.disabled = !hasWork;
    draft.elements.relation.required = hasWork;
    draft.elements.body.required = !hasWork;
  }

  function resetDraft() {
    owner = null;
    draftKey = null;
    invalidate();
    withdrawal.hidden = true;
    withdrawal.reset();
    draft.reset();
    updateShareFields();
    draft.elements.alias.readOnly = false;
    find('[data-command="cancel"]').hidden = true;
  }

  function submit(form, action) {
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (pending) return;
      pending = true;
      event.submitter?.setAttribute("disabled", "");
      show(status,"loading");
      try { await action(); }
      catch (error) { show(status,error.message); status.focus(); }
      finally {
        event.submitter?.removeAttribute("disabled");
        pending = false;
      }
    });
  }

  draft.addEventListener("input", () => { updateShareFields(); invalidate(); });
  submit(draft, async () => {
    const fields = Object.fromEntries(new FormData(draft));
    fields.title = fields.title.trim();
    fields.alias = fields.alias.trim();
    fields.body = fields.body.trim();
    const existing = owner;
    if (!existing && !draftKey) {
      const bytes = crypto.getRandomValues(new Uint8Array(32));
      const credential = btoa(String.fromCharCode(...bytes)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/, "");
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(credential));
      const keyHash = Array.from(new Uint8Array(digest), value => value.toString(16).padStart(2,"0")).join("");
      draftKey = {credential,keyHash};
    }
    const authorization = existing ?? {keyHash:draftKey.keyHash};
    const {item,proof,held} = await request({action:"preview", ...fields, ...authorization});
    const current = Object.fromEntries(new FormData(draft));
    current.title = current.title.trim();
    current.alias = current.alias.trim();
    current.body = current.body.trim();
    if (owner !== existing || Object.keys(fields).some(key => fields[key] !== current[key])) {
      show(status,"confirm");
      return;
    }
    draftApproval = {...fields,...authorization,proof};
    credentialResult.hidden = Boolean(existing);
    savedCheckbox.hidden = Boolean(existing);
    if (!existing) credentialOutput.value = item.id + "." + draftKey.credential;
    find("[data-preview-content]").replaceChildren(article(item));
    show(find("[data-preview-screening]"),held ? "preview-held" : "");
    show(previewForm.querySelector('button[type="submit"]'),held ? "review-button" : "publish-button");
    previewForm.hidden = false;
    previewForm.querySelector("h3").focus();
    show(status,"preview");
  });

  submit(previewForm, async () => {
    if (!draftApproval || !previewForm.elements.confirmed.checked) throw new Error("confirm");
    if (!owner && !previewForm.elements.saved.checked) {
      credentialResult.open = true;
      previewForm.elements.saved.focus();
      show(status,"save-code");
      return;
    }
    let result;
    try {
      result = await request({action:"publish",...draftApproval,confirmed:true});
    } catch (error) {
      if (["confirm","content-duplicate"].includes(error.message)) invalidate();
      throw error;
    }
    resetDraft();
    show(status,result.held ? "held" : "published");
    status.focus();
    await refresh();
  });

  submit(manager, async () => {
    const [id,credential,extra] = manager.elements.code.value.trim().split(".");
    if (extra !== undefined || !id || !credential) throw new Error("credential");
    const {item,held} = await request({action:"manage",id,credential});
    resetDraft();
    owner = {id,credential,version:item.version};
    manager.reset();
    draft.elements.title.value = item.title;
    draft.elements.body.value = item.body;
    draft.elements.kind.value = item.kind;
    draft.elements.link.value = item.link;
    draft.elements.relation.value = item.relation;
    updateShareFields();
    draft.elements.alias.value = item.alias;
    draft.elements.alias.readOnly = true;
    draft.closest("details").open = true;
    withdrawal.hidden = false;
    find('[data-command="cancel"]').hidden = false;
    draft.elements.title.focus();
    show(status,held ? "owner-held" : "");
  });

  submit(withdrawal, async () => {
    if (!owner) throw new Error("credential");
    await request({action:"withdraw", ...owner});
    resetDraft();
    credentialOutput.value = "";
    credentialResult.hidden = true;
    show(status,"withdrawn");
    status.focus();
    await refresh();
  });

  submit(reportForm, async () => {
    await request({action:"report",id:reportedId,reason:reportForm.elements.reason.value});
    reportForm.reset();
    reportForm.hidden = true;
    show(status,"reported");
    status.focus();
    await refresh();
  });

  find('[data-command="cancel"]').addEventListener("click", () => {
    if (pending) return;
    resetDraft();
    draft.elements.alias.focus();
  });
  find('[data-command="cancel-report"]').addEventListener("click", () => {
    if (pending) return;
    reportForm.reset();
    reportForm.hidden = true;
    find('[data-command="refresh"]').focus();
  });
  find('[data-command="copy-code"]').addEventListener("click", async () => {
    const code = credentialOutput.value;
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      if (credentialOutput.value === code) show(copyStatus,"code-copied");
    } catch {
      if (credentialOutput.value !== code) return;
      credentialOutput.focus();
      credentialOutput.select();
      show(copyStatus,"copy-manually");
    }
  });
  find('[data-command="refresh"]').addEventListener("click", refresh);
  window.addEventListener("pagehide", () => {
    credentialOutput.value = "";
    credentialResult.hidden = true;
    manager.reset();
    resetDraft();
  });
  window.addEventListener("pageshow", event => { if (event.persisted) refresh(); });
  function openSharedDraft() {
    if (!["#share-idea", "#share-art"].includes(location.hash)) return;
    const composer = find("#share-idea");
    composer.open = true;
    if (location.hash === "#share-art" && !owner) {
      invalidate();
      draft.elements.kind.value = "art";
      updateShareFields();
    }
    composer.scrollIntoView({block:"start",behavior:"instant"});
  }
  window.addEventListener("hashchange", openSharedDraft);
  const shortcut = find("[data-share-shortcut]");
  shortcut.querySelector("a").addEventListener("click", event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    if (location.hash !== "#share-idea") history.pushState(history.state,"","#share-idea");
    openSharedDraft();
    find("#share-idea > summary").focus({preventScroll:true});
  });
  ui.hidden = false;
  shortcut.hidden = false;
  openSharedDraft();
  if (location.hash === "#public-shares") find("#public-shares").scrollIntoView({behavior:"instant"});
  refresh();
})();
