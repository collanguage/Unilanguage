(function () {
  "use strict";

  const buttons = document.querySelectorAll("[data-reader-language]");
  const picker = document.querySelector(".reader-language");
  const appearance = document.querySelector("[data-reader-theme-picker]");
  const root = document.documentElement;
  const translatedText = document.querySelectorAll("[data-reader-en][data-reader-zh]");
  const ariaLabels = document.querySelectorAll("[data-reader-aria-en][data-reader-aria-zh]");
  const readerRoutes = null;
  const frenchPhrases = {};
  const citationDestinations = {};
  const citationNotices = {};
  const validLanguages = new Set(["bilingual", "en", "zh-Hans", "zh-Hant", "fr"]);
  const preferenceKey = "unilanguage-reader-language";
  const validThemes = new Set(["navy", "light", "warm", "abstract", "black"]);
  const themeKey = "unilanguage-reader-theme";
  const defaultTheme = "navy";
  let language;
  let theme;
  const traditionalMode = "zh-Hant";
  const converterUrl = new URL("reader-opencc.js", document.currentScript?.src || location.origin + "/js/reader-language.js").href;
  const traditionalNodes = new Map();
  const traditionalElements = new Set();
  let convertTraditional;
  let converterPromise;
  let languageRequest = 0;
  let languageError;
  const traditionalSelectors = [
    '[data-reader-text]:not([data-reader-en]) > [lang="zh-Hans"]',
    '[data-reader-hant-prose] [data-reader-copy][lang="zh-Hans"]',
    '.home-introduction > [data-reader-copy][lang="zh-Hans"]',
    '.home-brand-zh > [lang="zh-Hans"]',
    '[data-reader-hant-ui][lang="zh-Hans"]',
    '[data-reader-hant-converted]',
  ].join(", ");
  const originalContent = '[data-reader-original-copy], details[data-reader-fragment-source], blockquote, q, cite, pre, code, ruby, kbd';

  function normalize(mode) {
    return mode === "zh" ? "zh-Hans" : mode;
  }

  function preference() {
    const requested = normalize(new URL(location.href).searchParams.get("ui"));
    if (validLanguages.has(requested)) return requested;
    try {
      const saved = normalize(localStorage.getItem(preferenceKey));
      if (validLanguages.has(saved)) return saved;
    } catch {
      // The URL carries the preference when storage is unavailable.
    }
    return "bilingual";
  }

  function themePreference() {
    const requested = new URL(location.href).searchParams.get("theme");
    if (validThemes.has(requested)) return requested;
    try {
      const saved = localStorage.getItem(themeKey);
      if (validThemes.has(saved)) return saved;
    } catch {
      // The URL carries the preference when storage is unavailable.
    }
    return defaultTheme;
  }

  function themeParameter() {
    return theme !== defaultTheme || new URL(location.href).searchParams.has("theme") ? theme : null;
  }

  function applyTheme() {
    root.dataset.readerTheme = theme;
    if (appearance) {
      appearance.value = theme;
      appearance.closest("label").hidden = false;
    }
    document.dispatchEvent(new Event("reader-theme-change"));
  }

  function french(en) {
    return Object.hasOwn(frenchPhrases, en) ? frenchPhrases[en] : undefined;
  }

  function text(en, zh, fr) {
    if (language === "fr") return fr ?? french(en) ?? en;
    if (language === traditionalMode) return convertTraditional(zh ?? en);
    if (language === "zh-Hans") return zh;
    if (language === "en" || en === zh) return en;
    return en + " · " + zh;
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
    if (!language || target.origin !== location.origin) return href;
    const readerPage = readerRoutes?.has(target.pathname) ?? target.pathname.endsWith(".html");
    if (!readerPage) return href;
    target.searchParams.set("ui", language);
    const chosenTheme = themeParameter();
    if (chosenTheme) target.searchParams.set("theme", chosenTheme);
    else target.searchParams.delete("theme");
    return target.href;
  }

  function isChineseChoice(pathname) {
    return /^\/chinese-choice(?:[.]html)?\/?$/.test(pathname);
  }

  function updateChineseLink(anchor) {
    const current = new URL(location.href);
    const chooser = new URL("/chinese-choice.html", current);
    if (anchor.hasAttribute("data-reader-chinese")) {
      const source = isChineseChoice(current.pathname) ? current.searchParams.get("from") : current.pathname + current.search + current.hash;
      if (source) chooser.searchParams.set("from", source);
      anchor.href = readerUrl(chooser.href);
      anchor.classList.toggle("reader-chinese-selected", language === "zh-Hans" || language === traditionalMode);
      return;
    }
    const source = current.searchParams.get("from");
    let target = new URL("/", current);
    if (source?.startsWith("/") && !source.startsWith("//") && !/[\\\x00-\x1f]/.test(source)) {
      const candidate = new URL(source, current);
      if (candidate.origin === current.origin && readerRoutes?.has(candidate.pathname) &&
          !isChineseChoice(candidate.pathname)) {
        target = candidate;
      }
    }
    target.searchParams.set("ui",anchor.dataset.chineseVariant || language);
    const chosenTheme = themeParameter();
    if (chosenTheme) target.searchParams.set("theme",chosenTheme);
    else target.searchParams.delete("theme");
    anchor.href = target.href;
  }

  function updateLink(anchor) {
    if (anchor.hasAttribute("download")) return;
    if (anchor.matches("[data-reader-chinese],[data-chinese-variant],[data-chinese-return]")) {
      updateChineseLink(anchor);
      return;
    }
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

  function updateTranslatedText(element) {
    const { readerEn: en, readerZh: zh } = element.dataset;
    const titleSuffix = element.matches("title") ? en.match(/^(.*?)( [|·] Unilanguage)$/) : null;
    const translatedTitle = titleSuffix && (french(titleSuffix[1]) ||
      (titleSuffix[1].endsWith(" · Language Book") &&
        titleSuffix[1].slice(0, -"Language Book".length) + french("Language Book")));
    const fr = element.dataset.readerFr || (translatedTitle ? translatedTitle + titleSuffix[2] : french(en));
    const label = text(en, zh, fr);
    if (element.matches("input")) {
      element.placeholder = label;
    } else if (language === "bilingual" && en !== zh && !element.matches("title, option, textarea")) {
      const english = document.createElement("span");
      english.lang = "en";
      english.textContent = en;
      const separator = document.createElement("span");
      separator.className = "reader-separator";
      separator.textContent = " · ";
      const chinese = document.createElement("span");
      chinese.lang = "zh-Hans";
      chinese.textContent = zh;
      element.replaceChildren(english, separator, chinese);
      element.removeAttribute("lang");
      return;
    } else if (element.childElementCount || element.textContent !== label) {
      element.textContent = label;
    }
    const englishFallback = (language === "fr" && !fr) ||
      (language === traditionalMode && en === zh && !/\p{Script=Han}/u.test(en));
    element.lang = englishFallback ? "en" : root.lang;
  }

  // Only explicitly localized reader copy participates. Unmatched source text is untouched.
  function localizeFrench(root) {
    const selector = '[data-reader-text]:not([data-reader-en]), [data-reader-copy][lang="en"]';
    const elements = root.matches?.(selector) ? [root, ...root.querySelectorAll(selector)] : root.querySelectorAll(selector);
    for (const element of elements) {
      if (element.hasAttribute("data-reader-has-fr")) continue;
      const inline = element.hasAttribute("data-reader-text");
      const english = inline ? element.querySelector(':scope > [lang="en"]') : element;
      if (!english || (!inline && english.childElementCount)) continue;
      const key = english.textContent.trim().replace(/\s+/g, " ");
      const translation = french(key);
      if (!translation) continue;
      const alternative = document.createElement(inline ? "span" : element.tagName.toLowerCase());
      alternative.lang = "fr";
      alternative.textContent = translation;
      alternative.setAttribute("data-reader-fr-copy", "");
      element.setAttribute("data-reader-has-fr", "");
      if (inline) {
        element.append(alternative);
      } else {
        const chinese = element.nextElementSibling;
        if (chinese?.matches('[data-reader-copy][lang="zh-Hans"]')) chinese.setAttribute("data-reader-has-fr", "");
        element.after(alternative);
      }
    }
  }

  // Convert explicitly marked reader copy only. Keep DOM structure and the text of
  // cited archives, nested source links, alternate languages and lexical data.
  function localizeTraditional(scope) {
    if (!scope) return;
    const elements = new Set(scope.querySelectorAll?.(traditionalSelectors));
    const enclosing = scope.closest?.(traditionalSelectors);
    if (enclosing) elements.add(enclosing);
    for (const element of elements) {
      if (element.closest(originalContent)) continue;
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const parent = node.parentElement;
        if (parent.closest("[lang]") !== element || parent.closest(originalContent)) continue;
        const link = parent.closest("a");
        if (link && element.contains(link) && link !== element) continue;
        const previous = traditionalNodes.get(node);
        if (previous?.converted === node.data) continue;
        const converted = convertTraditional(node.data);
        if (converted === node.data) continue;
        traditionalNodes.set(node, { original: node.data, converted });
        node.data = converted;
      }
      element.setAttribute("data-reader-hant-converted", "");
      element.lang = traditionalMode;
      traditionalElements.add(element);
    }
    for (const node of traditionalNodes.keys()) {
      if (!node.isConnected) traditionalNodes.delete(node);
    }
    for (const element of traditionalElements) {
      if (!element.isConnected) traditionalElements.delete(element);
    }
  }

  function restoreSimplified() {
    for (const element of traditionalElements) {
      element.removeAttribute("data-reader-hant-converted");
      element.lang = "zh-Hans";
    }
    for (const [node, { original, converted }] of traditionalNodes) {
      if (node.data === converted) node.data = original;
    }
    traditionalElements.clear();
    traditionalNodes.clear();
  }

  function apply() {
    root.dataset.readerLanguage = language;
    // English comes first in bilingual labels. Individual translations carry their own tags.
    root.lang = language === "bilingual" ? "en" : language;
    if (language !== traditionalMode) restoreSimplified();
    if (language === "fr") localizeFrench(document);
    translatedText.forEach(updateTranslatedText);
    if (language === traditionalMode) localizeTraditional(document);
    for (const element of ariaLabels) {
      element.setAttribute("aria-label", text(element.dataset.readerAriaEn, element.dataset.readerAriaZh, element.dataset.readerAriaFr));
    }
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.readerLanguage === language));
    }
    updateLinks(document);
    document.dispatchEvent(new Event("reader-language-change"));
  }

  function recordUrl() {
    const url = new URL(location.href);
    url.searchParams.set("ui", language);
    const chosenTheme = themeParameter();
    if (chosenTheme) url.searchParams.set("theme", chosenTheme);
    if (url.href !== location.href) history.replaceState(history.state, "", url);
  }

  function select(nextLanguage, remember = true) {
    if (!validLanguages.has(nextLanguage)) return;
    const request = ++languageRequest;
    const commit = () => {
      if (request !== languageRequest) return;
      languageError?.remove();
      const changed = language !== nextLanguage;
      language = nextLanguage;
      if (remember) {
        try {
          localStorage.setItem(preferenceKey, language);
        } catch {
          // Update the URL even when storage is unavailable.
        }
      }
      recordUrl();
      if (changed) apply();
    };
    if (nextLanguage !== traditionalMode || convertTraditional) {
      commit();
      return;
    }
    converterPromise ??= import(converterUrl).then(() => {
      convertTraditional = globalThis.OpenCC.Converter({ from: "cn", to: "t" });
    }).catch(error => {
      converterPromise = null;
      throw error;
    });
    converterPromise.then(commit).catch(() => {
      if (request !== languageRequest || !picker) return;
      languageError ??= document.createElement("span");
      languageError.lang = traditionalMode;
      languageError.setAttribute("role", "status");
      languageError.textContent = "無法載入繁體中文，請稍後再試。";
      picker.append(languageError);
    });
  }

  function enableReadingNavigation() {
    const toggle = document.querySelector(".reader-navigation-toggle");
    if (!toggle) return;
    const navigation = toggle.closest("nav");
    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
    toggle.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", String(!isOpen()));
    });
    navigation.addEventListener("keydown", (event) => {
      const submission = event.target.closest(".reader-submission-menu[open]");
      if (event.key === "Escape" && submission) {
        event.preventDefault();
        submission.open = false;
        submission.querySelector("summary").focus();
        return;
      }
      if (event.key !== "Escape" || !isOpen() || !toggle.getClientRects().length) return;
      event.preventDefault();
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    });
    toggle.hidden = false;
  }

  // Mapper links and lookup history share the current reader preference.
  window.UnilanguageInterface = { get language() { return language; }, get themeParameter() { return themeParameter(); }, url: readerUrl, text };
  const initialLanguage = preference();
  language = initialLanguage === traditionalMode ? "zh-Hans" : initialLanguage;
  theme = themePreference();
  if (initialLanguage !== traditionalMode) recordUrl();
  applyTheme();
  appearance?.addEventListener("change", () => {
    if (!validThemes.has(appearance.value) || theme === appearance.value) return;
    theme = appearance.value;
    try {
      localStorage.setItem(themeKey, theme);
    } catch {
      // The URL carries the theme for navigation and reload.
    }
    recordUrl();
    applyTheme();
    updateLinks(document);
  });
  for (const button of buttons) {
    button.addEventListener("click", () => select(button.dataset.readerLanguage));
  }
  for (const link of document.querySelectorAll("[data-reader-chinese]")) {
    link.addEventListener("click", () => updateChineseLink(link));
  }
  for (const choice of document.querySelectorAll("[data-chinese-variant]")) {
    choice.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      try { localStorage.setItem(preferenceKey, choice.dataset.chineseVariant); } catch {
        // The return URL carries the preference.
      }
    });
  }
  window.addEventListener("hashchange", () => {
    revealFragment();
    updateLinks(document);
  });
  function restore() {
    revealFragment();
    const restoredLanguage = preference();
    const restoredTheme = themePreference();
    const languageChanged = language !== restoredLanguage;
    const themeChanged = theme !== restoredTheme;
    theme = restoredTheme;
    if (themeChanged) applyTheme();
    if (languageChanged) select(restoredLanguage, false);
    else {
      recordUrl();
      if (themeChanged) updateLinks(document);
    }
  }
  window.addEventListener("pageshow", restore);
  window.addEventListener("popstate", restore);
  new MutationObserver((records) => {
    for (const record of records) {
      if (language === traditionalMode && record.type === "characterData") {
        localizeTraditional(record.target.parentElement);
      }
      for (const node of record.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          updateLinks(node);
          if (language === "fr") localizeFrench(node);
        }
        if (language === traditionalMode) localizeTraditional(node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement);
      }
    }
  }).observe(document.body, { childList: true, characterData: true, subtree: true });
  apply();
  if (initialLanguage === traditionalMode) select(initialLanguage, false);
  revealFragment();
  if (picker) picker.hidden = false;
  enableReadingNavigation();
})();
