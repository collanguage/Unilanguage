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
  const validLanguages = new Set(["bilingual", "en", "zh-Hans", "fr"]);
  const preferenceKey = "unilanguage-reader-language";
  const validThemes = new Set(["navy", "light", "warm", "abstract", "black"]);
  const themeKey = "unilanguage-reader-theme";
  const defaultTheme = "navy";
  let language;
  let theme;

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
    element.lang = language === "fr" && !fr ? "en" : root.lang;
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

  function apply() {
    root.dataset.readerLanguage = language;
    // English comes first in bilingual labels. Individual translations carry their own tags.
    root.lang = language === "bilingual" ? "en" : language;
    if (language === "fr") localizeFrench(document);
    translatedText.forEach(updateTranslatedText);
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

  function select(nextLanguage) {
    if (!validLanguages.has(nextLanguage) || language === nextLanguage) return;
    language = nextLanguage;
    try {
      localStorage.setItem(preferenceKey, language);
    } catch {
      // Update the URL even when storage is unavailable.
    }
    recordUrl();
    apply();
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
  language = preference();
  theme = themePreference();
  recordUrl();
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
  window.addEventListener("hashchange", revealFragment);
  function restore() {
    revealFragment();
    const restoredLanguage = preference();
    const restoredTheme = themePreference();
    const languageChanged = language !== restoredLanguage;
    const themeChanged = theme !== restoredTheme;
    language = restoredLanguage;
    theme = restoredTheme;
    recordUrl();
    if (themeChanged) applyTheme();
    if (languageChanged) apply();
    else if (themeChanged) updateLinks(document);
  }
  window.addEventListener("pageshow", restore);
  window.addEventListener("popstate", restore);
  new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        updateLinks(node);
        if (language === "fr") localizeFrench(node);
      }
    }
  }).observe(document.body, { childList: true, subtree: true });
  apply();
  revealFragment();
  if (picker) picker.hidden = false;
  enableReadingNavigation();
})();
