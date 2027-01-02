import {markProtocolScriptLeaves} from "./reader-protocol-editions.mjs";
const article = (render, mark = false) => ["en", "zh-Hans"].map((lang, i) => {
  const body = render((en, zh) => i ? zh : en);
  return '<article lang="' + lang + '" data-reader-copy>' + (mark && !i ? markProtocolScriptLeaves(body) : body) + "</article>";
}).join("\n");

const entries = [
  ["Historical and etymological evidence", "历史与词源证据",
    "Etymological and historical dictionaries, linguistic research, corpora and primary sources can provide external evidence. Factual claims that rely on them require numbered inline citations such as [1].",
    "词源词典、历史词典、历史语言学研究、语料库与原始文献可提供外部证据。依赖这些来源的事实性主张须使用 [1] 等正文编号引文。"],
  ["Cultural sources · Optional", "文化资料 · 可选",
    "Documented mythology, literature, songs, religious texts, folklore and ethnographic sources can support claims about cultural association, usage, semantic change or lexicalization. Verify specific mythological and religious claims against traceable sources before presenting them as external evidence.",
    "有记录的神话、文学、歌曲、宗教文本、民俗与民族志资料可支持文化关联、用法、语义变化或词汇化方面的主张。具体神话和宗教主张须通过可追溯来源核验，才可作为外部证据呈现。"],
  ["Unilanguage analysis and proposed mappings", "Unilanguage 分析与拟议映射",
    "Cross-language resemblance, phonetic–semantic association, cognitive comparison and proposed protocol mapping are project interpretations. Label them explicitly. A source supporting a nearby fact does not establish the proposed etymology.",
    "跨语言相似、语音—语义关联、认知比较和拟议协议映射属于项目解释，须明确标注。外部来源对邻近事实的支持不足以确立拟议词源。"],
];
const quality = [
  ["Prefer primary and authoritative sources", "优先原始与权威来源", "Use primary texts, historical dictionaries and scholarly publications for important historical claims. General dictionaries and collaborative resources may help locate materials. Consequential claims need additional evidence.", "重要历史主张使用原始文献、历史词典和学术出版物。通用词典与协作型资料可辅助查找材料，关键主张需要更多证据。"],
  ["Cite where the claim appears", "在主张处引用", "Place [1] or [2] beside the relevant factual sentences and give full bibliographic details in the reference list. An isolated link list is insufficient.", "在相关事实性语句旁标注 [1] 或 [2]，并在参考文献表提供完整书目信息。仅列一组独立链接不足以支撑主张。"],
  ["Record uncertainty", "记录不确定性", "Mark disputed, tentative or limited evidence and keep counterevidence visible.", "标明有争议、暂定或有限的证据，并保留可见的反证。"],
  ["Preserve the chain", "保留证据链", "Source → Observation → Mapping → Hypothesis → Experiment → Evaluation → Protocol", "来源 → 观察 → 映射 → 假说 → 实验 → 评测 → 协议"],
];
const policy = [
  ["One claim, one evidence scope", "逐项限定", "Verify modern meaning, historical meaning, script form, phonology, textual attestations and reconstructions separately. Mark records pending if a specific dictionary entry is unavailable. Do not supply unverifiable page numbers, definitions or quotations.", "现代义、历史义、字形、音韵、书证和拟音分别核验。无法取得具体辞书条目时标为待定，不补写页码、释义或引文。"],
  ["Platform and edition provenance", "平台与版本", "ZDIC may support a sense within the platform’s scope. Label its classical text content as mediated transcription. It does not count as directly checking an edited version of 《说文解字》, 《广韵》 or 《集韵》.", "汉典可支持限定的平台义项。其古籍内容须标为转录中介，不可视为已直接校勘《说文解字》《广韵》或《集韵》的整理本。"],
  ["Meaning first, consonant second", "先定语义，再验辅音", "Consonant groups support comparisons among cross-language candidates. They cannot automatically upgrade a candidate or establish historical cognacy.", "辅音组用于跨语言候选比较，不能自动提升候选等级，也不足以证明历史同源。"],
];
const cards = (rows, t) => '<div class="cards">' + rows.map(([en, zh, text, translated]) =>
  '<section class="card"><h3>' + t(en, zh) + "</h3><p>" + t(text, translated) + "</p></section>").join("") + "</div>";
