import {markProtocolScriptLeaves} from "./reader-protocol-editions.mjs";
// Editorial reading editions of the frozen result and public release pages.
const articles = (english, chinese) =>
  [english, chinese].map((content, i) =>
    '<article lang="' + (i ? "zh-Hans" : "en") + '" class="section" data-reader-copy>' + (i ? content : markProtocolScriptLeaves(content)) + "</article>"
  ).join("\n");

export const resultRecord = articles(`
<p class="eyebrow">UNI-EXP-002 · Result Freeze v1.0 · English reader edition</p>
<h1>Primary outcome: inconclusive</h1>
<p>W families showed 7 of 120 Direct Targets (5.83%). Pooled controls showed 9 of 240 (3.75%).</p>
<h2>Preregistered primary result</h2>
<p>The endpoint was Direct Target at the family level. The risk ratio was 1.556 (95% CI 0.594–4.075). The risk difference was +2.08 percentage points (95% CI −4.12 to +9.57 percentage points). The two-sided Fisher exact p-value was 0.4185.</p>
<p>The interval includes RR = 1 and permits RR ≥ 2.0. Under the frozen rule, the outcome is inconclusive. It meets neither the Supported nor the Not Supported decision criterion.</p>
<h2>Robustness and sensitivity</h2>
<p>Secondary analyses leave the primary classification unchanged.</p>
<h3>Frequency strata</h3>
<ul><li>High: 3/40 vs 7/80, RR = 0.857, p = 1.000.</li><li>Middle: 4/40 vs 2/80, RR = 4.000, p = 0.0945.</li><li>Lower: 0/40 vs 0/80, RR undefined, p = 1.000.</li></ul>
<h3>Borderline-inclusive sensitivity analysis</h3>
<p>Using codes 1 or 2: W 9/120 vs controls 12/240, RR = 1.500 (95% CI 0.650–3.461), Fisher p = 0.3478.</p>
<h3>Unavailable analyses</h3>
<p>After unblinding, the study did not introduce repeated random control resampling, a distinct lemma-level estimate or a V-control analysis. The frozen implementation lacks the required algorithm or annotated data.</p>
<h3>No Rescue Rule</h3>
<p>The result was kept at its original classification. The study did not expand target semantics, select favorable strata, replace controls, change families, delete counterexamples or switch statistics to upgrade the outcome.</p>
<h2>Exploratory AI annotation</h2>
<p>Exact agreement was 357/360 (99.17%). Unweighted Cohen’s kappa across the four frozen codes was 0.98048. AI-C resolved the three disagreements. AI-A, AI-B and the final labels all yielded an inconclusive outcome.</p>
<p>The study used exploratory machine-based blind annotation. Independent human double-blind validation remains outstanding.</p>
<h2>Limitations</h2>
<p>The point estimate favors W, with wide uncertainty and insufficient statistical evidence under the preregistration. The study does not establish that W means water or a claim about letter origins. Independent human annotation remains a future step.</p>
<p>The audit trail retains an early AI-B dispatch deviation. The interrupted run produced no output. The usable AI-B run began fresh after AI-A froze. The audit found no evidence of condition exposure or cross-run contamination.</p>
<p>Negative and inconclusive results remain public.</p>`, `
<p class="eyebrow">UNI-EXP-002 · 结果冻结 v1.0 · 简体中文译文</p>
<h1>主结论：不确定</h1>
<p>W 组 120 个词族中有 7 个直接命中目标（5.83%）。合并对照组 240 个词族中有 9 个直接命中目标（3.75%）。</p>
<h2>预注册主结果</h2>
<p>主要终点为词族层面的直接命中目标。风险比为 1.556（95% 置信区间 0.594–4.075）。风险差为 +2.08 个百分点（95% 置信区间 −4.12 至 +9.57 个百分点）。双侧 Fisher 精确检验的 p 值为 0.4185。</p>
<p>区间包含 RR = 1，也允许 RR ≥ 2.0。按冻结判定规则，结论为不确定，未达到「支持」或「不支持」任一判定标准。</p>
<h2>稳健性与敏感性</h2>
<p>次要分析维持主结果的原判定。</p>
<h3>词频分层</h3>
<ul><li>高频：3/40 对 7/80，RR = 0.857，p = 1.000。</li><li>中频：4/40 对 2/80，RR = 4.000，p = 0.0945。</li><li>较低频：0/40 对 0/80，RR 未定义，p = 1.000。</li></ul>
<h3>纳入边界项的敏感性分析</h3>
<p>采用编码 1 或 2 时，W 组为 9/120，对照组为 12/240，RR = 1.500（95% 置信区间 0.650–3.461），Fisher p = 0.3478。</p>
<h3>无法进行的分析</h3>
<p>揭盲后未新增重复随机对照重抽样、独立的词元层估计或 V 对照分析。冻结的实施方案缺少所需算法或已标注数据。</p>
<h3>禁止事后挽救规则</h3>
<p>结果保留原判定。研究未扩大目标语义、挑选有利分层、更换对照、更改词族、删除反例或更换统计量以提升结果等级。</p>
<h2>探索性 AI 标注</h2>
<p>完全一致为 357/360（99.17%）。四种冻结编码的非加权 Cohen κ 为 0.98048。AI-C 裁决了 3 个分歧项。AI-A、AI-B 和最终标签得到的结论均为不确定。</p>
<p>本研究采用探索性机器盲标注，独立的真人双盲验证仍未完成。</p>
<h2>局限</h2>
<p>点估计方向偏向 W，但不确定性较大，未达到预注册的统计证据要求。研究未确立 W 表示水或有关字母起源的主张，独立真人标注仍有待进行。</p>
<p>审计记录保留了 AI-B 提前调度的偏差。中断前未产生输出，可用的 AI-B 标注在 AI-A 冻结后重新启动。审计未发现条件暴露或不同轮次相互污染的证据。</p>
<p>阴性及不确定结果继续公开。</p>`);

