import { legacyMeaningsEnglish } from "./reader-legacy-meaning-translations.mjs";
import { englishStageFields, chineseStageFields } from "./reader-diachronic-fields.mjs";

const candidateBoundary = "盖 gài保留为有限Cognitive / Phonetic-Semantic Candidate：现代sky的字面语义匹配Low、认知Medium，声音Medium partial。重构COVER深源只作独立Research语义比较，不与现代声音合成共同词源证据。";

const english = [
  ["Stage / Cultural Mappings｜阶段与文化分层", "Stage and cultural mappings"],
  ["Research / Evidence · 研究与证据", "Research and evidence"],
  ["Poetic/Cultural · 文学／文化", "Poetic or cultural"],
  ["Origin · 来源：Jinkai Liu Original Writing · Jinkai Liu 原创文字", "Origin: Jinkai Liu’s original writing"],
  ["Evidence Status · 证据状态：", "Evidence status:"],
  ...englishStageFields,
  ["地面上方的广大空间", "the expanse above the ground"],
  ["金属元素钙", "calcium, the metallic element"],
  ["雲：天空中的云团", "雲: a cloud in the sky"],
  ["上方天空空间", "sky space above"],
  ["English Literary Translation · 英文文学译文", "English literary translation"],
  ["Language Book · Entry 001 · 语言书词条 001", "Language Book · Entry 001"],
  ["乾卦原文摘录 · Selected Qian text", "Selected Qian text (original Chinese)"],
  ["Version 1.7 · Author-text Literary and Cosmological Revision · 作者原文、文学与宇宙观修订版 · 2026-09-04", "Version 1.7 · Author-text Literary and Cosmological Revision · 2026-09-04"],
  [candidateBoundary, legacyMeaningsEnglish.sky],
  ["历史阶段、完整候选、控制与校准原因", "Historical stages, full candidate and control records, and calibration rationale"],
  ["迁移前观察档案（不是当前Featured或词源证据）", "Pre-migration observation archive (outside current Featured status and etymological evidence)"],
  ["Discovery候选完整记录", "Complete Discovery candidate records"],
  ["下列是已冻结的有限检索记录；历史阶段未冻结音值时，现代参照评分不会转入历史音评分。", "These limited retrieval records are frozen. Where historical sound values were not frozen, modern reference scores do not transfer to the historical assessment."],
  ["各项独立评级，纸本 Pending。", "each item rated independently; print verification pending."],
  ["Pending 是有效研究状态，不是页面错误。", "Pending is a valid research status."],
  ["Featured 是编辑选择，不是证据等级。Historical Relation: Not claimed。", "Featured identifies an editorial choice. Evidence is graded separately. Historical relation: Not claimed."],
  ["现代；本轮不据此断定最早书证", "modern; earliest attestation not assigned in this round"],
  ["现代 cloud 义；雲古义在线转引《说文》（东汉），原版待核", "modern cloud sense; earlier 雲 sense mediated online through Eastern Han 《说文》, original edition pending"],
  ["名词覆盖物；动词由上而下遮蔽", "noun: cover; verb: cover from above"],
  ["天空；只取自然空间义", "sky, limited to its natural spatial sense"],
  ["雲：天空中的云团", "雲: a cloud in the sky"],
  ["离地高处／空中；不是 kòng 空缺", "high above the ground or in the air, excluding kòng ‘vacancy’"],
  ["遮盖", "cover or screen"],
  ["金属元素钙", "calcium, the metallic element"],
  ["打开、开启", "open, begin opening"],
  ["地面上方的广大空间", "the expanse above the ground"],
  ["/skaɪ/ 与 gài [kai] 的 /k/、双元音近；多出 /s/，声调不同；S0历史音匹配Not evaluated，不挪用现代 /aɪ/", "/skaɪ/ and gài [kai] show similarity in /k/ and the diphthong. English adds /s/ and Mandarin tone differs. Historical S0 sound was not evaluated, and modern /aɪ/ does not transfer."],
  ["只命中 /sk/ 的内部 /k/，非完整声母", "matches only /k/ within /sk/, outside the complete onset"],
  ["无云的天空仍是 sky；钙同音而无此义。现代 /aɪ/ 不可倒灌到 Norse ský", "A cloudless sky is still sky. 钙 is a homophone without this sense. Modern /aɪ/ does not transfer back to Norse ský."],
  ["未核具体纸本版次、原条和页码", "the exact print edition, original entry and page remain unverified"],
  ["具体来源", "Source entry"],
  ["/tʰ/、/jɛn/ 与 /sk/、/aɪ/ 不配", "/tʰ/ and /jɛn/ do not match /sk/ and /aɪ/"],
  ["排除天帝、命运、一天等义；不能用天的其他义填满 sky 历史", "Excludes the divine sovereign, fate, a day and other senses. Other meanings of 天 cannot fill gaps in the history of sky."],
  ["现代 yún 与 sky 不近；Norse 全音值未评分", "Modern yún is not close to sky. The complete Norse sound value was not scored."],
  ["云不是天空全体；排除云=说；不用现代 sky 音替代 ský 音", "A cloud is not the whole sky. Excludes 云 meaning ‘to say’. Modern sky pronunciation does not replace that of ský."],
  ["单字范围较宽", "the single character has a wider range"],
  ["/kʰ/ 同属软腭但送气、韵母 /ʊŋ/ 与 /aɪ/ 不同", "/kʰ/ is also velar, but aspirated; /ʊŋ/ differs from /aɪ/"],
  ["不能把 empty 当 sky；只命中一个辅音并不超过盖的声音价值", "Empty does not mean sky. Matching a single consonant does not exceed the sound fit of 盖."],
  ["/f,u/ 与 /sk,aɪ/ 不配；S0历史音匹配Not evaluated，不挪用现代 /aɪ/", "/f,u/ do not match /sk,aɪ/. Historical S0 sound fit was not evaluated, and modern /aɪ/ does not transfer."],
  ["SC 是研究解释，不是 Norse 新增历史阶段；排除倾覆义", "SC is a research interpretation, outside the historical Norse stages. Excludes the overturning sense."],
  ["与盖同音，故同等接近 sky 的局部", "homophonous with 盖 and equally close to that part of sky"],
  ["同等声音不带来天空语义", "Equal sound resemblance does not supply sky meaning."],
  ["天空可开阔不等于开", "The sky can be open or wide, but does not mean ‘open’."],
  ["送气及 /s/ 缺失仍不同", "aspiration and the absence of /s/ still differ"],
  ["开不是 sky/cloud；开放与覆盖也不能随意互换", "开 does not mean sky or cloud. Opening and covering are distinct concepts."],
  ["双音节且辅音韵母均不同", "two syllables, with different consonants and finals"],
  ["与天、空共享语素，不算两个独立成功", "Shared morphemes with 天 and 空 do not count as two independent successes."],
  ["借入 Middle English；OE scēo 只记相关词，不作借入中间站", "Borrowed into Middle English. Old English scēo is recorded as a related form outside the borrowing chain."],
  ["约13世纪起所核英语记录", "checked English records from about the 13th century"],
  ["词义扩展；不能凭摘要确定两个 ME 义的精确先后", "Semantic expansion. The summary does not determine the exact order of the two Middle English senses."],
  ["保留现代空间义；不纳入晚近动词", "Retain the modern spatial sense. The more recent verb is excluded."],
  ["原有评级、评分、反例及逐项来源见本页各折叠研究章节；本批按已批准 Freeze 校准；旧主张不代表当前证据等级。", "Original grades, scores, counterexamples and itemized sources are retained in the research disclosures. The current batch follows the approved freeze. Earlier claims do not carry current evidence grades."],
  ["完整结构化研究记录", "Complete structured research record"],
  ["Mainland-first：纸本原条、版次与页码未核者Pending。以下引用沿用已批准研究。", "Mainland-first source policy: original print entries, editions, and page numbers remain pending where unverified. These references carry over from the approved research."],
  ["古代模型与现代大气科学在本词条中保持分离。", "The ancient model and modern atmospheric science are treated separately in this entry."],
  ["“六十四卦是一种结构性符号系统”可作为比较框架；“所有卦象都从乾卦而来”是作者解释，不作为已经确立的《易》学或历史结论。若要检验，须先说明“从……而来”指组合生成、象征优先还是历史起源，并把坤卦及阴爻纳入对照。", "The classification of the sixty-four hexagrams as a structural symbol system is a comparative framework. Deriving all hexagrams from Qian is the author’s interpretation, without established status in Yijing studies or history. A test must first distinguish combinatorial generation, symbolic precedence, and historical origin, and include Kun and yin lines as controls."],
];

