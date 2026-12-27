import { readFileSync } from "node:fs";
const catalog = JSON.parse(readFileSync(new URL("../data/reader-script-locales.json", import.meta.url), "utf8"));
export function scriptLocales() {
  const result = {};
  for (const [lang, locale] of Object.entries(catalog.locales)) {
    const seen = new Set();
    result[lang] = {};
    if (lang === "yi-yunnan" && locale.entries.length) throw Error("Yunnan glyph mapping must be verified before adding entries");
    const native = lang === "ii" ? /[\uA000-\uA48F]/u : /[\u0F00-\u0FFF]/u;
    for (const entry of locale.entries) {
      if (!entry.en || !native.test(entry.text) || seen.has(entry.en) ||
          !["attested", "ai-draft"].includes(entry.status) || entry.nativeReview !== "pending" ||
          (entry.status === "attested" && !entry.source?.startsWith("https://"))) {
        throw Error("Invalid script translation seed: " + lang + " / " + entry.en);
      }
      seen.add(entry.en);
      result[lang][entry.en] = entry.text;
    }
  }
  return result;
}
// The preview inventory exposes provenance separately from the displayed text.
export function scriptLocaleMetadata() {
  scriptLocales(); // validate catalog before exporting metadata
  return Object.fromEntries(Object.entries(catalog.locales).map(([lang, locale]) => [lang,
    Object.fromEntries(locale.entries.map(({en,status,nativeReview,source,sourceDetail}) => [en,
      {status,nativeReview,...(source ? {source} : {}),...(sourceDetail ? {sourceDetail} : {})}]))
  ]));
}
export function scriptPreviewEnabled(context = process.env.CONTEXT) {
  // Draft editions stay in preview until the translation work is ready for public release.
  return context === "deploy-preview";
}
export function integrateScriptLocales(source, context) {
  const marker = "const scriptLocalePhrases = {};";
  const gate = "const scriptLocalePreview = false;";
  if (!source.includes(marker) || !source.includes(gate)) throw Error("Script locale integration markers changed");
  return source.replace(marker, () => "const scriptLocalePhrases = " + JSON.stringify(scriptLocales()) + ";")
    .replace(gate, () => "const scriptLocalePreview = " + scriptPreviewEnabled(context) + ";");
}

