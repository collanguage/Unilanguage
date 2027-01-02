import {markProtocolScriptLeaves} from "./reader-protocol-editions.mjs";
// Parallel reading editions of experiments/002/implementation-status.html.
const editions = [
  {
    lang: "en", label: "Implementation record · English reader edition",
    title: "Implementation Freeze v1.0",
    introduction: "The family assignment and fixed-seed sampling manifests are frozen. Design and implementation are frozen. Annotation and analysis have not started.",
    controls: "Verified implementation artifacts", checksummed: "Checksummed",
    sections: [
      ["Official SUBTLEX-US source",
        'The complete 74,286-word text release was downloaded from <a href="https://www.ugent.be/pp/experimentele-psychologie/en/research/documents/subtlexus">Ghent University</a> on August 28, 2026. The download archive and the actual input table were checksummed separately. Neither was renamed or resaved before calculating the source hash.',
        ["Archive: <code>subtlexus2.zip</code>", "Archive SHA-256: <code>67e595da…ad83856</code>", "Table SHA-256: <code>c5f86f06…29c86e4</code>", "Raw rows: 74,286"]],
      ["Deterministic lemmatization",
        "The conservative WordNet 3.0 Morphy rules merge only forms with one supported lemma. Ambiguous forms stay in a separate review queue, outside the eligible pool.",
        ["WordNet archive SHA-256: <code>cbda5ea6…e2646ab59</code>", "Processed lemma candidates: 53,586", "Eligible resolved lemmas: 38,668", "Ambiguous review queue: 4,895"]],
      ["Exact power verification",
        "Unconditional binomial enumeration evaluates each possible table with the two-sided Fisher exact conditional p-value. The reference case meets the 0.80 power target. This does not guarantee power for smaller effects or other baseline rates.",
        ["W group n = 120; control group n = 240", "Reference rates: W 0.15; control 0.05", "Direction-consistent power: <strong>0.858948</strong>", "Status: <strong>Verified</strong>"]],
      ["Randomization and population audit",
        "The population audit and family-review reserve used no target semantic labels. They do not constitute the final sample or an experiment result.",
        ["Master seed: 20260827002", "Eligible W lemmas before family deduplication: 969", "Eligible pooled control lemmas: 28,695", "Family-review reserve queue: 1,080 items"]],
    ],
    manifest: "Implementation freeze complete",
    phases: [
      ["Family assignment · Frozen", "1,080 lemmas assigned to 971 structural families without access to semantic labels."],
      ["Sampling manifest · Frozen", "120 W and 240 controls, with 360 distinct family IDs under seed 20260827002."],
      ["Blind batches · Not generated", "Annotator A/B work is outside this completed implementation phase."],
      ["Primary analysis · Not run", "No locked semantic dataset or result exists."],
    ],
    boundary: "No target semantics or results have been inspected. Implementation status provides no evidence for or against the W hypothesis.",
    update: "Implementation record last updated August 28, 2026.",
  },
  {
    lang: "zh-Hans", label: "实施记录 · 简体中文译文",
    title: "实施冻结 v1.0",
    introduction: "词族分配和固定种子抽样清单已冻结。设计和实施已冻结，标注和分析尚未开始。",
    controls: "已核验的实施产物", checksummed: "已校验",
    sections: [
      ["官方 SUBTLEX-US 来源",
        '2026 年 8 月 28 日从<a href="https://www.ugent.be/pp/experimentele-psychologie/en/research/documents/subtlexus">根特大学</a>下载包含 74,286 个词的完整文本版。下载压缩包和实际输入表分别计算校验和。计算来源哈希前，原文件未重命名或重新保存。',
        ["压缩包：<code>subtlexus2.zip</code>", "压缩包 SHA-256：<code>67e595da…ad83856</code>", "表格 SHA-256：<code>c5f86f06…29c86e4</code>", "原始行数：74,286"]],
      ["确定性词元化",
        "WordNet 3.0 的保守 Morphy 规则只合并有唯一受支持词元的词形。多解词形保留在独立审查队列中，审查前不进入合格词池。",
        ["WordNet 压缩包 SHA-256：<code>cbda5ea6…e2646ab59</code>", "已处理候选词元：53,586", "已解析的合格词元：38,668", "多解审查队列：4,895"]],
      ["精确检验功效核验",
        "以无条件二项分布枚举每个可能的列联表，并计算双侧 Fisher 精确检验的条件 p 值。参考情景达到 0.80 的功效目标，对更小效应或其他基线比例的功效仍无保证。",
        ["W 组样本量 120；对照组样本量 240", "参考比例：W 组 0.15；对照组 0.05", "方向一致的功效：<strong>0.858948</strong>", "状态：<strong>已核验</strong>"]],
      ["随机化与总体审计",
        "总体审计和词族审查候补队列都未使用目标语义标签。它们不构成最终样本或实验结果。",
        ["主随机种子：20260827002", "词族去重前合格 W 组词元：969", "合并后的合格对照词元：28,695", "词族审查候补队列：1,080 项"]],
    ],
    manifest: "实施冻结已完成",
    phases: [
      ["词族分配 · 已冻结", "在不使用语义标签的情况下，将 1,080 个词元分配至 971 个结构词族。"],
      ["抽样清单 · 已冻结", "以 20260827002 为种子，抽取 120 个 W 组词元和 240 个对照词元，对应 360 个不同的词族编号。"],
      ["盲标批次 · 尚未生成", "标注员 A／B 的工作不属于本次已完成的实施阶段。"],
      ["主要分析 · 尚未运行", "尚无锁定的语义数据集或结果。"],
    ],
    boundary: "尚未查看目标语义或实验结果。实施状态不构成支持或反对 W 假说的证据。",
    update: "实施记录最后更新于 2026 年 8 月 28 日。",
  },
];

export const implementationRecord = editions.map(edition => {
  const body = '<header class="hero compact">' +
  '<p class="eyebrow">UNI-EXP-002 · ' + edition.label + "</p><h1>" + edition.title + "</h1><p>" +
  edition.introduction + '</p></header><h2>' + edition.controls + '</h2><p>' + edition.checksummed + "</p>" +
  edition.sections.map(([title, text, items]) =>
    "<section><h3>" + title + "</h3><p>" + text + "</p><ul>" +
    items.map(item => "<li>" + item + "</li>").join("") + "</ul></section>").join("") +
  "<h2>" + edition.manifest + "</h2><dl>" +
  edition.phases.map(([title, description]) => "<dt>" + title + "</dt><dd>" + description + "</dd>").join("") +
  '</dl><p class="boundary">' + edition.boundary + "</p><p>" + edition.update + "</p>";
  return '<article lang="' + edition.lang + '" data-reader-copy class="section">' + (edition.lang === "en" ? markProtocolScriptLeaves(body) : body) + "</article>";
}).join("\n");