const chinese = [
  ["Stage / Cultural Mappings｜阶段与文化分层", "阶段与文化分层"],
  ["Stage candidate: ", "阶段候选："], ["Poetic/Cultural · 文学／文化", "文学／文化"],
  ["Origin · 来源：Jinkai Liu Original Writing · Jinkai Liu 原创文字", "来源：Jinkai Liu 原创文字"],
  ["Evidence Status · 证据状态：", "证据状态："],
  ["Research / Evidence · 研究与证据", "研究与证据"],
  ["Approved Freeze source · ", "经批准的冻结研究出处 · "],
  ["Approved Editorial Freeze", "已批准的编辑冻结记录"],
  ["Medium partial rhyme", "韵母部分契合，评级为中"],
  ...chineseStageFields,
  ["Language Book · Author: Jinkai Liu", "语言书 · 作者：Jinkai Liu"],
  ["Standard Translation: ", "通用译义："], ["Featured Mapping: ", "精选映射："],
  ["Limited Cognitive / Phonetic-Semantic Candidate · Candidate · Medium partial sound", "有限认知／语音—语义候选 · 候选 · 语音部分契合，评级为中"],
  ["Featured source unit: modern sky (whole word)", "精选映射所指来源单位：现代英语整词 sky"],
  ["Featured Mapping is optional.", "可以不选精选映射。"],
  ["Sources / References", "来源与参考资料"], ["Research / Evidence", "研究与证据"],
  ["Independent Research comparison: Reconstructed COVER → 盖 gài / 覆 fù; Semantic: Direct for COVER only; Phonetic: not_evaluated; No transfer of modern sky sound or score to reconstructed source; Historical Relation: Not claimed", "独立研究比较：重构 COVER → 盖 gài／覆 fù；语义仅对 COVER 为直接，语音未评估；现代 sky 的声音和评分均不转给重构来源。未提出历史关系主张。"],
  ["Entry: Published · Publication: Published · Featured: Candidate · Evidence:", "词条：已发表 · 发表：已发表 · 精选映射：候选 · 证据："],
  ["Modern Mandarin + historical character sense", "现代普通话及历史字义"],
  ["Modern Mandarin", "现代普通话"], ["Meaning: ", "词义："], ["Semantic: ", "语义："], ["Phonetic: ", "语音："],
  ["High for reconstructed COVER meaning; Low lexical modern SKY/CLOUD; Medium cognitive", "对重构 COVER 的语义契合度高；现代 SKY／CLOUD 的词汇契合度低；认知契合度中"],
  ["High for CLOUD; Low for all modern SKY", "对 CLOUD 的语义契合度高；对现代 SKY 的全部含义契合度低"],
  ["Medium–High in 天空/空中;", "在「天空／空中」中为中高；"],
  ["Group: ", "分组："], ["Priority: ", "优先级："], ["Counterevidence: ", "反证："], ["Mainland: ", "中国大陆纸本："],
  ["same selected /k/ feature", "共享所选 /k/ 特征"], ["g-k-h expansion", "g-k-h 扩展"],
  ["Retain limited", "有限保留"], ["Negative control", "负对照"], ["Semantic control", "语义对照"],
  ["CLOUD / SKY", "云／天空"], ["Historical Relation: Not claimed", "历史关系：未提出主张"],
  ["Related meaning groups, not a strict dated sequence:", "相关义群，未确立严格年代序列："],
  ["Chinese Mapping: Candidates recorded", "中文映射：已记录候选"], ["Chinese Mapping: Not selected", "中文映射：未选定"],
  ["Source refs: ", "出处编号："], ["borrowing from", "借自"], ["sense_continuation from", "义项延续自"],
  ["candidate / shortlisted", "候选／入围"], ["candidate / reserved", "候选／保留"],
  ["sound_control / rejected", "声音对照／已驳回"], ["meaning_control / reserved", "语义对照／保留"],
  ["Source unit: ", "来源单位："], ["Chinese layer: ", "中文层："], ["semantic_only", "仅语义"], ["whole_form", "整体词形"],
  ["modern sky /skaɪ/; ABOVE-COVER cognitive comparison", "现代 sky /skaɪ/；上方—覆盖的认知比较"],
  ["Semantic Fit: ", "语义契合度："], ["Phonetic Fit: ", "语音契合度："],
  ["Historical pronunciation not_evaluated; modern reference Low.", "历史读音未评估；现代参照为低。"],
  ["Modern SKY: literal Low / cognitive Medium. ABOVE-COVER inference only; reconstructed COVER evidence is separately archived, not used to improve this modern score.", "现代 SKY：字面义契合度低／认知契合度中。仅限上方—覆盖推断。重构 COVER 证据另行存档，不用于提高现代评分。"],
  ["onset: ", "声母："], ["vowel: ", "元音："], ["coda_other_consonants: ", "韵尾及其他辅音："],
  ["syllables: ", "音节："], ["prosody: ", "韵律："],
  ["chinese_sense: mediated — Approved online / mediated concrete sense; no upgrade during migration.", "汉语义项：间接证据 — 经批准的在线／间接出处支持限定义项；迁移期间未上调证据。"],
  ["comparison_inference: lead — Editorial comparison; previous qualitative levels and unvalidated component scores remain in original Research fields.", "比较推断：线索 — 属编辑比较；原定性等级与未经验证的分项评分保留在研究原始字段。"],
  ["chinese_sense: pending", "汉语义项：待核"], ["Migration baseline: ", "迁移基线："],
  ["Language Book · Entry 001 · 语言书词条 001", "语言书词条 001"],
  ["Version 1.7 · Author-text Literary and Cosmological Revision · 作者原文、文学与宇宙观修订版", "版本 1.7 · 作者原文、文学与宇宙观修订版"],
  ["B · Experimental", "B 级 · 实验性"], ["G / K / H candidate consonant group", "G／K／H 候选辅音组"],
  ["SKY → ABOVE SPACE → COVER / DOME → GEOMETRIC / VISUAL FORM", "天空 → 上方空间 → 覆盖物／穹隆 → 几何／视觉形态"],
  ["English word history.", "英语词史。"], ["French etymology.", "法语词源。"],
  ["early forms and form–meaning account.", "早期字形及形义关系说明。"], ["Qian text.", "乾卦原文。"],
  ["Gaitian wording and transmission context.", "盖天说用语及传承语境。"], ["transmitted literary text.", "传世文学文本。"],
];

