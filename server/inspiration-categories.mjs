const topics = {
  vocabulary: /词汇|詞彙|词条|詞條|术语|術語|新词|新詞|\b(?:vocabulary|lexicon|glossary|terminology|vocabulaire|lexique|terminologie)\b/iu,
  symbols: /符号|符號|图标|圖標|象形|\b(?:symbols?|icons?|pictograms?|symboles?|pictogrammes?)\b/iu,
  music: /音乐|音樂|旋律|作曲|\b(?:music|musique|melod(?:y|ies)|mélodies?)\b/iu,
  "writing-design": /文字设计|文字設計|文字系统|文字系統|字体|字體|字形|书写系统|書寫系統|人造文字|\b(?:writing systems?|script design|type design|typography|orthograph(?:y|ies|e|es)|typographie|systèmes? d[’']écriture)\b/iu,
};

export function inspirationCategories({kind, title, body, relation}) {
  const text = [title, body, relation].join("\n").normalize("NFKC");
  const matches = Object.entries(topics).filter(([category, pattern]) =>
    (category === "music" && kind === "music") || pattern.test(text));
  return matches.length ? matches.map(([category]) => category) : ["other"];
}
