import {markProtocolScriptLeaves} from "./reader-protocol-editions.mjs";
// Public aggregate data only. All source records and downloadable assets stay unchanged.
const released = [
  ["AI Blind Annotation Protocol v1.0", "AI 盲标协议 v1.0"],
  ["Blinded AI-A/AI-B agreement diagnostics", "AI-A／AI-B 盲态一致性诊断"],
  ["Aggregate M/control outcome statistics for each frozen pass", "两份冻结标注各自的 M／对照组汇总统计"],
  ["Aggregate evidence-family and frozen-category sensitivity analyses", "证据家族与冻结类别的汇总敏感性分析"],
  ["Confirmation that both outputs are frozen", "两份输出均已冻结的事实"],
  ["Public-safe checksums and manifest", "可公开的校验和与清单"],
  ["Methodology, limitations and current statuses", "方法、局限与当前状态"],
];
const withheld = [
  ["Restricted analysis key", "受限分析密钥"], ["M/control identity mappings and reconstructive files", "M／对照组身份映射和可重建文件"],
  ["Internal blind-breaking keys", "内部揭盲密钥"], ["AI-A and AI-B row-level outputs and workbooks", "AI-A 与 AI-B 逐行输出及工作簿"],
  ["Joined unblinded item-level data", "揭盲后合并的逐项数据"], ["Material that could compromise later human blind annotation", "可能破坏后续真人盲标的材料"],
];
const agreement = [
  ["HUMAN", "99.61%", "0.9832", "4"], ["PERSON", "94.71%", "0.7004", "54"], ["PEOPLE", "94.31%", "0.2393", "58"],
  ["IDENTITY", "96.27%", "0.8249", "38"], ["HUMAN-ATTRIBUTE", "88.92%", "0.6536", "113"], ["UNCERTAIN", "99.90%", "0.0000", "1"],
];
const aggregate = [
  ["AI-A", "76/510 · 14.90%", "60/510 · 11.76%", "+3.14", "−1.05", "+7.33", "0.0835"],
  ["AI-B", "79/510 · 15.49%", "61/510 · 11.96%", "+3.53", "−0.71", "+7.77", "0.0608"],
];
const workflow = [
  ["Isolated annotation", "独立隔离标注", "AI-A and AI-B used separate contexts and distinct pre-existing randomized orders. Neither received group assignments, Pilot outcomes, the restricted key or the other pass’s output.", "AI-A 和 AI-B 使用相互隔离的上下文及各自既有的随机排序。两轮均未获知分组、试测结果、受限分析密钥或另一轮输出。"],
  ["Frozen coding scheme", "冻结编码方案", "Both passes applied the frozen definitions of HUMAN, PERSON, PEOPLE, IDENTITY, HUMAN-ATTRIBUTE and UNCERTAIN.", "两轮均按冻结定义使用 HUMAN、PERSON、PEOPLE、IDENTITY、HUMAN-ATTRIBUTE 与 UNCERTAIN 六种标签。"],
  ["Freeze before comparison", "比较前冻结", "Both 1,020-row outputs passed structural validation and were hashed before comparison. Agreement was joined by blind identifier rather than row position.", "两份各 1,020 行的输出在比较前均已通过结构验证和哈希计算。一致性按盲态标识符配对，不按行位置配对。"],
  ["Separate unblinded analyses", "分别开展揭盲分析", "After authorization and hash verification, the key was joined to AI-A and AI-B separately. There was no pass selection, pooling, consensus labeling or post-unblinding adjudication.", "授权及哈希核验后，密钥分别与 AI-A 和 AI-B 连接。未选择某轮结果、合并结果、生成共识标签或在揭盲后裁决。"],
];
const downloads = [
  ["ai-blind-annotation-protocol-v1.0.md", "AI Blind Annotation Protocol v1.0", "AI 盲标协议 v1.0"],
  ["blinded-inter-ai-agreement-v1.0.md", "Blinded Agreement Report v1.0", "盲态一致性报告 v1.0"],
  ["blinded-methodological-review-public-reconstruction-v1.0.md", "Historical blinded methodological review", "揭盲前历史方法审核"],
  ["public-safe-manifest-v1.0.json", "Public-safe manifest v1.0", "公开安全清单 v1.0"],
  ["public-safe-checksums-v1.0.sha256", "Public-safe checksums", "公开安全校验和"],
  ["exploratory-ai-unblinding-report-v1.0.md", "Exploratory unblinding report v1.0", "探索性揭盲报告 v1.0"],
  ["exploratory-ai-analysis-output-v1.0.json", "Aggregate analysis JSON", "汇总分析 JSON"],
  ["exploratory-ai-analysis-output-v1.0.csv", "Aggregate analysis CSV", "汇总分析 CSV"],
  ["exploratory-ai-analysis-code-v1.0.py", "Reproducible analysis code", "可复现分析代码"],
  ["exploratory-ai-public-summary-v1.0.md", "Public-safe summary", "公开安全摘要"],
  ["exploratory-ai-unblinding-audit-log-v1.0.md", "Unblinding audit log", "揭盲审计日志"],
  ["exploratory-ai-unblinding-decision-log-v1.0.md", "Analysis decision log", "分析决策日志"],
  ["exploratory-ai-public-release-review-v1.0.md", "Public-release review", "公开发布审核"],
  ["exploratory-ai-public-release-manifest-v1.0.json", "Unblinding release manifest", "揭盲发布清单"],
  ["exploratory-ai-public-release-checksums-v1.0.sha256", "Unblinding release checksums", "揭盲发布校验和"],
];
function table(label, columns, rows) {
  return '<div class="table-scroll" tabindex="0" role="region" aria-label="' + label + '"><table class="research-table"><thead><tr>' +
    columns.map(value => '<th scope="col">' + value + "</th>").join("") + "</tr></thead><tbody>" + rows.map(([label,...values]) =>
      '<tr><th scope="row">' + label + "</th>" + values.map(value => "<td>" + value + "</td>").join("") + "</tr>").join("") +
    "</tbody></table></div>";
}
const list = (rows,t) => "<ul>" + rows.map(row => "<li>" + t(...row) + "</li>").join("") + "</ul>";
const render = t => `
<header class="hero"><p class="eyebrow">UNI-EXP-001A-R2 · ${t("Public-safe research record", "公开安全研究记录 · 简体中文阅读版")}</p>
<h1>${t("Exploratory AI Blind Annotation", "探索性 AI 盲标")}</h1>
<p>${t("Both frozen passes were unblinded under authorization. Aggregate exploratory results are public. The exploratory result is inconclusive and human annotation is pending.",
"两份冻结标注已在授权下揭盲，探索性汇总结果已公开。探索性结论为不确定，真人标注仍待进行。")}</p></header>
<section class="section"><h2>${t("Publication boundary", "公开边界")}</h2>
<h3>${t("Public in this record", "本记录公开内容")}</h3>${list(released,t)}
<h3>${t("Private material withheld", "未公开的私有材料")}</h3>${list(withheld,t)}
<p class="boundary">${t("This record reports exploratory AI annotation. It neither replaces, completes nor amends the preregistered human blind annotation, and cannot stand in for it. Preregistered Human Annotation: Pending.",
"本记录报告探索性 AI 标注。它不替代、不完成、不修改，也不代表预注册真人盲标。预注册真人标注仍待进行。")}</p></section>
<section class="section"><h2>${t("Exploratory AI unblinding completed", "探索性 AI 揭盲已完成")}</h2>
${list([["AI-A independent blind pass: Completed","AI-A 独立盲标：已完成"],["AI-B independent blind pass: Completed","AI-B 独立盲标：已完成"],
["Exploratory AI unblinding v1.0: Completed","探索性 AI 揭盲 v1.0：已完成"],["Preregistered human annotation: Pending","预注册真人标注：待进行"]],t)}
<p>${t("The restricted key was accessed after explicit authorization and a checksum integrity check. The two passes were analyzed separately. No disagreements were adjudicated, and no pass was selected or merged.",
"受限密钥在明确授权和校验和完整性检查后才访问。两轮分别分析，未裁决分歧，也未选择或合并任一轮。")}</p></section>
<section class="section"><h2>${t("Agreement before any unblinding", "揭盲前的一致性")}</h2>
<p>${t("1,020 paired items. Exact six-label-vector agreement was 828/1,020 (81.18%). Wilson 95% CI: 78.66%–83.46%.",
"共有 1,020 个配对项目。六标签完整向量一致 828／1,020（81.18%），Wilson 95% 置信区间为 78.66%–83.46%。")}</p>
${table(t("Agreement metrics by frozen field","各冻结字段的一致性指标"),[t("Frozen field","冻结字段"),t("Raw agreement","原始一致率"),"Cohen κ",t("Disagreements","分歧数")],agreement)}
<p>${t("Disagreements were concentrated in HUMAN-ATTRIBUTE, followed by boundaries among PERSON, PEOPLE and IDENTITY. Interpret low PEOPLE κ and zero UNCERTAIN κ alongside the highly imbalanced positive-label frequencies. The public report retains raw agreement and cross-tabulations.",
"分歧主要集中在 HUMAN-ATTRIBUTE，其次是 PERSON、PEOPLE 与 IDENTITY 的分类边界。解读 PEOPLE 的低 κ 和 UNCERTAIN 的零 κ 时，应考虑阳性标签频率高度不平衡。公开报告保留原始一致率和列联表。")}</p>
<p>${t("The historical blind-state recommendation was to proceed to exploratory AI unblinding. This was recorded before any M/control outcomes were inspected. Separately authorized unblinding has since been completed.",
"历史盲态建议是进入探索性 AI 揭盲。该建议记录于查看任何 M／对照组结果之前。另行授权的揭盲现已完成。")}
<a href="public-record/blinded-methodological-review-public-reconstruction-v1.0.md">${t("Read the public historical review.", "阅读公开历史审核。")}</a></p></section>
<section class="section"><h2>${t("Exploratory AI result: Inconclusive", "探索性 AI 结果：不确定")}</h2>
<p>${t("Both passes show a modest positive HUMAN difference for M versus pooled controls. The fixed evidence-family analysis preserves the direction and approximate magnitude. Every primary 95% interval includes zero.",
"两轮均显示 M 相对合并对照组有小幅正向 HUMAN 差异。固定证据家族分析保留方向和近似幅度。所有主要 95% 置信区间都包含 0。")}</p>
${table(t("Primary HUMAN results","主要 HUMAN 结果"),[t("Frozen pass","冻结标注"),"M HUMAN",t("Control HUMAN","对照组 HUMAN"),t("Risk difference","风险差"),t("95% CI","95% 置信区间"),t("Fisher p (one-sided)","Fisher p（单侧）")],
  aggregate.map(([pass,m,c,rd,low,high,p]) => [pass,m,c,rd+t(" pp"," 个百分点"),low+t(" to "," 至 ")+high+t(" pp"," 个百分点"),p]))}
<h3>${t("Evidence-family robustness","证据家族稳健性")}</h3>
<p>${t("Using representatives fixed before annotation only, AI-A estimates +3.42 pp (95% CI −1.23 to +8.22, one-sided p = 0.0901). AI-B estimates +3.47 pp (95% CI −1.21 to +8.30, one-sided p = 0.0883).",
"仅使用标注前固定的代表词项，AI-A 估计为 +3.42 个百分点（95% 置信区间 −1.23 至 +8.22，单侧 p = 0.0901），AI-B 为 +3.47 个百分点（95% 置信区间 −1.21 至 +8.30，单侧 p = 0.0883）。")}</p>
<p class="boundary">${t("The direction is consistent in both passes and the family analysis. Every 95% interval includes zero and every directional Fisher test has p &gt; 0.05. The historical v1.0 five-level wording “Tentatively Supported” remains unchanged. The current result is exploratory and the preregistered human annotation is pending.",
"两轮标注及家族分析的方向一致。所有 95% 置信区间均包含 0，所有单侧 Fisher 检验均为 p &gt; 0.05。v1.0 五级用语中的「初步支持」作为历史措辞原样保留。当前结论属于探索性分析，预注册真人标注仍待进行。")}</p>
<p><a href="public-record/exploratory-ai-conclusion-v1.1.md">${t("Read the bilingual conclusion clarification","查看双语结论澄清")}</a></p></section>
<section class="section"><h2>${t("Independent passes, frozen labels and controlled unblinding", "独立标注、冻结标签与受控揭盲")}</h2>
${workflow.map(([en,zh,text,translated]) => "<h3>"+t(en,zh)+"</h3><p>"+t(text,translated)+"</p>").join("")}</section>
<section class="section"><h2>${t("Public-safe downloads", "可公开下载材料")}</h2>
<p>${t("Downloads contain methodology, aggregate exploratory statistics, blinded diagnostics, analysis code and integrity records. Row-level annotation and identity-recovery materials are excluded.",
"下载文件包含方法、探索性汇总统计、盲态诊断、分析代码和完整性记录。逐行标注和可恢复身份的材料均未纳入。")}</p><ul>
${downloads.map(([href,en,zh]) => '<li><a href="public-record/'+href+'" download>'+t(en,zh)+"</a></li>").join("")}</ul>
<p class="boundary">${t("The exploratory result is public. The reusable key and row-level mappings remain private. Future preregistered human annotation is pending and must retain its blind procedure.",
"探索性结果已公开。可复用密钥和逐行映射仍为私有。预注册真人标注待进行，并须维持盲法。")}</p></section>`;
export const aiAnnotationEdition = ["en","zh-Hans"].map((lang,i) => {
  const body = render((en,zh)=>i?zh:en);
  return '<article class="section" lang="'+lang+'" data-reader-copy>' + (i ? body : markProtocolScriptLeaves(body)) + "</article>";
}).join("\n");