const flags = /(?<![\w-])(Not evaluated|not_evaluated|Medium partial|Medium|High|Low|Unknown|None|Shortlist|Pending|direct|indirect|mismatch|weak|partial|none)(?![\w-])/g;
const grades = {
  "Not evaluated": "未评估", not_evaluated: "未评估", "Medium partial": "中等／部分",
  Medium: "中", High: "高", Low: "低", Unknown: "未知", None: "无",
  Shortlist: "入围", Pending: "待核", direct: "直接", indirect: "间接",
  mismatch: "不匹配", weak: "弱", partial: "部分", none: "无",
};
const hans = new Map([
  ["站在山上向天空仰望，覺得天上的白雲在遊走，偶爾也會覺得地在走，房屋似此起彼伏的舢板與郵輪。", "站在山上向天空仰望，觉得天上的白云在游走，偶尔也会觉得地在走，房屋似此起彼伏的舢板与邮轮。"],
  ["在海洋、大河，在我們能夠航行的地方，我們雖未遊走在這大地母親的每一處，哪怕只是走馬觀花，也可以看看地母的每處肌膚、每處骨骼外露之處——那是山脈與丘壑。", "在海洋、大河，在我们能够航行的地方，我们虽未游走在这大地母亲的每一处，哪怕只是走马观花，也可以看看地母的每处肌肤、每处骨骼外露之处——那是山脉与丘壑。"],
  ["那藍天是我們的被蓋，晝日夜月，四季變換。", "那蓝天是我们的被盖，昼日夜月，四季变换。"],
]);

