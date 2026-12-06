import { structuralWordPhrases } from "./reader-structural-word-phrases.mjs";
import { pipelineProse } from "./reader-pipeline-translations.mjs";

const headings = [
  ["Literary Introduction / Author Observation", "文学导入／作者原始观察"],
  ["Basic Meaning", "基本词义"], ["Multilingual Mapping", "多语言对应"],
  ["Etymology", "词源"], ["Multidimensional Mapping", "多维映射"],
  ["Mapping Justification", "映射论证"], ["Protocol References", "协议依据"],
  ["Translation Protocol", "翻译协议"], ["Examples", "例句"], ["Community", "社区共创"],
];

const phrases = [
  ["Language Book · Space Protocol Primitive", "语言书 · 空间协议原语"],
  ["Original observation · 原始观察", "原始观察"],
  ["Preserved as author provenance, not newly endorsed etymology.", "保留此记录作为作者出处，未据此认定词源。"],
  ["Context and sense determine the translation.", "译法取决于语境及所选义项。"],
  ["Modern semantic comparison; Historical Relation: Not claimed.", "现代语义比较；历史关系未提出主张。"],
  ["Old English abufan (a- + bufan; bufan from be- + ufan) → Middle English above/aboven → above. Over is a related Germanic comparison, not an intervening ancestor.", "古英语 abufan（a- + bufan；bufan 源自 be- + ufan）→ 中古英语 above/aboven → above。over 是有关联的日耳曼语比较项，未进入这条中间祖先链。"],
  ["Historical / lexical branches", "历史与词汇分支"],
  ["abufan · Old English · Before 12th century: above / higher location.", "abufan · 古英语 · 12 世纪前：在上方／位置更高。"],
  ["above / aboven · Middle English · Medieval: higher location; relational use.", "above／aboven · 中古英语 · 中世纪：较高位置；用于表示相对关系。"],
  ["above · Modern English · Present day: higher than in location, rank or quantity.", "above · 现代英语 · 当代：在位置、等级或数量上高于。"],
  ["These are explicitly scoped branches and comparisons. Transformation arrows below are not historical chronology.", "这些分支与比较均有明确范围。下文转换箭头不表示历史时间顺序。"],
  ["Standard Meaning / Identity", "通用译义／身份"],
  ["Evidence Status: Reviewed · Unrated (entry mapping only). Featured selection is editorial, not an evidence grade. Pending is a valid research result.", "证据状态：已审核 · 未评级（仅指词条映射）。精选由编辑选定，证据单独评级。待定是有效的研究结果。"],
  ["Research / Evidence / Counterinterpretation", "研究／证据／反向解释"],
  ["languagesbook.com legacy entry: above，上面。上 over", "languagesbook.com 旧词条：above，上面。上 over"],
  ["ABOVE — focused dictionary verification", "ABOVE — 专项词典核验"],
  ["汉典 上 — basic/detailed senses only", "汉典「上」— 仅基本及详细义项"],
  ["Meaning and structural fit are independent of phonetic resemblance. No Featured winner is selected. Mainland print evidence remains Pending.", "意义与结构契合度独立于语音相似度。未选定精选映射。中国大陆纸本证据仍待核。"],
  ["A lamp above a table need not touch it; a book on the table may do so.", "桌子上方的灯可以不接触桌面，桌子上的书则可能接触桌面。"],
  ["Full record / reversible provenance", "完整记录／可追溯来源"],
  ["Focused review and freeze", "专项审核与冻结记录"],
  ["Mapping Framework", "多维映射框架"], ["Space Protocol", "空间协议"],
  ["Protocol relation ≠ lexical etymology.", "协议关系与词汇词源分别记录。"],
  ["Translate the selected sense first: 在……上方 / 高于 / 超过（依关系与语境）. A literary or structural comparison never replaces the ordinary meaning automatically.", "优先翻译所选义项：在……上方／高于／超过（依关系与语境）。文学或结构比较不能自动替代一般词义。"],
  ["Editorial illustration, not an early attestation.", "编辑示例，不作早期书证。"],
  ["Contribute precise dictionary entries, independent evidence or counterexamples. Pending is a valid research result.", "欢迎提供准确的词典条目、独立证据或反例。待定是有效的研究结果。"],
  ["← Back to Language Book", "← 返回语言书"],
  ["Interpretive · Historical Relation: Not claimed", "解释性 · 历史关系未提出主张"],
  ["Featured Mapping: Pending", "精选映射：待定"],
  ["Historical Relation: Not claimed", "历史关系：未提出主张"],
];

