// These reader translations cover the four ABHOR layers while preserving
// the original usage examples, published record and independent evidence.
const prose = [
  ["取“憎恶／厌恶”的动词义；恶 wù 较书面，不混 è／ě／wū，也不保证可在每句话中逐字替换。",
    "The comparison uses the verb sense ‘detest / loathe’. 恶 wù is relatively literary and is distinguished from è, ě and wū. Word-for-word substitution depends on the sentence."],
  ["骇以惊惧／受惊义比较 HORRĒRE 的身体反应阶段，不是现代 abhor 的普通翻译，也不覆盖竖毛／战栗的所有义项。",
    "骇 in the sense of being startled or terrified compares with the bodily response stage of HORRĒRE. Modern abhor has its own standard translation; this comparison does not cover every sense of bristling or shuddering."],
  ["火不是 primary standard mapping，不是已独立验证的方言事实，也不是词源证据。既有 Featured 候选身份保留：",
    "火 remains a featured candidate outside the standard mapping. Independent dialect verification is pending, and the observation supplies no etymological evidence. Its recorded candidate status remains:"],
  ["；不因展示位置改变评级。", ". Its position on the page does not change its grade."],
  ["Supported 只支持恶的限定现代语义；骇仍为 Candidate；火为 Author-attested，独立方言证据与地域仍 Pending。纸本辞书核验缺口保留；语音分数是暂定编辑评分，不是历史概率。",
    "Supported applies only to the scoped modern meaning of 恶. 骇 remains a Candidate. 火 is author-attested, with independent dialect evidence and region still Pending. Print dictionary verification remains incomplete. The phonetic score is a provisional editorial assessment, not a historical probability."],
  ["源语词史与跨语言比较分开。三条跨语言 ", "Source-language word history is recorded separately from cross-language comparison. For all three cross-language comparisons: "],
  ["，不主张共同词源。词条 ", ". No common etymology is claimed. The entry’s "],
  [" 不等于候选已被证明。", " status does not establish a candidate."],
];

const labels = [
  ["Language Book · One Entry, Multiple Layers", "Language Book · One Entry, Multiple Layers", "语言书 · 单条记录的多层结构"],
  ["Standard Translation: ", "Standard translation:", "通用译义："],
  ["现代标准 ", "Modern standard", "现代标准"],
  ["历史比较 ", "Historical comparison", "历史比较"],
  ["作者方言观察 ", "Author’s dialect observation", "作者方言观察"],
  ["1 · Modern Standard Mapping｜现代标准语义", "1 · Modern Standard Mapping", "1 · 现代标准语义"],
  ["2 · Diachronic Stage Mapping｜历史阶段比较", "2 · Diachronic Stage Mapping", "2 · 历史阶段比较"],
  ["3 · Dialect / Author Observation｜作者方言观察", "3 · Dialect / Author Observation", "3 · 作者方言观察"],
  ["4 · Evidence &amp; Limits｜证据边界", "4 · Evidence and Limits", "4 · 证据边界"],
  ["Phonetic score ", "Phonetic score", "语音评分"],
  ["Author: ", "Author:", "作者："],
  ["Author-reported sense: ", "Author-reported sense:", "作者报告的义项："],
  ["Region: ", "Region:", "地区："],
  ["Independent dialect evidence: ", "Independent dialect evidence:", "独立方言证据："],
  ["Standard Mapping ≠ Diachronic Mapping ≠ Author Observation", "Standard Mapping ≠ Diachronic Mapping ≠ Author Observation", "通用映射、历时映射与作者观察分别记录"],
  ["Research / Evidence · 完整证据、反例与原始评分 →", "Research, counterexamples and original scores →", "研究证据、反例与原始评分 →"],
];

export function localizeAbhorMapper(source, bilingual) {
  const boundary = source.indexOf("  const grade = ");
  const card = source.indexOf("  const escReader");
  if (boundary < 0 || card < boundary) throw new Error("ABHOR reader template changed");
  let original = source.slice(boundary, card);
  const replaceAll = (key, value) => {
    if (!original.includes(key)) throw new Error("ABHOR reader text changed: " + key);
    original = original.replaceAll(key, () => value);
  };
  for (const [zh, en] of prose) replaceAll(zh, bilingual(en, zh));
  for (const [key, en, zh] of labels) replaceAll(key, bilingual(en, zh) + (key.endsWith(" ") ? " " : ""));
  for (const field of ["m.status", "m.confidence", "a.status", "a.region", "d.independent_dialect_evidence.status", "e.historical_relation_status", "e.entry_status", "d.status", "d.confidence"]) {
    replaceAll('${esc(' + field + ')}', '${term(' + field + ')}');
  }
  replaceAll('${esc(a.reported_meaning)}',
    '${pair("holding a grievance against someone, feeling dissatisfied with them, reacting with aversion, or detesting them", a.reported_meaning)}');
  const regionLine = '<p>' + bilingual("Region:", "地区：") +
    ' ${term(a.region)}<br>' + bilingual("Independent dialect evidence:", "独立方言证据：") +
    ' ${term(d.independent_dialect_evidence.status)}</p>';
  replaceAll(regionLine, regionLine + '<details><summary>' +
    bilingual("Original author wording", "作者记录原文") +
    '</summary><p lang="zh-Hans">${esc(a.reported_meaning)}</p></details>');
  replaceAll(" · Level ", " · " + bilingual("Level", "层级") + " ");
  replaceAll(" · Evidence ", " · " + bilingual("Evidence confidence", "证据置信度") + " ");
  replaceAll('Historical Relation: ', bilingual("Historical relation:", "历史关系：") + " ");
  return source.slice(0, boundary) + original + source.slice(card);
}
