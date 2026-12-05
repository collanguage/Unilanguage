const common = [
  ["ABHOR ↔ 火 huǒ", "abhor",
    "Featured mapping: 火 huǒ, Candidate / D / Low confidence. This is the author’s dialect observation. Independent evidence is pending. The standard translation is 憎恶 / 厌恶. The modern semantic comparison 恶 wù is Supported / A. The diachronic mapping horrēre → 骇 hài is Candidate / C. No historical relation is claimed.",
    "精选映射：火 huǒ，候选／D 级／低置信度。这是作者方言观察，独立证据待补。通用译义为憎恶／厌恶。现代语义比较恶 wù 有依据支持／A 级。历时映射 horrēre → 骇 hài 为候选／C 级。未提出历史关系主张。"],
  ["HORSE · 马 mǎ", "horse",
    "Standard translation: 马 (Supported). The cultural classification 马 → 午 → 火 is Candidate / D. No historical relation is claimed.",
    "通用译义：马（有依据支持）。文化分类马 → 午 → 火为候选／D 级。未提出历史关系主张。"],
];

const indices = {
  "english.html": {
    title: ["English semantic layer", "英语语义层"],
    intro: ["Explore English words as semantic structures in Unilanguage.", "在 Unilanguage 中把英语词作为语义结构来探索。"],
    entries: [
      ["Language · Meaning system", "语言 · 意义系统", "language", "Language comprises a system of meaning as well as sound and writing.", "语言既有声音和文字，也是一个意义系统。"],
      ["Human · Conscious being", "人 · 有意识的存在", "man", "The human layer connects body, mind, symbol and culture.", "人的层面联结身体、心智、符号和文化。"],
      ["Universe · Total existence", "宇宙 · 存在的整体", "universe", "The universe is the semantic field of all existence.", "宇宙是所有存在的语义场。"],
    ],
    features: [
      ["NEW → 牛 niú", "new", "The standard meaning of new is 新的. The cultural–temporal proposal is Draft / Candidate / D. No historical relation is claimed.", "new 的通用译义为新的。文化与时间分类提案为草稿／候选／D 级。未提出历史关系主张。"],
      ["horizon ↔ 火 huǒ · 地平线", "horizon", "Standard translation: 地平线. The visual proposal is Candidate / D. No historical relation is claimed.", "通用译义：地平线。视觉提案为候选／D 级。未提出历史关系主张。"],
    ],
  },
  "chinese.html": {
    title: ["Chinese semantic layer", "中文语义层"],
    intro: ["Explore Unilanguage through Chinese, Chinese characters, pinyin and semantic structure.", "以汉语、汉字、拼音和语义结构进入 Unilanguage。"],
    entries: [
      ["Language · 语言", "语言", "language", "Language need not be a barrier. It is a system we can analyze, connect and reconstruct.", "语言并非障碍。它是一个可以分析、连接和重构的系统。"],
      ["Human · 人", "人", "man", "Human beings bring body, consciousness, symbols and culture together.", "人是身体、意识、符号和文化的交汇点。"],
      ["Universe · 宇宙", "宇宙", "universe", "The universe is the semantic field of all existence.", "宇宙是所有存在的整体语义场。"],
    ],
    features: [
      ["牛 niú ← NEW", "new", "The usual meaning of 牛 is distinct from “new.” Connecting 丑牛 to renewal is the author’s cultural hypothesis, Draft / Candidate / D.", "牛的常规词义不包括“新”。丑牛与更新的联系是作者文化假说，草稿／候选／D 级。"],
      ["地平线 · horizon ↔ 火 huǒ", "horizon", "火 is a visual and cultural candidate for comparison. The direct meaning is 地平线.", "火是视觉与文化比较候选。直接词义是地平线。"],
    ],
  },
  "french.html": {
    title: ["French semantic layer", "法语语义层"],
    intro: ["Explore French words in the semantic system of Unilanguage.", "在 Unilanguage 的语义系统中探索法语词形。"],
    entries: [
      ["Langue · Language", "Langue · 语言", "language", "Language is a system of signs, sounds and meanings.", "语言是由符号、声音和意义构成的系统。"],
      ["Humain · Human", "Humain · 人", "man", "Human beings connect body, consciousness, symbols and culture.", "人联结身体、意识、符号和文化。"],
      ["Univers · Universe", "Univers · 宇宙", "universe", "The universe is the semantic field of all existence.", "宇宙是所有存在的语义场。"],
    ],
    features: [
      ["Nouveau · NEW → 牛 niú", "new", "Nouveau comes from Latin novellus, a derivative of novus. The comparison with 牛 is cultural and remains Candidate / D.", "nouveau 来自拉丁语 novellus，后者由 novus 派生。与牛的比较属于文化层面，仍为候选／D 级。"],
      ["Horizon · 地平线", "horizon", "Horizon comes from Greek through Latin. The comparison with 火 is a proposed visual association, Candidate / D.", "horizon 源自希腊语，经拉丁语传入。与火的比较为拟议的视觉联想，候选／D 级。"],
    ],
  },
};

export const languageIndexEditions = Object.fromEntries(Object.entries(indices).map(([name, index]) => {
  const html = ["en", "zh-Hans"].map((lang, i) => {
    const t = (en, zh) => i ? zh : en;
    const card = (title, slug, text) => '<section class="card"><h2>' + title + "</h2><p>" + text +
      '</p><a href="words/' + slug + '.html">' + t("Read entry", "阅读词条") + ' →</a></section>';
    return '<article class="section" lang="' + lang + '" data-reader-copy><h1>' + index.title[i] +
      "</h1><p>" + index.intro[i] + '</p><div class="cards">' +
      index.entries.map(([en, zh, slug, description, chinese]) => card(t(en, zh), slug, t(description, chinese))).join("") +
      [...index.features, ...common].map(([title, slug, en, zh]) => card(title, slug, t(en, zh))).join("") + "</div></article>";
  }).join("\n");
  return [name, [html, ...index.title]];
}));
