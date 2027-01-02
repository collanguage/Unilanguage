import {markProtocolScriptLeaves} from "./reader-protocol-editions.mjs";
const article = (render, mark = false) => ["en", "zh-Hans"].map((lang, i) => {
 const body = render((en, zh) => i ? zh : en);
 return '<article lang="' + lang + '" data-reader-copy>' + (mark && !i ? markProtocolScriptLeaves(body) : body) + "</article>";
}).join("\n");
const p = text => "<p>" + text + "</p>";
const link = (href, text) => '<a href="' + href + '">' + text + "</a>";
const section = (title, body) => '<section class="section"><h2>' + title + "</h2>" + body + "</section>";
const card = (title, body) => '<section class="card"><h3>' + title + "</h3>" + body + "</section>";
const cards = items => '<div class="cards">' + items.join("") + "</div>";
const boundary = text => '<p class="boundary">' + text + "</p>";
const hero = (heading, body) => '<header class="hero"><h1>' + heading + "</h1>" + body + "</header>";

const graphNodes = [
  ["center-node", "Language", "语言", "words/language.html"],
  ["node-universe", "Universe", "宇宙", "words/universe.html"],
  ["node-human", "Human", "人", "words/man.html"],
  ["node-knowledge", "Knowledge", "知识"],
  ["node-ai", "AI", "智能"],
  ["node-protocol", "Protocol", "协议", "protocol.html"],
  ["node-symbol", "Symbol", "符号", "words/sign.html"],
];
export const graphEdition = article(t =>
  '<section class="page-title"><h1>' + t("Knowledge Graph", "知识图谱") + "</h1>" +
  p(t("The semantic graph connects words, meanings, symbols and concepts within Unilanguage.", "语义知识图谱连接 Unilanguage 中的词语、意义、符号与概念。")) + "</section>" +
  '<section class="panel graph-panel"><div class="graph-space">' +
  [..."abcdef"].map(letter => '<div class="graph-line line-' + letter + '" aria-hidden="true"></div>').join("") +
  graphNodes.map(([cls,en,zh,href]) => {
    const inner = ' class="graph-node ' + cls + '"><strong>' + t(en,zh) + "</strong>";
    return href ? '<a href="' + href + '"' + inner + "</a>" : "<div" + inner + "</div>";
  }).join("") + "</div></section>" +
  '<section class="section">' + cards([
    card(t("Language · Core node", "语言 · 核心节点"), p(t("Language connects sound, symbol, meaning, culture and human cognition.", "语言联结声音、符号、意义、文化和人类认知。")) + link("words/language.html", t("Open →", "打开 →"))),
    card(t("Knowledge · Structured meaning", "知识 · 结构化意义"), p(t("Knowledge is organized meaning, connected through concepts and semantic fields.", "知识是有组织的意义，经由概念与语义场相互联结。"))),
    card(t("Protocol · Rule system", "协议 · 规则系统"), p(t("The protocol defines how meaning is encoded, connected and reconstructed.", "协议规定意义如何编码、连接与重构。")) + link("protocol.html", t("Open →", "打开 →"))),
  ]) + "</section>", true);

