export const phrasePairs = text => text.trim().split("\n").map(row => row.split(" | "));

const archiveBoundary = "迁移前研究档案：旧 Featured、合并评分及假说不代表当前结论；请以页首和当前模型为准。";
const publishedStatus = "Entry: Published · Publication: Published · Featured: Pending · Evidence: 各项独立评级，纸本 Pending。";
const editorialPrinciple = "词条可以发表，假说必须标级，文学可以自由展开，证据必须独立核验。";
const freezeNote = "下列是已冻结的有限检索记录；历史阶段未冻结音值时，现代参照评分不会转入历史音评分。";

const commonEn = [
  [archiveBoundary, "Pre-migration research archive. Consult the introduction and current model for the current assessment. Earlier Featured choices, aggregate ratings and hypotheses retain their historical status."],
  [publishedStatus, "Entry: Published · Publication: Published · Featured: Pending · Evidence tracks graded independently; print verification pending."],
  [editorialPrinciple, "Entries can be published, hypotheses must be graded, literature can develop freely, and evidence must be checked independently."],
  [freezeNote, "The following bounded search records are frozen. Where historical sound values are unfrozen, modern reference ratings are not transferred to those historical stages."],
  ...phrasePairs(`
Featured is optional. 原Mapping Level Unrated保持；Featured编辑选择不提升证据。 | Featured is optional. The original Mapping Level remains Unrated. Editorial selection does not upgrade evidence.
Featured is optional. 原Mapping Level C保持；Featured编辑选择不提升证据。 | Featured is optional. The original Mapping Level remains C. Editorial selection does not upgrade evidence.
Featured Mapping is optional. Pending 是有效研究状态，不是页面错误。 | Featured Mapping is optional. Pending is a valid research state.
Featured 是编辑选择，不是证据等级。Historical Relation: Not claimed。 | Featured is an editorial selection with separately recorded evidence grades. Historical Relation: Not claimed.
研究与证据 | Research and evidence
Research / Evidence｜研究与证据 | Research and evidence
迁移前摘要：已被当前分层结论取代，非当前 Featured | Pre-migration summary, superseded by the current layered assessment
当前模型、证据与 Pending | Current model, evidence and pending checks
《现代汉语词典》《新华字典》具体纸本条目未取得；古义、方言和古音不在本候选范围。 | Specific print entries in 《现代汉语词典》 and 《新华字典》 were not obtained. Historical senses, dialect forms and historical sound are beyond this candidate’s scope.
Discovery候选完整记录 | Complete discovery records
完整结构化研究记录 | Complete structured research record
模型、证据状态与原始评估 | Model, evidence status and original assessments
具体来源 | Itemized source
迁移前的编辑摘要（研究档案） | Pre-migration editorial summary (research archive)
原有评级、评分、反例及逐项来源见本页各折叠研究章节；未进行新的语言学核验。 | Original ratings, scores, counterexamples and individual sources are in the archived research sections. No new linguistic verification was performed.
原有评级、评分、反例及逐项来源见本页各折叠研究章节；本批按已批准 Freeze 校准；旧主张不代表当前证据等级。 | Original ratings, scores, counterexamples and individual sources are in the archived research sections. The approved freeze governs the batch. Earlier claims retain their historical status.
`),
];
const commonZh = [
  [publishedStatus, "词条：已发布 · 发布状态：已发布 · 精选：待定 · 证据分项评级，纸本待核。"],
  ...phrasePairs(`
① Literary / Author Layer | ① 文学／作者层
② Basic Meaning | ② 基本词义
③ Multilingual Mapping | ③ 多语言映射
④ Etymology | ④ 词源
⑤ Unilanguage Mapping / Level | ⑤ 通语映射及等级
⑥ Mapping Justification | ⑥ 映射论证
⑦ Protocol References | ⑦ 协议依据
⑧ Translation Protocol | ⑧ 翻译协议
⑨ Usage | ⑨ 用法
⑩ Community | ⑩ 社区共创
Research / Evidence | 研究与证据
Author’s Literary / Semantic Creation | 作者文学／语义创作
Evidence boundaries / 证据边界 | 证据边界
Discovery / Creation / Transformation | 发现／创造／转换
Related Media · External Creative Work | 相关媒体 · 外部创作
Runway related creative work | Runway 相关创作
Approved concrete online sense; mediated-HDC; print original Pending. | 已批准的具体在线义项；经转引取得《汉语大词典》资料；纸本原条待核。
Approved concrete online sense; online-entry; print original Pending. | 已批准的具体在线词典义项；纸本原条待核。
Mainland print original, edition/page and earliest attestation not obtained. | 未取得大陆纸本原条及版本、页码和最早书证。
Approved online / mediated concrete sense; no upgrade during migration. | 已批准的具体在线或间接义项，迁移期间证据等级未提升。
historical phonetics not_evaluated; modern tone is not English stress. | 历史语音未评估；现代声调与英语重音分别记录。
historical phonetics not evaluated; modern tone is not English stress. | 历史语音未评估；现代声调与英语重音分别记录。
z-c-s same s at genuine solvere unit, not expansion gain · Semantic control · Priority: Medium | z-c-s：实际 solvere 单位有相同的 s，与扩组不构成新增命中 · 语义对照 · 优先级：中
Featured Mapping is optional. Pending 是有效研究状态，不是页面错误。 | 精选映射为可选项，待定是有效的研究状态。
Featured 是编辑选择，不是证据等级。 | 精选是编辑选择，证据等级独立记录。
Language Book · Author: Jinkai Liu | 语言书 · 作者：Jinkai Liu
Featured Mapping: Pending | 精选映射：待定
Research / Evidence｜研究与证据 | 研究与证据
Stage / Cultural Mappings｜阶段与文化分层 | 阶段与文化分层
Diachronic Stage Mappings｜重要阶段 | 历时阶段映射
Discovery候选完整记录 | 发现层候选完整记录
Actual word sounds · 实际词音 | 实际词音
Standard Translation: | 通用译义：
Historical Relation: Not claimed | 历史关系：未主张
Chinese layer: | 汉语层：
Chinese Mapping: Not selected | 汉语映射：未选定
Chinese Mapping: Candidates recorded | 汉语映射：已记录候选
Source unit: | 来源单位：
Source refs: | 参考来源：
Abbreviated family | 缩略展示的词族
Existing comparison has research value; no new candidate search. | 既有比较有研究价值；未搜索新候选。
Retained to explain semantic development; no Chinese search selected. | 保留以说明语义发展；未选择中文候选搜索。
Modern Mandarin reference; historical attestations remain in Research | 现代普通话参照；历史书证保留在研究层
Modern Mandarin | 现代普通话
Modern English | 现代英语
Middle English | 中古英语
Old English | 古英语
Phonetic-Semantic Candidate | 音义候选
candidate / shortlisted | 候选／入围
candidate / reserved | 候选／保留
candidate / rejected | 候选／已驳回
candidate / proposed | 候选／待定
meaning_control / reserved | 语义对照／保留
sound_control / reserved | 语音对照／保留
sound_control / rejected | 语音对照／已驳回
semantic_only | 仅语义
Mainland: Pending: specific editions/entries not obtained; no page invented | 大陆纸本待核：未取得具体版次及条目，未补写页码
Historical source pronunciation Pending. Spelling/group membership is not an evaluated sound match. | 来源词的历史读音待核。拼写和分组不能替代语音吻合度评估。
Not separately evaluated in existing research; no new rating. | 既有研究未分别评估，没有新增评级。
comparison_inference: lead — Editorial comparison; previous qualitative levels and unvalidated component scores remain in original Research fields. | 比较推论：线索 — 编辑比较。旧定性评级与未经核验的分项分数保留在原研究字段。
chinese_sense: mediated — direct online lexicographic entry within listed basic/detailed section; ancient quotations mediated unless explicitly stated; Mainland-first scope retained, not a direct print audit. | 汉语义项：间接证据 — 直接使用在线辞书列明的基本或详细义项，古籍引文如无特别说明均为转引。沿用大陆纸本优先范围，尚未直接核验纸本。
chinese_sense: pending — Pending: specific editions/entries not obtained; no page invented | 汉语义项：待核 — 未取得具体版次／条目，未补写页码。
Existing entry’s scoped dictionary/platform evidence; original print edition audit unchanged. Migration is not new verification. | 沿用既有词条限于特定义项的词典或平台证据。此前纸本审查状态不变，迁移未提供新核验。
Mainland print dictionary specific edition/entry Pending; no page or quotation asserted. | 大陆纸本词典的具体版本／条目待核，未声称已有页码或引文。
chinese_sense: mediated — | 汉语义项：间接证据 —
chinese_sense: pending — | 汉语义项：待核 —
原有评级、评分、反例及逐项来源见本页各折叠研究章节；本批按已批准 Freeze 校准；旧主张不代表当前证据等级。 | 原有评级、评分、反例及逐项来源见折叠研究章节。本批按已批准的冻结资料校准，旧主张保留历史身份。
`),
];