export const evidenceEdition = article(t => `
<header class="hero"><p class="eyebrow">${t("Site-wide research convention", "全站研究规范 · 简体中文阅读版")}</p>
<h1>${t("Evidence &amp; References", "证据与引文")}</h1>
<p>${t("Version 1.3 · 2026-09-08", "版本 1.3 · 2026-09-08")}</p><p>${t("Readers must be able to identify what an external source establishes and what Unilanguage proposes.",
"读者必须能够判断哪些内容由外部来源确立，哪些由 Unilanguage 提出。")}</p></header>
<section class="section"><h2>${t("Required evidence separation", "必须区分的证据类别")}</h2>${cards(entries, t)}</section>
<section class="section"><h2>${t("Reusable page template", "可复用页面模板")}</h2><div class="card">
<h3>${t("Evidence and References", "证据与引文")}</h3>
<p><strong>${t("Established evidence", "已确立证据")}</strong> · ${t("Factual claim with numbered inline citation [1].", "带正文编号引文 [1] 的事实性主张。")}</p>
<p><strong>${t("Cultural sources (optional)", "文化资料（可选）")}</strong> · ${t("Name the verified source, the claim it supports and whether it documents association, usage, semantic change or lexicalization.", "写明已核验的来源、所支持的主张，以及记录的是关联、用法、语义变化还是词汇化。")}</p>
<p><strong>${t("Unilanguage analysis and proposed mapping", "Unilanguage 分析与拟议映射")}</strong> · ${t("Record the proposed mapping, mapping level, hypothesis status, limitations and alternatives.", "记录拟议映射、映射层级、假说状态、限制与替代解释。")}</p>
<p><strong>${t("References", "参考文献")}</strong> · ${t("[1] Author or institution. Title. Edition or publication, year. Stable URL and access date where relevant.", "[1] 作者或机构。标题。版本或出版物，年份。适用时注明稳定网址与访问日期。")}</p>
</div><p class="boundary">${t("Use this structure for future Protocol/ULP, Language Book, hypothesis and experiment pages. Existing pages will adopt it gradually. The convention preserves their substantive claims.", "今后的协议／ULP、语言书、假说与实验页面采用此结构。已有页面逐步补齐，其实质性主张保持原样。")}</p></section>
<section class="section"><h2>${t("Source quality and claim placement", "来源质量与主张位置")}</h2>${cards(quality,t)}</section>
<section class="section"><h2>${t("Chinese Evidence Source Policy v1.0", "中文证据来源政策 v1.0")}</h2>${cards(policy,t)}
<nav class="chapter-nav" aria-label="${t("Related research", "相关研究")}"><a href="docs/standards/chinese-evidence-source-policy-v1.0.md">${t("Chinese Evidence Policy v1.0", "中文证据政策 v1.0")}</a>
<a href="docs/research/mainland-source-recalibration-v1.0.md">${t("Source recalibration report", "来源重新校准报告")}</a><a href="hypothesis-lab.html">${t("Hypothesis Lab", "假说实验室")}</a></nav></section>`, true);

