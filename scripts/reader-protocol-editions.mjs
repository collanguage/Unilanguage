import {scriptLocaleEnabled,scriptReadingCatalog} from "./reader-script-locales.mjs";
// Reading editions for the protocol and translation directories and SPACE.
const conceptCards = [
  ["S1", "Above / below", "上／下", "Vertical relations organize height, power, aspiration and grounding.", "垂直关系可以组织高度、权力、追求与立足等意义。"],
  ["S2", "Inside / outside", "内／外", "Containment distinguishes membership, privacy, protection and exclusion.", "容纳关系区分归属、私密、保护与排除。"],
  ["S3", "Near / far", "近／远", "Distance structures accessibility, intimacy, attention and relevance.", "距离可以组织可接近性、亲密度、注意力与相关性。"],
  ["S4", "Toward / away", "趋近／离开", "Direction provides a path for physical and abstract change.", "方向为物理变化和抽象变化提供路径。"],
  ["S5", "Boundary", "边界", "A boundary creates an inside and an outside. Crossing it changes the semantic state.", "边界产生内与外。跨越边界会改变语义状态。"],
  ["S6", "Containment", "容纳", "A container may protect, limit, include or conceal what it holds.", "容器可以保护、限制、包含或隐藏其中之物。"],
  ["S7", "Path", "路径", "Movement can be represented as SOURCE → PATH → GOAL.", "移动可以表示为「来源 → 路径 → 目标」。"],
  ["S8", "Center / edge", "中心／边缘", "Position may organize importance, visibility and social membership.", "位置可以组织重要性、可见性与社会归属。"],
];
const operations = [
  ["MOVE", "移动", "Transfer, direction and path.", "转移、方向与路径。", "source, path, goal", "来源、路径、目标", "clouds move across the sky", "云横过天空"],
  ["UP", "上升", "Elevation, expansion and activation.", "升高、扩展与激活。", "vertical elevation", "垂直升高", "a bird rises", "鸟向上飞"],
  ["DOWN", "下降", "Descent, depth and grounding.", "下降、深度与落地。", "descent and grounding", "下降与落地", "rain falls", "雨落下"],
  ["EXIST", "存在", "Being, presence and location.", "存在、在场与定位。", "location and presence", "定位与在场", "a star is in the sky", "星在天上"],
  ["CONNECT", "连接", "Relation among concepts and systems.", "概念与系统之间的关系。", "contact and relation", "接触与关系", "sky connects horizon and distance", "天空连接地平线与远方"],
  ["CHANGE", "变化", "Transformation between semantic states.", "语义状态之间的转换。", "transition between states", "状态间转换", "day changes into night", "白昼变为黑夜"],
];
const evidence = [
  ["Established", "已确立", "Documented meanings, uses and historical forms.", "有文献支持的词义、用法与历史形式。"],
  ["Supported", "有支持", "Theory plus multiple relevant cases.", "具有理论依据和多个相关案例。"],
  ["Experimental", "实验性", "A testable Collanguage hypothesis awaiting broader review.", "可检验但仍等待广泛评审的 Collanguage 假说。"],
  ["Poetic / cultural", "文学／文化", "A cultural interpretation that does not constitute historical etymological evidence.", "文化解释，不构成历史词源证据。"],
];
const section = (heading, content) => '<section class="section"><h2>' + heading + "</h2>" + content + "</section>";
const card = (heading, body, label = "") => '<div class="card">' + (label ? '<p class="label">' + label + "</p>" : "") + "<h3>" + heading + "</h3>" + body + "</div>";
const cards = items => '<div class="cards">' + items.join("") + "</div>";
const p = text => "<p>" + text + "</p>";
const link = (href, text) => '<a href="' + href + '">' + text + "</a>";
const hero = (label, heading, subtitle, body) => '<header class="hero"><p class="eyebrow">' + label +
  "</p><h1>" + heading + '</h1><p class="subtitle">' + subtitle + "</p>" + body + "</header>";
const boundary = text => '<p class="boundary">' + text + "</p>";
// Only generated English reading-edition leaves with exact catalog matches.
 // The outer article, text, heading IDs, links and frozen source appendix stay intact.