function selectParallel(html, zh) {
  html = html.replace(/<div class="pair">\s*<div>\s*([\s\S]*?)<\/div>\s*<div lang="zh-Hans">\s*([\s\S]*?)<\/div>\s*<\/div>/g,
    (_, left, right) => '<div class="reader-sky-prose">' + (zh ? right : left) + "</div>");
  html = html.replace(/<p>([^<]*(?:<a\b[^>]*>[^<]*<\/a>[^<]*)*)<\/p>\s*<p lang="zh-Hans">([\s\S]*?)<\/p>/g,
    (_, left, right) => "<p>" + (zh ? right : left) + "</p>");
  html = html.replace(/(<p>)\s*This module applies the three mechanisms defined in the[\s\S]*?(<\/p>)\s*<p lang="zh-Hans">([\s\S]*?)<\/p>/,
    (all, open, close, chinese) => zh ? open + chinese + close : all.slice(0, all.indexOf(close) + close.length));
  html = html.replace(/(<div class="boundary"><strong>Publication boundary[^<]+<\/strong>)([\s\S]*?)· (Sky 词条已经发表[\s\S]*?)<\/div>/,
    (_, heading, en, chinese) => heading + " " + (zh ? chinese : en.trim()) + "</div>");
  html = html.replace(/(No regular sound correspondence, borrowing path or documentary chain currently establishes English <em>sky<\/em> and Chinese 盖 as cognates\.) · (目前没有规律音变、借词路径或文献链能够证明英语 <em>sky<\/em> 与汉语“盖”同源。)/,
    (_, en, chinese) => zh ? chinese : en);
  html = html.replace(/(<div class="boundary">\s*<strong>Classification boundary[^<]+<\/strong>)([\s\S]*?) · (Sky\s+并非来源于乾卦[\s\S]*?)<\/div>/,
    (_, heading, en, chinese) => heading + " " + (zh ? chinese : en.trim()) + "</div>");
  html = html.replace(/(<strong>Editorial Policy[^<]+<\/strong><br\s*\/>)\s*(词条可以发表[^<]+)<br\s*\/>\s*<span lang="en">([^<]+)<\/span>/,
    (_, heading, chinese, en) => heading + (zh ? chinese : en));
  if (zh) {
    html = html.replace(/<p>The sixty-four hexagrams may be studied as another kind of writing; the author proposes Qian as their originating structure\.<\/p>/, "");
  }
  if (!zh) {
    html = html.replace("The sky resembles a domed tent, covering the surrounding fields.",
      "The sky resembles a domed tent, covering the surrounding fields. The sky is vast and blue, the fields stretch far and wide. When the wind bends the grass low, cattle and sheep come into view.")
      .replace(/The Gaitian model was one of the cosmological models of ancient\s+China\. It represented heaven as a canopy or vaulted cover\s+extending above the earth\./,
        'Gaitian was one of the cosmological models of ancient China. “Heaven is round like an open canopy, and earth is square like a chessboard.” It represented heaven as an open canopy or vaulted cover extending above the earth.')
      .replace(/The visible sky involves the atmosphere, the scattering of\s+light, clouds and the appearance of celestial bodies\./,
        "The visible sky involves the atmosphere, light scattering, clouds and the appearance of celestial bodies. The stratosphere and ionosphere are different atmospheric regions. Artificial satellites generally orbit in space around Earth.");
  }
  return html;
}

