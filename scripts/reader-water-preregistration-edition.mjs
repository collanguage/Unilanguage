import {markProtocolScriptLeaves} from "./reader-protocol-editions.mjs";
// Reuse the frozen English clauses verbatim and supply complete Chinese clauses.
const chineseClauses = [
  "在同一冻结的现代英语词汇总体中，以正字法 W 开头的合格词汇家族，其直接命中目标的比例是否高于预注册的合格非 W 辅音首字母合并对照？",
  "本实验检验统计性语义集中。W 本身是否表示水、W 字形是否来自水波、相关词是否有历史关系，均不在检验范围内。",
  "A：水、水体或水的存在与状态。B：湿润、浸泡、冲洗或直接与水或液体接触。C：波动、流动、振荡或起伏运动。",
  "1＝直接命中目标，2＝相关或边界，0＝不命中，U＝不明确。主要终点只计入编码 1。",
  "常规词义须直接编码目标。栖息地、常见用途、成分、文化联想、附带知识及仅为液体均不足以纳入。纯隐喻延伸不形成独立目标证据。标注者查看词项后不得扩大目标语义域。",
  "按词元抽样，按义项标注。按标准化程序呈现所有合格的常规义项。获知结果后不得选择有利义项。主要或常用义中是否出现目标另作稳健性记录。",
  "使用本地冻结的公开 SUBTLEX-US 词频数据。抽样前归档文件名、获取记录、校验和、原始行数、选用的工作表或分隔符、列映射和处理后的行数。W 与对照共用同一总体及规则，禁止研究人员自行加词。",
  "规范化、资格处理、词元化算法、例外表、软件及运行时版本、输出哈希均作为实施材料，在抽样前冻结。单纯屈折形式不产生独立词元观察。",
  "采用按词频分层随机抽样。已知例子 water、wave、wet、wash 和 wavelength 只有通过正式程序才能入样。",
  "目标为 120 个 W 组词族和 240 个对照词族（1∶2，N＝360）。参考规划情景为 pC＝0.05、pW＝0.15、RR＝3、RD＝0.10、α＝0.05，双侧检验，功效目标至少 0.80。5% 基线是设计参数，未作经验性主张。若合格 W 组词族少于 120，则全部保留，并尽可能按对照与 W 组 2∶1 抽样。不得扩大总体来凑足样本量。",
  "主要对照为合并的合格非 W 辅音首字母。稳健性分析 A 使用词频匹配对照，B 使用重复随机生成的辅音对照组。V 和其他音系或历史比较仅属探索性。主要对照的确切首字母集合须作为实施项目在标注前冻结。",
  "透明派生词、从同一构词成分继承目标语义的复合词，以及有清楚记录的近层词干家族，最多贡献一次观察。深层历史关系本身不要求合并。词族分配时看不到语义标签，并须在语义标注前完成。",
  "两名独立标注者按各自随机顺序看到匿名编号、词元、标准化常规义项和必要词性。他们看不到假说、组别、分层、汇总计数、词族结果或对方判断，也不得查阅词源。",
  "保留 A／B 的原始判断。1 与 0、1 与 2、0 与 2 之间的分歧，以及涉及 U 的分歧，均交由第三名不了解假说的裁决者处理。报告原始一致率及适当的机会校正统计量。",
  "主要 2×2 词族表按 W／对照和直接命中目标／其他合格编码分类。报告原始风险比（RR）、风险差（RD）、预注册的 95% 区间及双侧 Fisher 精确检验 p 值，α＝0.05。零单元格不会替换 Fisher 检验；原始为零、无穷或未定义的 RR 均保留。采用连续性校正的 RR 只作为明确标注的敏感性结果。",
  "只有一项预注册主要检验，该检验无需多重校正。词元层、词频分层、纳入边界项、随机对照、V 对照及其他检验属于次要、稳健性、敏感性或探索性分析，不能提升主结果状态。",
  "最小有意义效应为 RR＝2.0。判为支持须同时满足 RR 大于 1、预注册 95% RR 区间不含 1、双侧 Fisher p 小于 0.05。若未判为支持，且区间同时允许 RR＝1 和 RR 至少为 2，则为不确定。若排除有意义富集，或明确证据显示 RR 等于或低于 1，则为不支持。致命协议违规判为无效。",
  "不得扩大语义域、增加边界项、删除反例、加入 W 词、更改词族边界、挑选有利分层或对照，或更换统计量来挽救未通过的主结果。后续工作标为事后探索。",
  "无论判为支持、不确定、不支持或无效，均公开报告实验。",
  "设计冻结已完成。实施冻结仍待完成，须先完成并验证来源校验和、出处记录、预处理、词元化、精确功效核验、随机种子、抽样清单和词族清单。关卡通过前不得开始正式标注或主要分析。",
];