export function markProtocolScriptLeaves(html,context=process.env.CONTEXT) {
  if (!scriptLocaleEnabled("ii",context)) return html;
  const phrases=scriptReadingCatalog(context).phrases.ii;
  return html.replace(/<(p|h[1-4]|th|td|a|strong|dt|dd|li)(\s[^<>]*)?>([^<>]+)<\/\1>/g,(whole,tag,attrs="",raw)=>{
    const source=raw.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/\s+/g," ").trim();
    if (!Object.hasOwn(phrases,source) || /(?:^|\s)(?:lang\s*=|data-reader-|data-script-)/.test(attrs)) return whole;
    return "<"+tag+attrs+'><span data-reader-text><span lang="en">'+raw+"</span></span></"+tag+">";
  });
}
const localized = render => ["en", "zh-Hans"].map((lang, i) => {
  const body=render((en, zh) => i ? zh : en);
  return '<article lang="' + lang + '" data-reader-copy>' + (i ? body : markProtocolScriptLeaves(body)) + "</article>";
}).join("\n");

function casePath(t, prefix) {
  return '<nav class="case-path" aria-label="' + t("Sky case", "Sky 案例") + '"><p class="label">' +
    t("The first complete case", "第一组完整案例") + '</p><div class="case-grid">' +
    link(prefix + "protocol/protocol.space.html", t("Protocol Book · Spatial semantics", "协议书 · 空间语义基础")) +
    link(prefix + "words/sky.html", t("Language Book · Sky", "语言书 · Sky／天空")) +
    link(prefix + "translation/sky.utp.html", t("UTP Lab · Sky translation evaluation", "翻译实验室 · Sky 翻译评测")) +
    "</div></nav>";
}

