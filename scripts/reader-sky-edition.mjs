// The frozen Sky evaluation already pairs its prose. Select each existing
// translation, including context-test reasons, scores and benchmark weights.
const alternates = [
  ["Version 1.1 · Complete Bilingual Evaluation · 完整英汉双语评测版 · 2026-08-07",
    "Version 1.1 · Complete bilingual evaluation · 2026-08-07", "版本 1.1 · 完整英汉双语评测版 · 2026-08-07"],
  ["Unilanguage Translation Protocol Laboratory · 共通语言翻译协议实验室",
    "Unilanguage Translation Protocol Laboratory", "共通语言翻译协议实验室"],
  ["Sky · UTP Lab", "Sky · UTP Lab", "Sky · 翻译实验室"],
  ["Model A", "Model A", "模型 A"], ["Model B", "Model B", "模型 B"],
  ["Version / Date", "Version / date", "版本／日期"],
];

function readEdition(body, chinese) {
  const choose = (en, zh) => chinese ? zh : en;
  let html = body.replace(/\s+/g, " ");
  html = html.replace(/<div class="pair"> <div> <p class="label">English<\/p>([\s\S]*?)<\/div> <div lang="zh-Hans"> <p class="label">中文<\/p>([\s\S]*?)<\/div> <\/div>/g,
    (_, en, zh) => choose(en, zh));
  html = html.replace(/<p>([^<]*(?:<em>[^<]*<\/em>[^<]*)*)<\/p> <p lang="zh-Hans">([\s\S]*?)<\/p>/g,
    (_, en, zh) => "<p>" + choose(en, zh) + "</p>");
  for (const [source, en, zh] of alternates) html = html.replaceAll(source, choose(en, zh));
  html = html.replace(/(INPUT → CONTEXT[^<]+)<br\s*\/>\s*(输入 → 语境[^<]+)/,
    (_, en, zh) => choose(en, zh));
  // Inline pairs live in individual text nodes, even inside links or cells.
  // The English-to-Chinese boundary is explicit in the frozen source.
  html = html.replace(/(^|>)([^<>]+? · [^<>]+?)(?=<|$)/g, (original, start, label) => {
    const [en, ...zh] = label.split(" · ");
    if (!/\p{Script=Han}/u.test(zh.join(""))) return original;
    return start + choose(en, zh.join(" · "));
  });
  // The translation test is about exact source expressions and proposed
  // renderings, so both sentence columns remain in both reader editions.
  html = html.replace(/<h2>\s*(Mapping Evaluation: sky ↔ 盖|映射评估)\s*<\/h2>/,
    () => "<h2>" + choose("Mapping evaluation: sky ↔ 盖", "映射评估：sky ↔ 盖") + "</h2>");
  if (chinese) html = html.replace("<h1>翻译实验室</h1>",
    '<h1>Sky · 翻译实验室</h1><p class="eyebrow">简体中文阅读版</p>');
  return '<article lang="' + choose("en", "zh-Hans") + '" data-reader-copy>' + html + "</article>";
}

export function skyEvaluationEdition(source) {
  const original = source.match(/<main>\s*<article>([\s\S]*?)<\/article>\s*<\/main>/i)?.[1];
  if (!original) throw new Error("Sky evaluation archive has changed");
  return [false, true].map(chinese => readEdition(original, chinese)).join("\n");
}
