import { pipelineProse } from "./reader-pipeline-translations.mjs";

const terms = [
  ["Language Book · Second-Pipeline Pilot · Jinkai Liu", "语言书 · 第二流程试点 · Jinkai Liu"],
  ["Standard Meaning / Identity", "通用译义／身份"],
  ["Featured Candidate: 哗 huā · Individual Phonetic-Semantic Candidate", "精选候选：哗 huā · 个别语音—语义候选"],
  ["(entry mapping only). Featured selection is editorial, not an evidence grade. Pending is a valid research result.", "（仅指词条映射）。精选由编辑选定，证据单独评级。待定是有效的研究结果。"],
  ["Evidence Status: Candidate", "证据状态：候选"],
  ["Candidate · Historical Relation: Not claimed", "候选 · 历史关系未提出主张"],
  ["Interpretive · Historical Relation: Not claimed", "解释性 · 历史关系未提出主张"],
  ["Tested-Inconclusive · Historical Relation: Not claimed", "已检验，无法判断 · 历史关系未提出主张"],
  ["Featured Mapping: Pending", "精选映射：待定"],
  ["Research / Evidence / Counterinterpretation", "研究／证据／反向解释"],
  ["UNI-EXP-002 frozen primary result", "UNI-EXP-002 冻结主结果"],
  ["UNI-EXP-002 public result page", "UNI-EXP-002 公开结果页"],
  ["Package G.1 WATER / LANGUAGE author calibration record", "G.1 包 WATER／LANGUAGE 作者校准记录"],
  ["Protocol Book · Multidimensional Mapping Framework", "协议书 · 多维映射框架"],
  ["Jinkai Liu: figure source/raw research note", "Jinkai Liu：figure 原始研究笔记"],
  ["Pending: individual sound observations, W↔F/H verification and Mainland printed entries. The frozen experiment is Inconclusive, not awaiting automatic promotion.", "个别语音观察、W↔F/H 核验及中国大陆纸本条目待核。冻结实验结论为不确定，不会自动上调。"],
  ["Featured Mapping: Pending. Mainland printed entries, sense dates, comprehension/structure-recovery experiments remain Pending.", "精选映射待定。中国大陆纸本条目、义项年代、理解及结构恢复实验仍待核。"],
];

const layerLabels = {
  INDIVIDUAL: "个别观察", HYPOTHESIS: "假说", EXPERIMENT: "实验",
  SENSES: "义项", TRANSFORMATION: "转换",
};
const glosses = {
  water: ["水", "water"],
  figure: ["形态 / 形象 / 图示 / 数字 / 人物；figure out = 弄清 / 想出 / 解决。", "form, image, diagram, number, or person. figure out = work out, devise, or solve."],
};

export function hasPipelineWordEdition(slug) {
  return Object.hasOwn(glosses, slug);
}

export function pipelineWordEdition(archive, slug) {
  const name = slug.toUpperCase();
  const body = archive.replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/, () => "PIPELINE_WORD_SOURCE")
    .replace("<h1>" + name + "</h1>", "")
    .replace('<div class="second-pipeline"><h2>' + name + '</h2>', '<div class="second-pipeline">');
  if (!body.includes("PIPELINE_WORD_SOURCE")) throw new Error(name + " source record changed");
  return ["en", "zh-Hans"].map(locale => {
    const zh = locale === "zh-Hans";
    let html = body.replace("<h3>Evidence boundaries / 证据边界</h3>", zh ? "<h3>证据边界</h3>" : "<h3>Evidence boundaries</h3>");
    if (zh) {
      html = html.replace(/(<h3>)([A-Z]+)(<\/h3>)/g, (_, start, label, end) => start + layerLabels[label] + end);
      for (const [source, translated] of [
        ...Object.entries(pipelineProse).filter(([, value]) => typeof value === "string"),
        ...terms.slice().sort((a, b) => b[0].length - a[0].length),
      ]) html = html.replaceAll(source, () => translated);
    } else {
      const [original, translation] = glosses[slug];
      html = html.replace("<br>" + original + "</p>", '<br>' + translation + ' <span lang="zh-Hans">' + original + '</span></p>');
    }
    html = html.replace("PIPELINE_WORD_SOURCE", '<p><a href="#word-source-archive">' +
      (zh ? "查看原始结构化研究记录" : "Open the original structured research record") + "</a></p>");
    return '<article class="reader-word-full" data-reader-copy lang="' + locale + '"><h2>' + name +
      (zh ? " 词条正文" : " full entry") + "</h2><p>" +
      (zh ? "简体中文阅读版 · 原始数据及出处可展开查看。"
        : "English reading edition · Original data and sources remain available.") + "</p>" + html + "</article>";
  }).join("\n");
}