const spatial = localized(t => {
  const directionCards = rows => cards(rows.map(([id, en, zh, description, translation]) => card(t(en, zh), p(t(description, translation)), id)));
  const record = [
    [t("Rule ID", "规则编号"), "UNI-SPACE-001"],
    [t("Claim", "主张"), t("Spatial relations provide a testable layer for semantic construction and translation.", "空间关系为语义建构与翻译提供可检验层级。")],
    [t("Origin", "来源"), t("Cognitive linguistics and Unilanguage protocol organization", "认知语言学与 Unilanguage 协议化组织")],
    [t("Author / project", "作者／项目"), "Collanguage / Unilanguage"],
    [t("Evidence status", "证据状态"), t("Supported framework. Individual mappings are rated separately.", "框架有支持，具体映射另行评级。")],
    [t("Review status", "审核状态"), t("AI-assisted draft. Expert review pending.", "AI 辅助草案，等待专家评审。")],
    [t("Version / date", "版本／日期"), "1.3 / 2026-08-07"],
  ];
  return hero(t("Protocol Book · Chapter 02", "协议书 · 第二章"), t("Spatial Semantics", "空间语义"),
    t("Spatial foundations", "空间语义基础 · 简体中文阅读版"),
    p(t("Version 1.3 · Sky case integration · 2026-08-07", "版本 1.3 · Sky 案例整合版 · 2026-08-07")) +
    p(t("Space is where meaning occurs and a relational structure through which meaning becomes locatable, comparable and imaginable.", "空间既是意义发生的地方，也是使意义得以定位、比较和想象的一种关系结构。"))) +
    casePath(t, "../") +
    section(t("Definition: what is space?", "定义：什么是空间？"),
      p(t("Space is a relational field in which an entity, event or idea can be located, oriented, bounded, separated, connected or moved.", "空间是一种关系场。实体、事件或观念可以在其中被定位、定向、设定边界、分离、连接或移动。")) +
      p(t("Physical space concerns observable relations among bodies and places. Semantic space concerns structured relations through which ideas are understood.", "物理空间涉及身体与地点之间可观察的关系。语义空间涉及帮助人们理解观念的结构性关系。")) +
      boundary(t("Protocol position: SPACE is a theory chapter in the Protocol Book. It is not a named operation in the current Semantic Protocol. It explains spatial foundations for MOVE, EXIST, UP, DOWN and CONNECT.", "协议定位：SPACE 是协议书中的理论章节，并非当前语义协议的正式操作名。它解释 MOVE、EXIST、UP、DOWN 与 CONNECT 等操作的空间基础。"))) +
    section(t("Spatial direction", "空间方向"), directionCards(conceptCards.slice(0, 4))) +
    section(t("Spatial relations", "空间关系"), directionCards(conceptCards.slice(4))) +
    section(t("Spatial metaphor", "空间隐喻"),
      p(t("People repeatedly draw on bodily and spatial experience to understand non-spatial domains, including high status, deep thought, close relations, distant memory, entering a profession and leaving a state.", "人们反复借助身体经验和空间经验理解非空间领域，例如地位高、思想深、关系近、记忆遥远、进入职业以及离开某种状态。")) +
      '<p class="formula">' + t("PHYSICAL RELATION → CONCEPTUAL STRUCTURE → LINGUISTIC EXPRESSION", "物理关系 → 概念结构 → 语言表达") + "</p>") +
    section(t("Space and meaning", "空间与意义"), p(t("Spatial relations cannot explain every meaning. They form an important, testable layer for constructing, comparing and translating meaning. Context determines which spatial features are active.", "空间关系不能解释所有意义，但为意义的建构、比较和翻译提供一个重要且可检验的层级。语境决定哪些空间特征被激活。"))) +
    section(t("Semantic Protocol operations", "语义协议操作"),
      "<table><thead><tr><th>" + t("Operation", "操作") + "</th><th>" + t("Spatial basis", "空间基础") +
      "</th><th>" + t("Example", "示例") + "</th></tr></thead><tbody>" +
      operations.map(([id, zh, , , basis, basisZh, example, exampleZh]) =>
        "<tr><td>" + t(id, zh) + "</td><td>" + t(basis, basisZh) + "</td><td>" + t(example, exampleZh) + "</td></tr>").join("") +
      "</tbody></table>") +
    section(t("Applied case: Sky", "应用案例：Sky"),
      p(t("In ordinary use, sky activates ABOVE and OPEN SPACE. Literary and cultural contexts may additionally activate COVER, VAULT, BOUNDARY, FREEDOM, FATE or HEAVEN.", "sky 在日常用法中激活上方和开放空间。文学和文化语境还可能激活覆盖、穹隆、边界、自由、命运或天界。")) +
      p(t("The Collanguage hypothesis sky ↔ 盖 tests whether phonetic similarity and a shared cover metaphor can support a cross-language semantic mapping.", "Collanguage 的 sky ↔ 盖假说检验语音相似与共同的覆盖隐喻能否支持跨语言语义映射。")) +
      boundary(t("The protocol provides a basis for comparison. Historical cognacy is not established by this comparison.", "协议允许建立可检验的比较。该比较不足以确立历史同源。")) +
      p(link("../words/sky.html", t("Read the complete Sky entry →", "阅读完整 Sky 词条 →")))) +
    section(t("Evidence and evaluation", "证据与评估"), cards(evidence.map(([en, zh, text, translation]) => card(t(en, zh), p(t(text, translation)))))) +
    section(t("Protocol record", "协议记录"), "<table><tbody>" + record.map(([name, value]) =>
      '<tr><th scope="row">' + name + "</th><td>" + value + "</td></tr>").join("") + "</tbody></table>") +
    section(t("Continue the knowledge chain", "继续知识链"),
      '<nav class="chapter-nav" aria-label="' + t("Continue reading", "继续阅读") + '">' +
      link("../protocol.html", t("Protocol index", "协议目录")) +
      link("../words/sky.html", t("Sky Language Book", "Sky 语言书")) +
      link("../translation/sky.utp.html", t("Sky UTP Lab", "Sky 翻译实验")) + "</nav>");
});

