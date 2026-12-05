const coreMethods = [
  ["Predefinition", "预先定义", "Freeze the question, scope, categories and decision rules before inspecting outcomes.", "查看结果前冻结问题、范围、类别和裁决规则。"],
  ["Sampling and controls", "抽样与对照", "Use random or frequency-based sampling, predefined controls and comparable frequency bands.", "采用随机或频率抽样、预定义对照以及可比的频率区间。"],
  ["Blind annotation", "盲标", "When practical, keep annotators unaware of the target group and record disagreement.", "在可行时让标注者不知道目标组，并记录分歧。"],
  ["Counterexamples", "反例", "Keep non-supportive cases. Categories must remain fixed after inspection so they cannot be used to rescue the claim.", "保留不支持的案例。查看结果后保持类别不变，避免事后挽救主张。"],
  ["Evidence-family deduplication", "证据家族去重", "Account for related forms so a single lexical family is not counted as several independent observations.", "区分相关词形，避免把一个词汇家族算作多项独立观察。"],
  ["Effect size and 95% CI", "效应量和 95% 置信区间", "Report effect magnitude and uncertainty alongside any binary significance label.", "报告效应量和不确定性，同时说明所用的二元显著性判断。"],
  ["Transparent decisions", "透明裁决", "Apply the published decision rules and report which conditions were met.", "执行已公开的裁决规则，并报告哪些条件达到或未达到。"],
  ["Negative results", "公开负结果", "Publish hypotheses the experiments failed to support, with limitations and possible revisions.", "公开实验未能支持的假说，并说明局限与可能的修正。"],
];
const render = t => `
<header class="hero"><p class="eyebrow">${t("Reusable research method", "可复用研究方法 · 简体中文阅读版")}</p>
<h1>${t("Unilanguage Hypothesis Evaluation Framework", "Unilanguage 假说评测框架")}</h1>
<p>${t("Framework overview · First formally implemented in UNI-EXP-001A-R2", "框架概览 · 首次正式实施于 UNI-EXP-001A-R2")}</p>
<p>${t("The framework turns proposed sound–meaning, cross-language and cognitive mappings into preregistered, testable and revisable research claims.",
"该框架把语音—语义、跨语言及认知映射提案转化为预注册、可检验、可修正的研究主张。")}</p></header>
<section class="section"><h2>${t("Core method", "核心方法")}</h2><div class="cards">${coreMethods.map(([en, zh, text, translation]) =>
  "<section class='card'><h3>" + t(en, zh) + "</h3><p>" + t(text, translation) + "</p></section>").join("")}</div></section>
<section class="section"><h2>${t("Blind Evaluation Pipeline v1.0", "盲评标准流程 v1.0")}</h2>
<p class="boundary">${t("All five gates are mandatory. One program can start the workflow. It must stop at each gate until the required artifacts are frozen, the checks pass and the named authority approves continuation. Jobs, scripts and agents cannot cross gates automatically.",
"五道关卡均为强制要求。可以由一个程序启动流程，每道关卡都必须停止，直至所需材料冻结、检查通过且指定授权者批准继续。任务、脚本和智能体均不得自动跨越关卡。")}</p>
<p class="formula">${t("Preregistration Freeze → Annotation Freeze → Blinded Quality Review → Authorized Unblinding → Final Classification", "预注册冻结 → 标注冻结 → 盲态质量审核 → 授权揭盲 → 最终分类")}</p>
<h3>${t("Formal pipeline specification", "正式流程规范")}</h3>
<p>${t("The bilingual specification covers gate rules, artifact requirements, public and private boundaries and version policy.", "双语规范包含关卡规则、材料要求、公开与私有边界及版本政策。")}</p>
<p><a href="methods/blind-evaluation-pipeline-v1.0.html">${t("Open Pipeline v1.0 →", "打开盲评流程 v1.0 →")}</a></p>
<h3>${t("Repository-ready templates", "可用于仓库的模板")}</h3>
<p>${t("Copy the metadata, preregistration, OPS, manifest, blind annotation, review, unblinding, analysis and classification templates for a future registered experiment.",
"可将元数据、预注册、OPS、清单、盲标、审核、揭盲、分析及分类模板复制到未来的注册实验。")}</p>
<p><a href="experiments/templates/blind-evaluation-pipeline-v1.0/index.html">${t("Open the template package →", "打开模板包 →")}</a></p></section>
<section class="section"><h2>${t("Reference case and versioning", "参考案例与版本")}</h2>
<p class="boundary">${t("Experiment 001A is the first reference implementation. Its complete 31-section preregistration is a historical record frozen before outcome inspection and cannot be replaced by a summary. The reusable pipeline abstracts 001A’s effective controls while preserving its original record and method.",
"实验 001A 是首个参考实例。其完整 31 节预注册是在查看结果前冻结的历史记录，不能以摘要替代。通用流程提取 001A 的有效控制机制，并保留其原有记录和方法。")}</p>
<h3>UNI-EXP-001A-R2 · v1.0</h3><p>${t("Author: Jinkai Liu · Date: 2026-08-19 · Status: Frozen / Preregistered", "作者：Jinkai Liu · 日期：2026-08-19 · 状态：已冻结／已预注册")}</p>
<p>${t("Add new versions and preserve existing ones. Pipeline v1.1, v2.0 and later can refine the reusable method. This release and all frozen experiment records must remain intact.",
"新增版本，保留既有版本。流程 v1.1、v2.0 或其后版本可改进通用方法，本版本和各实验冻结记录均须完整保留。")}</p>
<nav class="chapter-nav" aria-label="${t("Reference pages", "参考页面")}"><a href="experiments/001a-m-human.html">${t("Open Experiment 001A", "打开实验 001A")}</a>
<a href="experiments/001a/preregistration.html">${t("View the full 31-section preregistration", "查看完整 31 节预注册记录")}</a>
<a href="evidence-and-references.html">${t("Evidence and references", "证据与引文规范")}</a></nav></section>
<section class="section"><h2>${t("Evidence chain", "证据链")}</h2>
<p class="formula">${t("Source → Observation → Mapping → Hypothesis → Experiment → Evaluation → Protocol", "来源 → 观察 → 映射 → 假说 → 实验 → 评测 → 协议")}</p>
<p>${t("Established external evidence remains separate from Unilanguage analysis and proposed mappings. The public citation convention specifies required labels, inline citations and the reference-list structure.", "已确立的外部证据与 Unilanguage 分析及拟议映射分别记录。公开引文规范规定所需标签、正文引文及参考文献表结构。")}</p>
<p><a href="evidence-and-references.html">${t("Read Evidence and References →", "阅读证据与引文规范 →")}</a></p></section>`;
export const evaluationEdition = ["en", "zh-Hans"].map((lang, i) =>
  '<article lang="' + lang + '" data-reader-copy>' + render((en, zh) => i ? zh : en) + "</article>").join("\n");
