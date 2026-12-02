(function () {
  "use strict";

  const buttons = document.querySelectorAll("[data-reader-language]");
  const picker = document.querySelector(".reader-language");
  const root = document.documentElement;
  const fullPage = root.hasAttribute("data-reader-full-page");
  const translatedText = document.querySelectorAll("[data-reader-en][data-reader-zh]");
  const ariaLabels = document.querySelectorAll("[data-reader-aria-en][data-reader-aria-zh]");
  const citationDestinations = {};
  const citationNotices = {};
  const validLanguages = new Set(["en", "zh-Hans"]);
  const preferenceKey = "unilanguage-reader-language";
  let language;

  function preference() {
    const requested = new URL(location.href).searchParams.get("ui");
    if (validLanguages.has(requested)) return requested;
    try {
      const saved = localStorage.getItem(preferenceKey);
      if (validLanguages.has(saved)) return saved;
    } catch {
      // The URL carries the preference when storage is unavailable.
    }
    return fullPage ? "en" : null;
  }

  function readerUrl(href) {
    if (!href || href.startsWith("#")) return href;
    let target;
    try {
      target = new URL(href, location.href);
    } catch {
      return href;
    }
    if (Object.hasOwn(citationDestinations, target.href)) return citationDestinations[target.href];
    if (!language || target.origin !== location.origin || !target.pathname.endsWith(".html")) return href;
    target.searchParams.set("ui", language);
    return target.href;
  }

  function updateLink(anchor) {
    if (anchor.hasAttribute("download")) return;
    const href = anchor.getAttribute("href");
    const target = readerUrl(href);
    if (target !== href) anchor.href = target;
    const normalized = anchor.href;
    if (Object.hasOwn(citationNotices, normalized) && !anchor.nextElementSibling?.hasAttribute("data-citation-notice")) {
      anchor.insertAdjacentHTML("afterend", citationNotices[normalized]);
    }
  }

  function updateLinks(root) {
    if (root.matches?.("a[href]")) updateLink(root);
    root.querySelectorAll("a[href]").forEach(updateLink);
  }

  function revealFragment() {
    if (!location.hash) return;
    let id;
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch {
      return;
    }
    let target = document.getElementById(id);
    if (!target?.closest("[data-reader-fragment-source]")) return;
    while (target) {
      if (target.matches("details")) target.open = true;
      target = target.parentElement;
    }
  }

  function apply() {
    root.dataset.readerLanguage = language || "";
    if (fullPage) root.lang = language;
    for (const element of translatedText) {
      if (!language) continue;
      const text = language === "zh-Hans" ? element.dataset.readerZh : element.dataset.readerEn;
      if (element.matches("input")) element.placeholder = text;
      else if (element.textContent !== text) element.textContent = text;
      element.lang = language;
    }
    for (const element of ariaLabels) {
      if (language) element.setAttribute("aria-label", language === "zh-Hans"
        ? element.dataset.readerAriaZh : element.dataset.readerAriaEn);
    }
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.readerLanguage === language));
    }
    updateLinks(document);
    document.dispatchEvent(new Event("reader-language-change"));
  }

  function select(nextLanguage) {
    language = nextLanguage;
    try {
      localStorage.setItem(preferenceKey, language);
    } catch {
      // Update the URL even when storage is unavailable.
    }
    const url = new URL(location.href);
    url.searchParams.set("ui", language);
    history.replaceState(history.state, "", url);
    apply();
  }

  // Mapper links and lookup history share the current reader preference.
  window.UnilanguageInterface = { get language() { return language; }, url: readerUrl };
  language = preference();
  for (const button of buttons) {
    button.addEventListener("click", () => select(button.dataset.readerLanguage));
  }
  window.addEventListener("hashchange", revealFragment);
  window.addEventListener("pageshow", () => {
    revealFragment();
    language = preference();
    apply();
  });
  new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) updateLinks(node);
      }
    }
  }).observe(document.body, { childList: true, subtree: true });
  apply();
  revealFragment();
  picker.hidden = false;
})();