function localizeText(html, zh, parallel) {
  const replacements = [...(zh ? chinese : english)].sort((a, b) => b[0].length - a[0].length);
  return html.replace(/>([^<>]+)</g, (_, source) => {
    const normalized = source.trim().replace(/\s+/g, " ");
    let text = normalized;
    const whole = replacements.find(([key]) => key === text);
    if (whole) text = whole[1];
    else if (parallel && text.includes(" · ")) {
      const sides = text.split(" · ");
      const [left, right] = sides;
      if (sides.length === 2 && /[A-Za-z]/.test(left) && /\p{Script=Han}/u.test(right) &&
        (/^[“「\p{Script=Han}]/u.test(right) || (right.match(/\p{Script=Han}/gu) || []).length >= 4)) {
        text = zh ? right : left;
      }
    } else if (/^[\p{Script=Han}]/u.test(text) && / · [A-Z][a-z]/.test(text) &&
      /(?:Author’s Chinese Text|Selected Qian text)$/.test(text)) {
      text = (zh ? text.split(" · ")[0] : text.split(" · ").at(-1));
    }
    for (const [key, value] of replacements) {
      if (key !== normalized && (key.length > 9 || /\p{Script=Han}{4}/u.test(key) || text.startsWith(key))) text = text.replaceAll(key, value);
    }
    if (zh) text = text.replace(flags, word => grades[word]);
    return text === normalized ? ">" + source + "<" :
      ">" + (source.match(/^\s*/)?.[0] || "") + text + (source.match(/\s*$/)?.[0] || "") + "<";
  });
}