const researchPhrases = Object.entries(pipelineProse).filter(([, translation]) => typeof translation === "string");

export function hasStructuralWordEdition(slug) {
  return Object.hasOwn(structuralWordPhrases, slug);
}

export function structuralWordEdition(archive, slug) {
  const record = structuralWordPhrases[slug];
  const body = archive.replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/, () => "WORD_SOURCE_LINK")
    .replace("<h1>" + record.label + "</h1>", "")
    .replace('<div class="second-pipeline"><h2>' + record.label + '</h2>', '<div class="second-pipeline">');
  const sections = { RELATION: "关系", PROTOCOL: "协议", SENSES: "义项",
    TRANSFORMATION: "转换", PHYSICAL: "物理关系", ABSTRACT: "抽象义", SYMBOLIC: "符号" };
  return ["en", "zh-Hans"].map(locale => {
    const zh = locale === "zh-Hans";
    let index = 0;
    let html = body.replace(/<h2>([①-⑩]) [^<]+<\/h2>/g, (_, number) => {
      const heading = headings[index++];
      return "<h3>" + number + " " + heading[zh ? 1 : 0] + "</h3>";
    });
    if (index !== headings.length || !html.includes("WORD_SOURCE_LINK")) throw new Error(record.label + " archive structure changed");
    html = html.replace(/<h3>([A-Z]+)<\/h3>/g, (_, title) =>
      "<h4>" + (zh ? sections[title] || title : title) + "</h4>")
      .replace("<h3>Evidence boundaries / 证据边界</h3>", zh ? "<h4>证据边界</h4>" : "<h4>Evidence boundaries</h4>");
    if (zh) {
      for (const [source, translated] of [...record.phrases, ...researchPhrases, ...phrases]) {
        html = html.replaceAll(source, () => translated);
      }
      html = html.replace("Language Book · Transformation / Structural-Semantic", "语言书 · 转换／结构—语义")
        .replace("Language Book · Transformation / Symbolic", "语言书 · 转换／符号")
        .replace("Evidence Status: Candidate · C (entry mapping only). Featured selection is editorial, not an evidence grade. Pending is a valid research result.", "证据状态：候选 · C 级（仅指词条映射）。精选由编辑选定，证据单独评级。待定是有效的研究结果。")
        .replaceAll(" — focused dictionary verification", " — 专项词典核验")
        .replaceAll(" — basic/detailed senses only", " — 仅基本及详细义项")
        .replace(">Sound Protocol<", ">声音协议<")
        .replace("Translate the selected sense first: " + record.gloss + ". A literary or structural comparison never replaces the ordinary meaning automatically.", "优先翻译所选义项：" + record.gloss + "。文学或结构比较不能自动替代一般词义。")
        .replace("<p>" + record.examples[0] + "</p><p>" + record.examples[1] + "</p>",
          '<p>' + record.examples[1] + '</p><p lang="en">' + record.examples[0] + '</p>');
    } else {
      html = html.replace("Original observation · 原始观察", "Original observation")
        .replaceAll(record.gloss, record.glossEnglish)
        .replace("<p>" + record.examples[1] + "</p>", '<p lang="zh-Hans">' + record.examples[1] + '</p>');
    }
    html = html.replace("<p>" + record.observation + "</p>",
      '<p lang="zh-Hans">' + record.observation + '</p>' + (zh ? "" : '<p>Translation: ' + record.observationEnglish + '</p>'))
      .replace("WORD_SOURCE_LINK", '<p><a href="#word-source-archive">' + (zh ? "查看原始结构化研究记录" : "Open the original structured research record") + "</a></p>");
    return '<article class="reader-word-full" data-reader-copy lang="' + locale + '"><h2>' + record.label +
      (zh ? " 词条正文" : " full entry") + "</h2><p>" +
      (zh ? "简体中文阅读版 · 作者原始观察、例句和来源保留原样。" : "English reading edition · The author’s observation, examples and sources are preserved.") +
      "</p>" + html + "</article>";
  }).join("\n");
}
