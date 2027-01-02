import {markProtocolScriptLeaves} from "./reader-protocol-editions.mjs";
// The five frozen gates and their release conditions, in parallel reading editions.
const gates = [
  ["Preregistration freeze", "预注册冻结", "Freeze the claim before outcomes exist.", "在结果产生前冻结主张。",
    "Stable experiment ID and metadata, preregistration, operational specification (OPS), data sources and sampling plan, rules for exclusions, controls, effect size and classification, the randomization method and seed-record policy.",
    "稳定实验编号和元数据、预注册、操作规范（OPS）、数据来源与抽样计划、排除、对照、效应量和分类规则、随机化方法及种子记录政策。",
    "The documents are complete, versioned, timestamped and hashed. The preregistration authority approves the exact manifest. After approval, amendments are append-only and must preserve the frozen record.",
    "文件完整、带版本和时间戳并已计算哈希。预注册授权者批准确切清单。批准后只能追加修订，须保留冻结记录。"],
  ["Annotation freeze", "标注冻结", "Freeze A/B judgments while identities remain hidden.", "在身份仍隐藏时冻结 A／B 判断。",
    "Blinded packages A and B, the codebook and protocol, annotator provenance permitted by preregistration, completed annotations, and the annotation freeze and checksum manifest.",
    "A／B 盲标包、码本和协议、预注册允许的标注者来源、已完成标注，以及标注冻结和校验清单。",
    "No analysis key or group identity is in the annotator packages. Completeness and schema checks pass. Permitted streams are labeled and frozen separately.",
    "标注包不含分析密钥或组身份。完整性和结构检查通过。获准的标注流分别标明并冻结。"],
  ["Blinded quality review", "盲态质量审核", "Review reliability while group identities are sealed.", "在组身份仍密封时复核可靠性。",
    "Blinded agreement report, review of missingness, disagreement and protocol deviations, reviewer attestation that identities were unavailable, and a resolution policy fixed without outcome knowledge.",
    "盲态一致性报告、缺失、分歧和协议偏离复核、评审者未接触组身份的声明，以及在不知道结果时固定的处理规则。",
    "Evaluate preregistered thresholds. The blinded reviewer authorizes continuation, a documented return to Gate 2, or termination. Group identities remain sealed.",
    "评估预注册阈值。盲态评审者批准继续、有记录地退回第二道关卡，或终止。组身份继续密封。"],
  ["Authorized unblinding", "授权揭盲", "Reveal only the approved mapping.", "仅揭示获准的映射。",
    "Gate 1–3 approvals and immutable hashes, an explicit unblinding decision, named authority, timestamp, purpose and scope, and separately restricted identity mapping and analysis key.",
    "前三道关卡的批准记录和不可变哈希、明确揭盲决定、指定授权者、时间戳、目的与范围，以及单独保存的受限身份映射和分析密钥。",
    "The authorized log binds the revealed mapping to the already frozen inputs. The analysis key and group mapping remain in the Private Research Package and are never publicly deployed.",
    "授权日志把揭示的映射绑定到已冻结的输入。分析密钥和组身份映射保留在私有研究包内，绝不公开部署。"],
  ["Final classification", "最终分类", "Apply the frozen decision rule.", "执行冻结的裁决规则。",
    "Reproducible outputs, effect sizes and uncertainty, deviations and limitations, an analysis report and a classification worksheet linked to the preregistered rule.",
    "可复现输出、效应量与不确定性、偏离和局限、分析报告，以及关联预注册规则的分类表。",
    "The authorized classifier records one outcome—Supported, Not Supported or Inconclusive—and publishes the Public Research Record. Exploratory analysis cannot replace preregistered analysis to upgrade a result.",
    "授权裁决者只记录一个结果，即支持、不支持或结论不确定，并发布公开研究记录。不得以探索性分析替换预注册分析来提升结果等级。"],
];
const artifactCards = [
  ["Stable identity", "稳定编号", "<code>UNI-EXP-NNN[-variant]</code>", "<code>UNI-EXP-NNN[-variant]</code>",
    "Reserve each number once. Never reuse, renumber or fill a withdrawn experiment’s number. Record rounds and variants in metadata. Each artifact has an immutable version.",
    "编号只保留一次。不得复用、改号或填补已撤回实验的编号。轮次和变体写入元数据，每份材料都有不可变版本。"],
  ["Explicit gate status", "明确的关卡状态", "<code>DRAFT / FROZEN / APPROVED / BLOCKED</code>", "<code>DRAFT / FROZEN / APPROVED / BLOCKED</code>",
    "Record the actor, authority, UTC time, prerequisite manifest hash and decision at each transition. File presence alone cannot open the next gate.",
    "每次转换记录执行者、授权依据、UTC 时间、前置清单哈希和决定。仅有文件存在不能打开下一道关卡。"],
  ["Public Research Record", "公开研究记录", "Auditable evidence suitable for release", "可审计且可公开的证据",
    "After release review, this may contain preregistration, public-safe manifests and checksums, blinded protocols, public reconstructions, aggregate results, analysis code, reports, deviations and final classification.",
    "通过发布审查后，可纳入预注册、可公开的清单和校验和、盲标协议、公开重建记录、汇总结果、分析代码、报告、偏离及最终分类。"],
  ["Private Research Package", "私有研究包", "Restricted operational material", "受限操作材料",
    "Contains restricted raw data and item-level annotations, analysis keys, A/B group identity mappings, credentials and material posing re-identification risk. It stays outside the public repository and deployment.",
    "包含受限原始数据和逐项标注、分析密钥、A／B 组身份映射、凭据及存在重新识别风险的材料。始终置于公开仓库及部署之外。"],
];
const reviewRows = [
  ["Authority", "授权", "Defined and approved before Gate 1 closes.", "在第一道关卡关闭前定义并批准。", "Requires a separately dated exploratory authorization.", "需要单独注明日期的探索性授权。"],
  ["Role in classification", "在分类中的作用", "As specified by the frozen decision rule.", "按冻结裁决规则执行。", "Exploratory unless explicitly authorized by preregistration.", "除非预注册明确授权，否则属于探索性分析。"],
  ["Reporting", "报告", "Primary or confirmatory when preregistered as such.", "按预注册标记为主要或验证性分析。", "Always mark exploratory and report divergence from the human plan.", "始终标为探索性分析，报告与人类标注计划的偏离。"],
  ["Traceability", "可追溯性", "Annotator protocol, dates, blind condition and freeze hash.", "标注者协议、日期、盲态条件及冻结哈希。", "Model and version, prompt or protocol, dates, blind condition and freeze hash.", "模型及版本、提示词或协议、日期、盲态条件及冻结哈希。"],
];
const render = t => `
<header class="hero"><p class="eyebrow">${t("Reusable gated research method", "可复用的分阶段研究方法 · 简体中文阅读版")}</p>
<h1>${t("Blind Evaluation Pipeline v1.0", "盲评标准流程 v1.0")}</h1>
<p>${t("Method release 1.0 · 2026-08-27 · Frozen / Released", "方法版本 1.0 · 2026-08-27 · 已冻结／已发布")}</p>
<p>${t("Turn a registered Unilanguage observation into a reproducible experiment while preventing later outcome knowledge from entering frozen rules, annotations or quality review.", "把登记的 Unilanguage 观察转化为可复现实验，并防止后续结果信息进入已冻结的规则、标注或质量审核。")}</p></header>
<section class="section"><h2>${t("Pipeline contract", "流程契约")}</h2>
<p class="boundary">${t("A single program may launch the workflow, and must halt at every gate. Continue only once the prerequisites exist, hashes and status checks pass, and the named authority records approval. Technical success alone does not grant authorization. Automatic crossing, inferred approval and retrospective approval are invalid.",
"可以用一个程序启动流程，程序必须在每道关卡停下。只有前置材料存在、哈希和状态检查通过，且指定授权者记录批准后才能继续。技术检查通过仍须获得授权。自动跨越、推定批准和事后补批均无效。")}</p>
<p class="formula">${t("Registered", "已登记")} → G1 🔒 → G2 🔒 → G3 🔒 → G4 🔓 → G5</p>
<h3>${t("Machine responsibility: Validate, hash, stop and report", "程序职责：验证、计算哈希、停止并报告")}</h3>
<p>${t("The runner can create permitted artifacts, validate schemas, calculate checksums and report readiness. At each boundary it writes AWAITING_AUTHORIZATION and exits or pauses.",
"程序可生成获准材料、验证结构、计算校验和并报告就绪情况。在每个边界写入 AWAITING_AUTHORIZATION，然后退出或暂停。")}</p>
<h3>${t("Human authority: Approve a specific frozen state", "人工授权：批准明确的冻结状态")}</h3>
<p>${t("The authorized person approves an identified set of artifacts and its checksum manifest. Edits require a return to the earlier gate for the changed prerequisite.",
"授权者只批准明确的一组材料及其校验清单。若编辑改变了前置条件，须退回相应的较早关卡。")}</p></section>
<section class="section"><h2>${t("Five mandatory gates", "五道不可绕过的关卡")}</h2>
${gates.map(([en, zh, goal, goalZh, inputs, inputsZh, exit, exitZh], i) =>
  "<section><h3>" + t("Gate ", "关卡 ") + (i + 1) + " · " + t(en, zh) + "</h3><p>" + t(goal, goalZh) +
  "</p><p><strong>" + t("Required artifacts", "必需材料") + "</strong> · " + t(inputs, inputsZh) +
  "</p><p><strong>" + t("Exit condition", "放行条件") + "</strong> · " + t(exit, exitZh) + "</p></section>").join("")}</section>
<section class="section"><h2>${t("Artifact and status model", "材料与状态模型")}</h2>
<p>${t("Each experiment has a stable identifier, an append-only version history and two publication zones. Gate status is recorded explicitly.", "每个实验都有稳定编号、只追加的版本历史和两个发布区域。关卡状态须明确记录。")}</p>
${artifactCards.map(([en, zh, h, hz, text, tz]) => "<section><h3>" + t(en, zh) + "</h3><p>" + t(h, hz) + "</p><p>" + t(text, tz) + "</p></section>").join("")}
<p><a href="../experiments/templates/blind-evaluation-pipeline-v1.0/index.html">${t("Downloadable template index →", "可下载的模板索引 →")}</a></p></section>
<section class="section"><h2>${t("Human and exploratory AI annotation streams", "人类标注与探索性 AI 标注流")}</h2>
<p class="boundary">${t("The preregistered human stream and the later exploratory AI stream are separate analyses. Label the exploratory stream with its protocol, model and provenance, timing, permissions and limitations. It cannot be presented as the preregistered human stream, silently pooled with it, or used to satisfy a human-only decision rule.",
"预注册的人类标注与随后开展的探索性 AI 标注属于不同分析。探索性标注须说明协议、模型和来源、时间、权限与局限。不得冒称预注册人类标注，不得无说明地合并，也不能满足仅限人类标注的裁决规则。")}</p>
<table><thead><tr><th>${t("Field", "字段")}</th><th>${t("Preregistered human stream", "预注册人类标注")}</th><th>${t("Exploratory AI stream", "探索性 AI 标注")}</th></tr></thead><tbody>
${reviewRows.map(([en, zh, human, humanZh, ai, aiZh]) =>
  '<tr><th scope="row">' + t(en, zh) + "</th><td>" + t(human, humanZh) + "</td><td>" + t(ai, aiZh) + "</td></tr>").join("")}
</tbody></table></section>
<section class="section"><h2>${t("First reference implementation", "首个参考实例")}</h2>
<h3>UNI-EXP-001A-R2 · M → HUMAN</h3>
<p>${t("Pipeline v1.0 abstracts the preregistration freeze, blinded A/B work, agreement review, authorized unblinding, public and private separation, and explicit classification from Experiment 001A. Its frozen record is neither modified, overwritten nor reinterpreted.",
"流程 v1.0 从实验 001A 提取预注册冻结、A／B 盲态工作、一致性审核、授权揭盲、公开与私有分界及明确分类的机制。001A 的冻结记录保持原样，不覆盖、不作重新解释。")}</p>
<nav class="chapter-nav" aria-label="${t("Reference pages", "参考页面")}"><a href="../experiments/001a-m-human.html">${t("Experiment 001A", "实验 001A")}</a>
<a href="../experiments/001a/preregistration.html">${t("Frozen preregistration v1.0", "冻结预注册 v1.0")}</a>
<a href="../evaluation-framework.html">${t("Evaluation framework", "评测框架")}</a></nav></section>
<section class="section"><h2>${t("Future use and versioning", "未来使用与版本管理")}</h2>
<blockquote>${t("Register this Language Book observation as UNI-EXP-002 and execute Blind Evaluation Pipeline v1.0.", "将这条语言书观察注册为 UNI-EXP-002，并按盲评标准流程 v1.0 执行。")}</blockquote>
<p>${t("This request authorizes initialization of the approved templates and the start of Gate 1 only. At later gates the runner must stop for artifact checks and recorded authorization.",
"该命令仅授权用获准模板初始化并开始第一道关卡。后续关卡仍须停止，检查材料并记录授权。")}</p>
<h3>${t("Pipeline v1.1 · Compatible refinement", "流程 v1.1 · 兼容性改进")}</h3>
<p>${t("Use for backward-compatible clarifications, optional fields or stronger validation. Publish a new method page, changelog entry and template directory. Existing experiments retain their registered versions.",
"用于向后兼容的澄清、可选字段或更严格的验证。发布新的方法页、变更历史条目和模板目录。既有实验沿用其注册版本。")}</p>
<h3>${t("Pipeline v2.0 · New contract", "流程 v2.0 · 新契约")}</h3>
<p>${t("Use when gate semantics, mandatory artifacts, authority roles or classification logic change incompatibly. A frozen experiment cannot be migrated silently. Start a new experiment or explicitly preregister an amendment.",
"用于关卡含义、必需材料、授权角色或分类逻辑发生不兼容变化时。冻结实验不得静默迁移，须新建实验或明确预注册修订。")}</p>
<p class="boundary">${t("Minimum change history: version, release date, author or approver, changed clauses and templates, compatibility assessment, migration guidance and cryptographic hashes. Old pages, packages and experiment records stay addressable and unchanged.",
"变更历史至少记录版本、发布日期、作者或批准者、变更条款和模板、兼容性评估、迁移指引及加密哈希。旧页面、包和实验记录应可按原地址访问并保持原样。")}</p>
<p><a href="blind-evaluation-pipeline-change-history.md">${t("Read change history →", "阅读变更历史 →")}</a></p>
<p><a href="blind-evaluation-pipeline-v1.0-release.json">${t("Release manifest →", "发布清单 →")}</a></p></section>`;
export const blindPipelineEdition = ["en", "zh-Hans"].map((lang, i) => {
  const body = render((en, zh) => i ? zh : en);
  return '<article lang="' + lang + '" data-reader-copy>' + (i ? body : markProtocolScriptLeaves(body)) + "</article>";
}).join("\n");