function preserveLiterature(body, zh) {
  return body.replace(/<div class="pair">\s*<div lang="zh-Hant">([\s\S]*?)<\/div>\s*<div>([\s\S]*?)<\/div>\s*<\/div>/g,
    (_, original, translated) => {
      if (!zh) return '<div lang="en">' + translated + "</div>";
      const simple = original.replace(/<p class="label">[^<]*<\/p>/, '<p class="label">作者原文 · 简体字转写</p>')
        .replace(/<p>([^<]*)<\/p>/g, (markup, paragraph) => hans.has(paragraph.trim()) ? "<p>" + hans.get(paragraph.trim()) + "</p>" : markup);
      return '<div lang="zh-Hans">' + simple + "</div>";
    });
}

const sourceScope = {
  en: "Merriam-Webster and American Heritage document Old Norse ‘cloud’ and the English word history. The summaries do not date the order of the Middle English senses. American Heritage’s COVER is a reconstruction. CNRTL covers French ciel separately. Han Dian supplies online senses and controls, and CUHK supplies one account of the early forms of 天. The classical texts document wording and imagery. Print editions and exact pages remain pending. These sources do not establish cross-language cognacy.",
  "zh-Hans": "韦氏与《美国传统词典》提供古诺尔斯语“云”义和英语词史。摘要不能确定中古英语各义的先后。《美国传统词典》的 COVER（覆盖）是重构义。CNRTL 单独说明法语 ciel 的词源。汉典提供线上义项与对照项，香港中文大学字库提供“天”早期字形的一种解释。古典文本仅供核对措辞和意象。纸本版次与准确页码仍待核。这些出处不确立跨语言同源关系。",
};