export function lexicalCopy(name, translations) {
  return {
    title: [name + " reading edition", name + " 词条阅读版"],
    parallel: translations.parallel || lexicalParallel,
    en: translations.en || [],
    "zh-Hans": translations["zh-Hans"] || [],
    parts: {
      en: [...(translations.parts?.en || []), ...commonEn],
      "zh-Hans": [...(translations.parts?.["zh-Hans"] || []), ...commonZh],
    },
  };
}

export function lexicalParallel(html, zh) {
  return html
    .replace(/(<div class="literary-pair">)\s*<div lang="(zh-Hans|zh-Hant)">([\s\S]*?)<\/div>\s*<div(?: lang="en")?>([\s\S]*?)<\/div>\s*<\/div>/g,
      (_, open, chineseLocale, chinese, en) => open.replace(">", " data-reader-literary-single>") +
        '<div lang="' + (zh ? chineseLocale : "en") + '">' + (zh ? chinese : en) + "</div></div>")
    .replace(/(<div class="bilingual-note">)\s*<p>([\s\S]*?)<\/p>\s*<p lang="zh-Hans">([\s\S]*?)<\/p>\s*<\/div>/g,
      (_, open, en, chinese) => open + "<p>" + (zh ? chinese : en) + "</p></div>")
    .replace(/<(p|blockquote) lang="zh-Hans">([\s\S]*?)<\/\1>\s*<\1 lang="en">([\s\S]*?)<\/\1>/g,
      (_, tag, chinese, en) => "<" + tag + ' lang="' + (zh ? "zh-Hans" : "en") + '">' +
        (zh ? chinese : en) + "</" + tag + ">")
    .replace(/<div class="pair"><div lang="zh-Hans">([\s\S]*?)<\/div>\s*<div(?: lang="en")?>([\s\S]*?)<\/div>\s*<\/div>/g,
      (_, chinese, en) => '<div lang="' + (zh ? "zh-Hans" : "en") + '">' + (zh ? chinese : en) + "</div>")
    .replace(/(<p>)([^<]+)<br\s*\/?>\s*<span lang="zh-Hans">([^<]+)<\/span><\/p>/g,
      (_, open, en, chinese) => open + (zh ? chinese : en) + "</p>")
    .replace(/>([^<>]+)</g, (node, original) => {
      const text = original.trim();
      const sections = text.split(/｜| · /);
      const right = sections.at(-1);
      if (!/[A-Za-z]/.test(sections[0]) || !/^[\p{Script=Han}]/u.test(right) ||
          (sections.length !== 2 && !text.startsWith("Research archive · ")) ||
          /[:：]/.test(right.slice(0, -1)) || /[。！？]/.test(right)) return node;
      return ">" + (zh ? (text.startsWith("Research archive · ") ? "研究存档 · " : "") + right :
        sections.slice(0, -1).join(" · ")) + "<";
    });
}