const downloads = [
  ["results.html", "Formal result", "正式结果", "Preregistered primary outcome, robustness analyses, annotation boundary and limitations.", "预注册主结果、稳健性分析、标注边界与局限。"],
  ["results/public-safe-result-summary-bilingual-v1.1.md", "Bilingual public summary", "双语公开摘要", "Full English and Chinese summary of the frozen result.", "冻结结果的完整中英文摘要。"],
  ["results/primary-result.v1.0.json", "Primary result JSON", "主结果 JSON", "Counts, proportions, risk ratio and difference, confidence intervals, Fisher p-value and the single formal outcome.", "计数、比例、风险比与风险差、置信区间、Fisher p 值和唯一正式结论。"],
  ["results/result-manifest.v1.0.json", "Result manifest", "结果清单", "SHA-256 records for the frozen analysis artifacts.", "冻结分析产物的 SHA-256 记录。"],
  ["results/result-freeze.v1.0.json", "Result Freeze lock", "结果冻结锁", "Immutable Result Freeze v1.0 status and manifest and checksum locks.", "不可变的结果冻结 v1.0 状态、清单和校验锁。"],
  ["results/UNI-EXP-002-public-reproducibility-v1.0.zip", "Public reproducibility package (ZIP)", "公开可复现包（ZIP）", "Locked family-level data, analysis scripts, machine-readable results, audit record and reproducibility test. Private blind-key material is excluded.", "包含冻结的词族层数据、分析脚本、机器可读结果、审计记录和复现测试。私有盲化密钥资料不在包内。"],
];
const release = index => {
  const t = (en, zh) => index ? zh : en;
  return '<p class="eyebrow">UNI-EXP-002 · ' + t("Public release · English reader edition", "公开发布 · 简体中文译文") +
    "</p><h1>" + t("Result files and reproducibility package", "结果文件与可复现包") + '</h1><p>' +
    t("Result Freeze v1.0. The primary outcome is inconclusive.", "结果冻结 v1.0。主结论为不确定。") +
    "</p><h2>" + t("View or download", "查看或下载") + "</h2>" +
    downloads.map(([href, en, zh, description, chinese]) =>
      '<section><h3><a href="' + href + '">' + t(en, zh) + "</a></h3><p>" + t(description, chinese) + "</p></section>").join("") +
    "<h2>" + t("Annotation and access boundaries", "标注与访问边界") + "</h2><p>" +
    t("Exploratory machine-based blind annotation was used. Human double-blind validation remains outstanding.",
      "本研究采用探索性机器盲标注，真人双盲验证仍未完成。") + "</p><p>" +
    t("The public package excludes the private blind-ID mapping and original private condition key. It includes the files required to reproduce the published aggregate analysis from the locked family dataset.",
      "公开包排除私有盲化编号映射和原始私有条件密钥。包内保留从冻结词族数据复算已发布汇总分析所需文件。") + "</p>";
};
export const releaseRecord = articles(release(0), release(1));