const templateGroups = [
  ["Gate 1 · Preregistration freeze", "关卡 1 · 预注册冻结", [
    ["01-preregistration.template.md", "Preregistration", "预注册"],
    ["02-operational-specification.template.md", "Operational specification", "操作规范"],
    ["03-randomization-seed-record.template.json", "Randomization and seed record", "随机化和种子记录"],
    ["04-dataset-manifest.template.json", "Dataset manifest", "数据集清单"],
  ]],
  ["Gates 2–3 · Annotation and blind review", "关卡 2–3 · 标注与盲态审核", [
    ["05-blind-annotation-protocol.template.md", "Blind annotation protocol", "盲标协议"],
    ["06-blind-annotation-package-a.template.csv", "Blind annotation package A (CSV)", "盲标包 A（CSV）"],
    ["07-blind-annotation-package-b.template.csv", "Blind annotation package B (CSV)", "盲标包 B（CSV）"],
    ["08-freeze-checksum-manifest.template.json", "Freeze and checksum manifest", "冻结和校验清单"],
    ["09-blinded-agreement-review.template.md", "Blinded agreement review", "盲态一致性审核"],
  ]],
  ["Gates 4–5 · Unblinding, analysis and classification", "关卡 4–5 · 揭盲、分析与分类", [
    ["10-authorized-unblinding-log.template.md", "Authorized unblinding log", "授权揭盲日志"],
    ["11-analysis-output.template.json", "Analysis output (JSON)", "分析输出（JSON）"],
    ["12-analysis-report.template.md", "Analysis report", "分析报告"],
    ["13-final-classification.template.md", "Final classification", "最终分类"],
    ["14-public-private-boundary.template.md", "Publication boundary", "发布边界"],
    ["README.md", "Complete instructions (README)", "完整说明（README）"],
  ]],
];
export const templateEdition = article(t => `
<header class="hero"><p class="eyebrow">${t("Reusable experiment infrastructure", "可复用实验基础设施 · 简体中文阅读版")}</p>
<h1>${t("Pipeline v1.0 Templates", "盲评标准流程 v1.0 模板包")}</h1>
<p>${t("Public blank templates · No experiment initialized · No gate authorized · 2026-08-27", "公开空白模板 · 未初始化实验 · 未授权关卡 · 2026-08-27")}</p>
<p>${t("Copy the blank files into a newly registered experiment workspace, fill every placeholder and freeze the materials at the appropriate gate.",
"将空白文件复制到新登记实验的工作区，填写全部占位符，并在相应关卡冻结生成的材料。")}</p></header>
<section class="section"><h2>${t("Gate control", "关卡控制")}</h2>
<p class="boundary">${t("Copying or completing a template leaves authorization pending. An automated runner must halt with AWAITING_AUTHORIZATION until the exact prerequisite manifest passes checks and the named authority approves it.",
"复制或填写模板后仍待授权。自动程序须以 AWAITING_AUTHORIZATION 停止，直至确切的前置清单通过检查并由指定授权者批准。")}</p>
<h3><a href="experiment-metadata.template.json">${t("Experiment metadata (JSON)", "实验元数据（JSON）")}</a></h3>
<p>${t("Permanent number, pipeline version, authority roles and artifact versions.", "永久编号、流程版本、授权角色及材料版本。")}</p>
<h3><a href="gate-status.template.json">${t("Gate status (JSON)", "关卡状态（JSON）")}</a></h3>
<p>${t("Explicit machine and authorization states for all five gates.", "明确记录五道关卡的程序状态和授权状态。")}</p></section>
${templateGroups.map(([en, zh, rows]) => '<section class="section"><h2>' + t(en, zh) + '</h2><ul>' +
  rows.map(([href, label, translated]) => '<li><a href="' + href + '">' + t(label, translated) + '</a></li>').join("") + '</ul></section>').join("")}
<section class="section"><h2>${t("Publication boundary", "发布边界")}</h2>
<p class="boundary">${t("Real private or restricted analysis keys and A/B group-identity mappings must remain outside public deployments. The private research package stays outside the public repository. These downloads are blank structural templates with no experiment identity keys.",
"实际私有或受限分析密钥及 A／B 组身份映射不得进入公开部署。私有研究包置于公开仓库之外。此处下载项是空白结构模板，不含任何实验身份密钥。")}</p>
<nav class="chapter-nav" aria-label="${t("Related methods and reference experiment", "相关方法与参考实验")}"><a href="../../../methods/blind-evaluation-pipeline-v1.0.html">${t("Formal Pipeline v1.0 method", "正式流程方法 v1.0")}</a>
<a href="../../../evaluation-framework.html">${t("Parent evaluation framework", "上位评测框架")}</a><a href="../../001a-m-human.html">${t("First reference: Experiment 001A", "首个参考实例：实验 001A")}</a></nav></section>`);