function nameFreezeSources(body, zh) {
  const titles = new Map([
    ["indoeurop.html", zh ? "《美国传统词典》：印欧语词根附录" : "American Heritage: Indo-European roots appendix"],
    ["sky", zh ? "韦氏词典：sky" : "Merriam-Webster: sky"],
    ["search.html?q=sky", zh ? "《美国传统词典》：sky" : "American Heritage: sky"],
  ]);
  return body.replace(/Approved Freeze source · ([^<]+)(?=<\/a>)/g, (_, entry) =>
    titles.get(entry) ?? (zh ? "汉典：" : "Han Dian: ") + entry);
}

function updateReaderSources(body, locale) {
  const zh = locale === "zh-Hans";
  const qian = "https://zh.wikisource.org/wiki/%E5%91%A8%E6%98%93/%E4%B9%BE";
  const jin = "https://zh.wikisource.org/zh-hans/%E6%99%89%E6%9B%B8_%28%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC%29/%E5%8D%B7011";
  const jinLabel = zh ? "维基文库：《晋书·天文志》引周髀家说" : "Wikisource: Book of Jin, Treatise on Astronomy, quoting the Zhoubi school";
  return body
    .replace(/href="https:\/\/ctext\.org\/book-of-changes\/qian">[^<]+<\/a>[^<]*/,
      'href="' + qian + '">' + (zh ? "维基文库：《周易·乾》</a>（线上转录）。" : "Wikisource: Zhouyi, Qian</a> (online transcription)."))
    .replace(/href="https:\/\/ctext\.org\/dictionary\.pl\?char=%E5%91%A8%E9%AB%80&amp;if=en">[^<]+<\/a>(?: — (?:Gaitian wording and transmission context\.|盖天说用语及传承语境。))?/g,
      'href="' + jin + '">' + jinLabel + "</a>")
    .replace('<ul class="source-list">', '<p data-sky-source-scope>' + sourceScope[locale] + '</p><ul class="source-list">');
}

export function skyWordEdition(archive) {
  const sourceIds = [...archive.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  if (!sourceIds.includes("archive-evidence") || !archive.includes("SKY-08")) throw new Error("SKY archive structure changed");
  return ["en", "zh-Hans"].map(locale => {
    const zh = locale === "zh-Hans";
    let body = preserveLiterature(archive, zh);
    body = nameFreezeSources(selectParallel(body, zh), zh).replace("<h1>SKY</h1>", "");
    const prior = body.indexOf('<header class="hero sky-hero">');
    if (prior < 0) throw new Error("SKY historical edition missing");
    body = (localizeText(body.slice(0, prior), zh, false) +
      localizeText(body.slice(prior), zh, true)).replace(/(<\/?)(h[2-4])\b/g, (_, prefix, heading) => prefix + "h" + (Number(heading[1]) + 1));
    body = updateReaderSources(body, locale);
    for (const id of sourceIds) {
      const localId = "reading-" + locale + "-" + id;
      body = body.replaceAll('id="' + id + '"', 'id="' + localId + '"')
        .replaceAll('href="#' + id + '"', 'href="#' + localId + '"')
        .replaceAll('aria-labelledby="' + id + '"', 'aria-labelledby="' + localId + '"');
    }
    return '<div class="reader-word-full" data-reader-copy lang="' + locale + '"><h2>' +
      (zh ? "SKY 词条阅读版" : "SKY reading edition") + "</h2><p>" +
      (zh ? "简体中文阅读版。经典引文和来源题名保留原文；历史版本保留当时的状态。" :
        "English reading edition. Classical quotations and source titles retain their original wording. Historical versions retain their recorded status.") +
      '</p>' + body + '<p><a href="#word-source-archive">' +
      (zh ? "查看存档词条原文" : "View the original archived entry") + "</a></p></div>";
  }).join("\n");
}
