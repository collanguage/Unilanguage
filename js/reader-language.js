(function () {
  "use strict";

  const buttons = document.querySelectorAll("button[data-reader-language]");
  const chineseButton = document.querySelector("[data-reader-chinese]");
  const chineseVariants = document.querySelector(".reader-chinese-variants");
  const yiPicker = document.querySelector("[data-script-yi-picker]");
  const yiButton = document.querySelector("[data-reader-yi]");
  const yiVariants = document.querySelector(".reader-yi-variants");
  const picker = document.querySelector(".reader-language");
  const appearance = document.querySelector("[data-reader-theme-picker]");
  const root = document.documentElement;
  const translatedText = document.querySelectorAll("[data-reader-en][data-reader-zh]");
  const ariaLabels = document.querySelectorAll("[data-reader-aria-en][data-reader-aria-zh]");
  const readerRoutes = null;
  const frenchPhrases = {};
  const citationDestinations = {};
  const citationNotices = {};
  const scriptLocalePhrases = {};
  const scriptLocalePreview = false;
  const scriptLocaleEnabledModes = [];
  const enabledScriptModes = new Set(scriptLocaleEnabledModes);
  const scriptModes = new Set(["ii", "yi-yunnan", "bo"]);
  const enabledYiModes = ["ii", "yi-yunnan"].filter(mode => enabledScriptModes.has(mode));
  let lastYiMode = enabledYiModes[0];
  const validLanguages = new Set(["bilingual", "en", "zh-Hans", "zh-Hant", "fr"]);
  for (const mode of enabledScriptModes) validLanguages.add(mode);
  function scriptTranslation(en, mode = language) {
    if (!enabledScriptModes.has(mode)) return;
    const dictionary = scriptLocalePhrases[mode];
    const key = en?.trim().replace(/\s+/g, " ");
    return dictionary && Object.hasOwn(dictionary, key) ? dictionary[key] : undefined;
  }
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
    if (language === "yi-yunnan") return zh ?? en;
    if (scriptModes.has(language)) return scriptTranslation(en) ?? en ?? zh;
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
    if (Object.hasOwn(citationDestinations, target.href)) {
      const replacement = citationDestinations[target.href];
      try { target = new URL(replacement, location.href); } catch { return replacement; }
      if (target.origin !== location.origin) return replacement;
    }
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

  function returnFromLegacyChineseChoice() {
    const current = new URL(location.href);
    const source = current.searchParams.get("from");
    let target = new URL("/", current);
    if (source?.startsWith("/") && !source.startsWith("//") && !/[\\\x00-\x1f]/.test(source)) {
      const candidate = new URL(source, current);
      if (candidate.origin === current.origin && readerRoutes?.has(candidate.pathname) &&
          !isChineseChoice(candidate.pathname)) {
        target = candidate;
      }
    }
    const requested = current.searchParams.get("ui");
    target.searchParams.set("ui", requested === traditionalMode ? traditionalMode : "zh-Hans");
    const requestedTheme = current.searchParams.get("theme");
    if (validThemes.has(requestedTheme)) target.searchParams.set("theme", requestedTheme);
    location.replace(target.href);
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

  // Exact-source partial glosses retain the English text as a separately tagged
  // language span. Do not label the English fallback as Liangshan Yi.
  function appendPartialDraft(element, translation, source) {
    const normalized = source?.trim().replace(/\s+/g, " ");
    const suffix = " · " + normalized;
    if(language !== "ii" || !normalized || !translation?.endsWith(suffix) ||
       element.matches("title, option, input, textarea")) return false;
    const gloss = document.createElement("span");
    gloss.lang = "ii";
    gloss.textContent = translation.slice(0, -suffix.length);
    const original = document.createElement("span");
    original.lang = "en";
    original.textContent = normalized;
    element.replaceChildren(gloss, document.createTextNode(" · "), original);
    element.dataset.scriptPartial = "true";
    return true;
  }

  function updateTranslatedText(element) {
    const { readerEn: en, readerZh: zh } = element.dataset;
    const titleSuffix = element.matches("title") ? en.match(/^(.*?)( [|·] Unilanguage)$/) : null;
    const translatedTitle = titleSuffix && (french(titleSuffix[1]) ||
      (titleSuffix[1].endsWith(" · Language Book") &&
        titleSuffix[1].slice(0, -"Language Book".length) + french("Language Book")));
    const fr = element.dataset.readerFr || (translatedTitle ? translatedTitle + titleSuffix[2] : french(en));
    const label = text(en, zh, fr);
    delete element.dataset.scriptPartial;
    if (appendPartialDraft(element, scriptTranslation(en), en)) {
      element.removeAttribute("lang");
      return;
    }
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
    const englishFallback = (scriptModes.has(language) && !scriptTranslation(en)) || (language === "fr" && !fr) ||
      (language === traditionalMode && en === zh && !/\p{Script=Han}/u.test(en));
    element.lang = language === "yi-yunnan" ? (zh ? "zh-Hans" : "en") : englishFallback ? "en" : scriptModes.has(language) ? language : root.lang;
  }

  // Pilot translations are opt-in, exact-source keyed, and never overwrite archived text.
  function localizeScript(scope) {
    if (!scriptModes.has(language)) return;
    const selector = '[data-reader-text]:not([data-reader-en]), [data-reader-copy][lang="en"], [data-script-source][lang="en"]';
    const nodes = scope.matches?.(selector) ? [scope, ...scope.querySelectorAll(selector)] : scope.querySelectorAll(selector);
    for (const element of nodes) {
      if (element.closest(originalContent)) continue;
      const inline = element.hasAttribute("data-reader-text");
      const english = inline ? element.querySelector(':scope > [lang="en"]') : element;
      const translation = english && scriptTranslation(english.textContent);
      if (!translation || (!inline && english.childElementCount)) continue;
      const translated = inline ? element.querySelector(':scope > [data-script-translation="' + language + '"]') :
        element.nextElementSibling?.matches('[data-script-translation="' + language + '"]') ? element.nextElementSibling : null;
      if (translated) continue;
      if (!inline && element.dataset.scriptProseTranslated?.split(" ").includes(language)) continue;
      const alternative = document.createElement(inline ? "span" : element.tagName.toLowerCase());
      alternative.lang = language;
      if (appendPartialDraft(alternative, translation, english.textContent)) {
        alternative.removeAttribute("lang");
      } else {
        alternative.textContent = translation;
      }
      alternative.dataset.scriptTranslation = language;
      if (inline) element.append(alternative);
      else {
        alternative.dataset.scriptProse = "";
        element.dataset.scriptProseTranslated = [element.dataset.scriptProseTranslated, language].filter(Boolean).join(" ");
        element.after(alternative);
      }
    }
  }

  function showScriptNotice() {
    let notice = document.querySelector("[data-script-preview-notice]");
    if (!scriptModes.has(language)) { notice?.remove(); return; }
    if (!notice) {
      notice = document.createElement("aside");
      notice.dataset.scriptPreviewNotice = "";
      notice.setAttribute("role", "status");
      (document.querySelector("main") || document.body).prepend(notice);
    }
    const english = document.createElement("span");
    english.lang = "en";
    english.textContent = ({"ii":"Sichuan Liangshan Yi","yi-yunnan":"Yunnan standardized Yi (source-language fallback; digital glyph resources pending)","bo":"Tibetan"}[language]) +
      " — All pages in this draft edition are unreviewed and may contain errors. Untranslated text remains in its source language." + (language === "ii" ? " Partial glosses accompany complete source text; they are not full translations." : "");
    const chinese = document.createElement("span");
    chinese.lang = "zh-Hans";
    chinese.textContent = " · " + (language === "yi-yunnan" ? "云南规范彝文：字形与编码资料待取得，当前保留中文或原文，不以四川彝文代替。 " : "") + "本版本所有页面未经审校，可能存在翻译错误。未译内容保留原文。" + (language === "ii" ? " 辅助释义与完整原文并列，不等于全文翻译。" : "");
    const resource = document.createElement("a");
    resource.href = readerUrl(({ii:"/yi-preparation.html","yi-yunnan":"/yunnan-yi.html",bo:"/tibetan-preparation.html"})[language]);
    resource.textContent = "文字资料 · Script resources";
    notice.replaceChildren(english, chinese, document.createTextNode(" · "), resource);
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
      if (appendPartialDraft(alternative, translation, english.textContent)) {
        alternative.removeAttribute("lang");
      } else {
        alternative.textContent = translation;
      }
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
    root.dataset.readerEdition = language;
    root.dataset.readerLanguage = language === "yi-yunnan" ? "zh-Hans" : language;
    // English comes first in bilingual labels. Individual translations carry their own tags.
    root.lang = language === "yi-yunnan" ? "zh-Hans" : language === "bilingual" || scriptModes.has(language) ? "en" : language;
    if (language !== traditionalMode) restoreSimplified();
    if (language === "fr") localizeFrench(document);
    if (scriptModes.has(language)) localizeScript(document);
    showScriptNotice();
    document.querySelectorAll("[data-reader-historical-ii]").forEach(element => { element.hidden = language !== "ii" || !enabledScriptModes.has("ii"); });
    document.querySelectorAll("[data-reader-historical-bo]").forEach(element => { element.hidden = language !== "bo" || !enabledScriptModes.has("bo"); });
    translatedText.forEach(updateTranslatedText);
    if (language === traditionalMode) localizeTraditional(document);
    for (const element of ariaLabels) {
      element.setAttribute("aria-label", text(element.dataset.readerAriaEn, element.dataset.readerAriaZh, element.dataset.readerAriaFr));
    }
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.readerLanguage === language));
    }
    const isChinese = language === "zh-Hans" || language === traditionalMode;
    if (chineseButton) chineseButton.setAttribute("aria-pressed", String(isChinese));
    if (chineseVariants) chineseVariants.hidden = !isChinese;
    const isYi = enabledYiModes.includes(language);
    if (isYi) lastYiMode = language;
    if (yiButton) yiButton.setAttribute("aria-pressed", String(isYi));
    if (yiVariants) yiVariants.hidden = !isYi || enabledYiModes.length < 2;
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
      if (changed) {
        const {scrollX, scrollY} = window;
        apply();
        if (remember) window.scrollTo({left: scrollX, top: scrollY, behavior: "instant"});
      }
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

  if (isChineseChoice(location.pathname)) {
    returnFromLegacyChineseChoice();
    return;
  }

  if (/^\/yi(?:[.]html)?\/?$/.test(location.pathname)) {
    const target = new URL(location.href);
    target.pathname = "/yi-preparation.html";
    location.replace(target.href);
    return;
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
  chineseButton?.addEventListener("click", () => select("zh-Hans"));
  yiButton?.addEventListener("click", () => {
    if (lastYiMode) select(lastYiMode);
  });
  window.addEventListener("hashchange", revealFragment);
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
          if (scriptModes.has(language)) localizeScript(node);
        }
        if (language === traditionalMode) localizeTraditional(node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement);
      }
    }
  }).observe(document.body, { childList: true, characterData: true, subtree: true });
  apply();
  if (initialLanguage === traditionalMode) select(initialLanguage, false);
  revealFragment();
  document.querySelectorAll("[data-script-preview][data-reader-language]").forEach(element => { element.hidden = !enabledScriptModes.has(element.dataset.readerLanguage); });
  if (yiPicker) yiPicker.hidden = enabledYiModes.length === 0;
  document.querySelectorAll("[data-script-fallback]").forEach(element => {
    element.hidden = element.dataset.scriptFallback === "yi" ? enabledYiModes.length > 0 : enabledScriptModes.has("bo");
  });
  if (picker) picker.hidden = false;
  enableReadingNavigation();
})();