const toc = [1, 3, 7, 9, 12, 13, 15, 17, 20];
const metadata = [
  ["Design status", "设计状态", "Frozen · Preregistered", "已冻结 · 已预注册"],
  ["Implementation", "实施", "Pending", "待完成"], ["Experiment ID", "实验编号", "UNI-EXP-002", "UNI-EXP-002"],
  ["Version", "版本", "1.0", "1.0"], ["Freeze date", "冻结日期", "2026-08-27", "2026-08-27"],
  ["Outcome", "结果", "Not run", "尚未执行"],
];

export function waterPreregistrationEdition(source) {
  const clauses = [...source.matchAll(/<section class="prereg-section" id="s(\d+)"><h2>([^<]+)｜([^<]+)<\/h2>([\s\S]*?)<\/section>/g)];
  if (clauses.length !== chineseClauses.length || clauses.some((clause, i) => +clause[1] !== i + 1)) {
    throw new Error("Experiment 002 preregistration clause order changed");
  }
  return ["en", "zh-Hans"].map((lang, i) => {
    const t = (en, zh) => i ? zh : en;
    const id = n => "reading-" + lang + "-s" + n;
    const body = '<header class="hero">' +
      '<p class="eyebrow">' + t("Unilanguage Hypothesis Lab", "Unilanguage 假说实验室 · 简体中文译文") +
      "</p><h1>" + t("Experiment 002 — Preregistration Design v1.0", "实验 002 · 预注册设计 v1.0") +
      "</h1><p>" + t("W → WATER / WETNESS / WAVE-FLOW semantic concentration", "W → 水／湿润／波动与流动语义集中") +
      '</p><p class="boundary">' + t("Immutable design freeze. This page preserves the statuses at design freeze. Separate implementation records cannot silently revise it.",
        "不可覆盖的设计冻结。此处保留设计冻结时的状态。独立实施记录不得无说明地修订本文。") +
      "</p><dl>" + metadata.map(([en, zh, val, valZh]) => "<dt>" + t(en, zh) + "</dt><dd>" + t(val, valZh) + "</dd>").join("") +
      "</dl></header><nav class='chapter-nav' aria-label='" + t("Contents", "目录") + "'>" +
      toc.map(n => '<a href="#' + id(n) + '">' + t(clauses[n-1][2], n + ". " + clauses[n-1][3]) + "</a>").join("") + "</nav>" +
      clauses.map(([, n, en, zh, body], index) => {
        const heading = t(en, n + ". " + zh);
        const contents = i ? "<p>" + chineseClauses[index] + "</p>" +
          (index === 0 ? '<p class="formula">P(目标｜W 组词族) &gt; P(目标｜对照组)</p>' : "") :
          body.replace(/<p class="zh" lang="zh-Hans">[\s\S]*?<\/p>/g, "");
        return '<section class="section" id="' + id(n) + '"><h2>' + heading + "</h2>" + contents + "</section>";
      }).join("");
    return '<article lang="' + lang + '" data-reader-copy class="section">' + (i ? body : markProtocolScriptLeaves(body)) + "</article>";
  }).join("\n");
}
