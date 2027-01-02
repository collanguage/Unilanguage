import {markProtocolScriptLeaves} from "./reader-protocol-editions.mjs";
// The historical publication already contains a translation for each clause.
// Select its complete text and restore the few equations and paragraphs that
// appeared only on the English side of the original.
const supplement = {
  2: '<div class="equation">P(HUMAN | M) ≤ P(HUMAN | 对照组)</div><div class="equation">P(HUMAN | M) &gt; P(HUMAN | 对照组)</div>',
  5: "<p>以下四个标签分别编码，避免主观扩大 HUMAN 的范围。</p>",
  23: "<p>不能仅凭 p &lt; 0.05 裁决假说。最终评估考虑方向、效应量、不确定性和稳健性。</p>",
  26: "<p>Unilanguage 保留并公开负结果。未获支持的假说也能提供科学信息。</p>",
  29: '<div class="equation">001A 试测 ✓ → 001A 第二轮 → 001A 最终评估 → 假说实验室记录 → 001B</div>',
};
const metadata = [
  ["Status", "状态", "Frozen · Preregistered", "已冻结 · 已预注册"],
  ["Experiment ID", "实验编号", "UNI-EXP-001A-R2", "UNI-EXP-001A-R2"],
  ["Version", "版本", "1.0", "1.0"], ["Date", "日期", "2026-08-19", "2026-08-19"],
  ["Author", "作者", "Jinkai Liu", "Jinkai Liu"],
  ["Outcome", "结果", "Not yet inspected", "尚未查看"],
];
const labels = /<p class="language-label">(?:English|中文)<\/p>/g;

export function humanPreregistrationEdition(source) {
  const clauses = [...source.matchAll(/<section class="prereg-section" id="s(\d+)">\s*<h2>([^<]+)｜([^<]+)<\/h2>([\s\S]*?)<\/section>/g)];
  const status = source.match(/<section class="prereg-section section-highlight" id="status">[\s\S]*?<\/section>/)?.[0];
  if (clauses.length !== 31 || clauses.some((clause, index) => Number(clause[1]) !== index + 1 || [...clause[4].matchAll(labels)].length !== 2) || !status) {
    throw new Error("Experiment 001A preregistration layout changed");
  }
  return ["en","zh-Hans"].map((lang,i) => {
    const t = (en,zh) => i ? zh : en;
    const id = number => "reading-" + lang + "-s" + number;
    const statusId = "reading-" + lang + "-status";
    const statusNote = status.replace('id="status"', 'id="' + statusId + '"')
      .replace("Preregistration Status｜预注册状态",t("Preregistration status","预注册状态"))
      .replace("Return to Experiment 001A · 返回实验主页", t("Return to Experiment 001A", "返回实验主页"))
      .replace(/(<p>(?:(?!<\/p>)[\s\S])*?<\/p>)\s*(<p class="zh" lang="zh-Hans">[\s\S]*?<\/p>)/g,
        (_,en,zh) => t(en,zh));
    const body = '<header class="hero"><p class="eyebrow">' +
      t("Unilanguage Hypothesis Lab","Unilanguage 假说实验室 · 简体中文阅读版") + "</p><h1>" +
      t("Experiment 001A — Round 2 Preregistration v1.0","实验 001A · 第二轮预注册 v1.0") + "</h1><p>" +
      t("M → HUMAN semantic association test","M → HUMAN 语义关联检验") + '</p><p class="boundary">' +
      t("31 sections, full public historical record. Later framework versions must preserve v1.0.",
        "完整 31 节公开历史记录。未来框架版本须保留 v1.0。") + "</p><dl>" +
      metadata.map(([en,zh,v,vzh]) => "<dt>"+t(en,zh)+"</dt><dd>"+t(v,vzh)+"</dd>").join("") + "</dl></header>" +
      '<nav class="chapter-nav" aria-label="'+t("Preregistration contents","预注册目录")+'"><ol>' +
      clauses.map(([,n,en,zh]) => '<li><a href="#'+id(n)+'">'+t(en,n+". "+zh)+"</a></li>").join("") +
      '<li><a href="#'+statusId+'">'+t("Status","状态")+"</a></li></ol></nav>" +
      clauses.map(([,n,en,zh,body]) => {
        const [,english,chinese] = body.split(labels);
        return '<section class="prereg-section section" id="'+id(n)+'"><h2>'+t(en,n+". "+zh)+"</h2>"+
          t(english,(supplement[n] || "")+chinese)+"</section>";
      }).join("") + statusNote;
    return '<article lang="'+lang+'" data-reader-copy class="section">' + (i ? body : markProtocolScriptLeaves(body)) + "</article>";
  }).join("\n");
}