const protocol = localized(t => {
  const chapters = [
    [t("Mapping Framework", "多维映射框架"), t("Framework", "框架"), t("The general methodology for multidimensional semantic mapping.", "多维语义映射的总方法。"), "protocol/protocol.mapping-framework.html"],
    [t("Hypothesis Lab", "假说实验室"), t("Research registry", "研究登记"), t("Testable sound, script, cognition, deep-history and transformation proposals with fixed evidence metadata.", "以固定证据元数据登记可检验的声音、文字、认知、深历史与转换提案。"), "hypothesis-lab.html"],
    [t("SPACE · Spatial semantics", "空间语义"), t("Chapter 02", "第二章"), t("Direction, boundary, containment, path and spatial metaphor.", "方向、边界、容纳、路径与空间隐喻。"), "protocol/protocol.space.html"],
    [t("SOUND · Sound structure", "声音结构"), "", t("Phonetic and semantic relations across languages.", "跨语言的语音与语义关系。"), "protocol/protocol.sound.html"],
  ];
  return hero(t("Protocol Book", "协议书"), t("Semantic Protocol", "语义协议"), t("Rules and structures of meaning", "意义的规则与结构"),
    p(t("The Protocol Book contains two related kinds of knowledge: named semantic operations and theoretical chapters explaining their foundations.", "协议书包含两类相互关联的知识：正式命名的语义操作，以及解释这些操作理论基础的章节。"))) +
    section(t("Theory chapters", "理论章节"), cards(chapters.map(([title, label, text, href]) =>
      card(title, p(text) + (href.endsWith("protocol.space.html") ? p(t("Supported framework", "有支持的框架")) : "") + link(href, t("Open →", "打开 →")), label)))) +
    section(t("Current operations", "当前操作"), cards([0, 5, 3, 1, 2, 4].map(index => {
      const [en, zh, text, translated] = operations[index];
      return card(t(en, zh), p(t(text, translated)));
    }))) + casePath(t, "");
});

const translation = localized(t => {
  const layers = [
    ["Literal meaning", "字面意义", "What does the expression directly identify?", "表达直接指向什么？"],
    ["Semantic meaning", "语义意义", "Which relations and features are active?", "哪些关系与特征被激活？"],
    ["Cultural meaning", "文化意义", "Which cultural frame is required?", "需要重构什么文化框架？"],
    ["Meaning reconstruction", "意义重构", "What output best preserves the intended effect?", "什么输出最能保留原有作用？"],
  ];
  return hero(t("Unilanguage Translation Protocol Laboratory", "共通语言翻译协议实验室"), t("UTP Lab", "翻译协议实验室"),
    t("Translation evaluation and meaning reconstruction", "翻译评测与意义重构"),
    p(t("Version 1.1 · Case directory · 2026-08-07", "版本 1.1 · 案例目录版 · 2026-08-07")) +
    p(t("UTP Lab is an integrated testing environment where Protocol Book rules and Language Book data are applied to real translation decisions.", "UTP 翻译实验室是综合测试环境，在这里，协议书规则和语言书数据用于实际翻译判断。"))) +
    section(t("Purpose", "目的"), p(t("Translation involves more than replacing words. UTP evaluates referential meaning, semantic structure, cultural meaning, sound mapping, protocol mapping and meaning reconstruction.", "翻译不限于词语替换。UTP 评估指称意义、语义结构、文化意义、声音映射、协议映射与意义重构。"))) +
    section(t("Evaluation layers", "评测层级"), cards(layers.map(([en, zh, text, translated]) => card(t(en, zh), p(t(text, translated)))))) +
    section(t("Published evaluations", "已发布评测"), card(t("Sky translation evaluation", "Sky 翻译评测"),
      p(t("Compare 天空, 天, 昊, 苍穹, 穹盖 and the experimental sky ↔ 盖 mapping.", "比较天空、天、昊、苍穹、穹盖及实验性的 sky ↔ 盖映射。")) +
      p(t("Mixed evidence", "混合证据")) + link("translation/sky.utp.html", t("Open Sky UTP →", "打开 Sky 翻译评测 →")), "UTP-SKY-001")) +
    casePath(t, "");
});

export const protocolEditions = {
  "protocol.html": [protocol, "Semantic Protocol", "语义协议"],
  "protocol/protocol.space.html": [spatial, "Spatial Semantics", "空间语义"],
  "translation-protocol.html": [translation, "UTP Lab", "翻译协议实验室"],
};