const dataSections = [
  ["Schema v1.0 · Four independent status axes", "词条架构 v1.0 · 四条独立状态维度", [
    ["Entry", "词条", "Draft, Reviewed and Published describe editorial availability only.", "草稿、已审核和已发表只描述编辑发布状态。"],
    ["Mapping and hypothesis", "映射与假说", "Candidate, Reviewed, Supported, Rejected and A–D levels are graded independently.", "候选、已审核、有支持、已驳回及 A–D 等级独立评定。"],
    ["Evidence and history", "证据与历史", "Historical, phonetic–semantic, cognitive and speculative tracks each have their own status and confidence.", "历史、语音—语义、认知和推测四条证据轨各自记录状态和置信度。"],
    ["Literature", "文学", "Prose, poetry, translations and manuscripts can be published and searched. They never constitute historical evidence.", "散文、诗歌、译文与原稿可以发表和检索，均不构成历史证据。"],
  ], ["An entry may be published. A hypothesis must be graded. Literature may explore freely. Evidence must be evaluated independently.", "词条可以发表，假说必须标级，文学可以自由展开，证据必须独立核验。"], [
    ["docs/language-book-entry-schema-v1.md", "Read schema documentation", "阅读架构文档"], ["data/language-book.v1.0.json", "Open canonical JSON", "查看权威 JSON"],
  ]],
  ["Data lifecycle", "数据生命周期", [
    ["1 · Candidate", "1 · 候选", "Sources are prepared and review is pending. Calibration candidates can be shown only with visible Candidate identity.", "来源已整理，审核待完成。校准候选只有在可见地标明候选身份时才可展示。"],
    ["2 · Reviewed / Rejected / Needs Evidence", "2 · 已审核／已驳回／待补证据", "A named reviewer checks sources, boundaries, alternatives, conflicts and status.", "由具名审核者核查来源、边界、替代解释、冲突和状态。"],
    ["3 · Published", "3 · 已发表", "A separate release gate admits a validated record to the published evidence layer.", "经核验的记录须通过独立发布关卡，方可进入已发表证据层。"],
  ], ["AI extraction or source preparation alone cannot raise confidence or change review, experiment or publication status. The 19-record queue remains outside the Mapper. WATER, LANGUAGE, ADVANCE and LIGHT appear with explicit Candidate identity. ADVANCE and LIGHT experimental validation are Not Tested. LIGHT is retained without promotion.", "仅凭 AI 提取或整理来源，不得提高置信度或改变审核、实验和发布状态。19 条队列记录不进入映射器。WATER、LANGUAGE、ADVANCE 和 LIGHT 以明确标注的候选身份展示。ADVANCE 与 LIGHT 的实验验证尚未进行。LIGHT 保留而不晋级。"]],
  ["Package F · Fixed review queue", "方案 F · 固定审核队列", [
    ["Canonical published layer", "权威已发表层", "Six entries remain unchanged. Package F preserves the Package E published dataset and frozen experiment assets.", "6 条记录保持原样。方案 F 保留方案 E 的已发表数据集和冻结实验材料。"],
    ["Candidate review foundation", "候选审核基础", "Exactly 19 records. Each has source locators, boundaries of support, four evidence tracks, counterevidence and a human checklist.", "共 19 条记录，每条均有来源定位、支持与不支持范围、四条证据轨、反证和人工清单。"],
  ], null, [["candidate-review.html", "Open the Package F review queue", "打开方案 F 审核队列"], ["dictionary.html", "Open the published dictionary", "查看已发表词典"]]],
  ["Package G · Decision and publication gates", "方案 G · 决策与发布关卡", [
    ["Formal human decisions", "正式人工决策", "19 Pending, 0 Reviewed. Needs Evidence, Rejected and Reviewed require named reviewers, explicit reasons, evidence checks and append-only audit events.", "19 条待审，0 条已审核。「待补证据」「已驳回」和「已审核」均要求具名审核者、明确理由、证据核验和只追加的审计事件。"],
    ["Publication eligibility", "发布资格", "19 Not Eligible, 0 Published. Review is necessary, and publication also requires a separate release checklist and explicit approval from a human publisher.", "19 条不具备资格，0 条已发表。审核是必要条件，发布还须完成独立发布清单并由人工发布者明确批准。"],
  ], null, [["review-decisions.html", "Open the Package G decision register", "打开方案 G 决策记录"]]],
  ["Package G.1 · Seven independent layers", "方案 G.1 · 七个独立层次", [
    ["Mapping and etymology", "映射与词源", "Each English word has exactly one primary Chinese mapping. Author rationale, historical lineage and unclassified notes are separate objects.", "每个英语词恰有一个主要汉语映射。作者理由、历史谱系和未分类笔记是独立对象。"],
    ["Hypotheses and results", "假说与结果", "Sound, consonant and letter-symbol hypotheses each carry their status, evidence and confidence. Experiments cite hypotheses and preserve tested conditions and results.", "声音、辅音和字母符号假说各有状态、证据和置信度。实验引用相应假说并保留测试条件和结果。"],
    ["Object-level review", "逐对象审核", "Source Verification and AI Review are separate for each mapping, rationale, etymology, hypothesis, note and experiment.", "每项映射、理由、词源、假说、笔记和实验均分别进行来源核验和 AI 审核。"],
  ], null, [["semantic-mapper.html?q=water","WATER calibration","WATER 校准"],["semantic-mapper.html?q=language","LANGUAGE calibration","LANGUAGE 校准"],["semantic-mapper.html?q=advance","ADVANCE calibration","ADVANCE 校准"],["semantic-mapper.html?q=light","LIGHT Candidate","LIGHT 候选"]]],
  ["Package G.2 · Calibration source boundaries", "方案 G.2 · 校准来源边界", [
    ["Supported history", "有来源的历史", "The lexical lineage of LANGUAGE is source-backed and remains separate from the author’s proposed 朗 mapping.", "LANGUAGE 的词史有来源支持，与作者提出的朗映射分别记录。"],
    ["Disputed sound claim", "有争议的语音主张", "The W↔F/H idea is preserved. Official phonetic classifications do not support treating W and F as a voicing pair.", "保留 W↔F/H 的设想。正式语音分类不支持把 W 和 F 视为清浊对。"],
    ["Method before decision", "先方法，后决策", "The object-level AI rubric is active as a method only. No calibration object has received an AI review decision.", "对象级 AI 规则仅作为方法启用。校准对象均未获得 AI 审核决定。"],
  ], null, [["object-review-method.html","Open the review method","查看审核方法"]]],
  ["Package G.3 · ADVANCE boundary", "方案 G.3 · ADVANCE 边界", [
    ["Primary research mapping", "主要研究映射", "advance ↔ 往 remains an author-proposed Candidate. 推进 and 前进 remain secondary lexical mappings.", "advance ↔ 往仍为作者提出的候选。推进和前进仍为次要词义映射。"],
    ["Two independent analyses", "两套分析并列", "Author Analysis preserves ad.van.ce, ad.vance.ment and the vance observation. Source-backed etymology records avancer → *abantiāre → abante and avancer + -ment.", "作者分析保留 ad.van.ce、ad.vance.ment 及 vance 观察。有来源的词源记录为 avancer → *abantiāre → abante 以及 avancer + -ment。"],
    ["Future validation", "未来验证", "van/vance ↔ wang/往 is Untested with low confidence. The separate experimental plan is Not Tested and has no result.", "van／vance ↔ wang／往尚未检验，置信度低。独立实验计划尚未测试，无实验结果。"],
  ], null, [["words/advance.html","Open the ADVANCE word page","打开 ADVANCE 词条"]]],
  ["Package G.4 · LIGHT → 籁 boundary", "方案 G.4 · LIGHT → 籁边界", [
    ["Status lock", "状态锁", "The LIGHT entry and literary layer are Published. light ↔ 籁 remains Candidate, retained without promotion.", "LIGHT 词条和文学层已发表。light ↔ 籁保持候选，保留而不晋级。"],
    ["Independent history", "独立历史层", "Germanic/PIE, French/Latin and Chinese 籟 histories are stored independently. No English–Chinese cognacy is claimed.", "英语的日耳曼语／原始印欧语词史、法语／拉丁语词史与汉语籟的历史分别记录，未主张英汉同源。"],
    ["Deduplicated hypotheses", "去重假说", "Four European surface positives represent one deep PIE *leuk- family. Cross-modal and L-Light hypotheses remain Untested with low confidence. The experiment remains Not Tested.", "四个欧洲语表层正例归于同一深层原始印欧语 *leuk- 词族。跨感官及 L-Light 假说仍未检验，置信度低，实验尚未测试。"],
  ], null, [["words/light.html","Open the LIGHT word page","打开 LIGHT 词条"]]],
];
export const dataEdition = article(t => hero(t("Data Foundation", "数据基础"),
  p(t("Language Book Entry Schema v1.0 · A cross-language comparable semantic database with independently evaluated layers.", "语言书词条架构 v1.0 · 各层独立评估的跨语言可比较语义数据库。")) +
  p(t("This schema snapshot records 13 unified records, including lexical records and the Namcha Barwa named-entity and literary entry.",
    "此架构快照记录 13 条统一记录，包括词汇记录及南迦巴瓦专名／文学词条。")) +
  p(t("The separate Package E/F/G review queue has 19 candidates and receives no automatic promotion through schema migration.",
    "方案 E／F／G 的 19 条候选继续单独审核，架构迁移不会使其自动晋级。"))) +
  dataSections.map(([en,zh,rows,rule,links]) => section(t(en,zh),
    cards(rows.map(([label,translated,body,bodyZh]) => card(t(label,translated),p(t(body,bodyZh))))) +
    (rule ? boundary(t(...rule)) : "") + (links ? p(links.map(([href,en,zh]) => link(href,t(en,zh))).join(" · ")) : ""))).join("") +
  p(t("Unilanguage Language Book · Evidence → signed decision · Reviewed and Published are separate · Explicit release approval",
    "Unilanguage 语言书 · 证据 → 签署决定 · 已审核与已发表分别记录 · 发布需明确批准")), true);
