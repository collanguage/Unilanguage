import { marchandChinese, marchandEnglish } from "./reader-marchand-word-phrases.mjs";
import { montrerChinese, montrerEnglish } from "./reader-montrer-word-phrases.mjs";
// Preserve the order and markup of the frozen chapter. This overlay translates
// its prose and assessments without editing the source record.
const chinese = [
  ["Language Book · Focused Lexical Review", "语言书 · 专项词汇审核"],
  ["Literary Introduction / Author Observation（作者原始观察）", "文学导入／作者原始观察"],
  ["Basic Meaning（基本词义）", "基本词义"],
  ["Multilingual Mapping（多语言对应）", "多语言对应"],
  ["Etymology（词源）", "词源"],
  ["Multidimensional Mapping（多维映射）", "多维映射"],
  ["Mapping Justification（映射论证）", "映射论证"],
  ["Protocol References（协议依据）", "协议依据"],
  ["Translation Protocol（UTP）", "翻译协议"],
  ["Examples（例句）", "例句"],
  ["Community（社区共创）", "社区共创"],
  ["Original observation · 原始观察（不是已核词源）", "作者原始观察（未核为词源）"],
  ["Retained as research provenance. No literary work is added here.", "保留为研究出处，本处未新增文学作品。"],
  ["Standard Translation:", "通用译义："],
  ["a religious community, especially of women, or its residence", "宗教团体，尤指女性宗教团体，或其居所"],
  ["Lexical identity: English convent.", "词汇身份：英语 convent。"],
  ["Context determines the translation; this is not a historical cognacy claim.", "译法依语境，未提出历史同源主张。"],
  ["Historical stages / 完整历史基础", "历史阶段／完整历史基础"],
  ["Latin; Classical Latin; exact first attestation not frozen. COME TOGETHER / MEET.", "拉丁语；古典拉丁语。具体最早书证尚未冻结。聚到一起／会面。"],
  ["Latin; Classical Latin. ASSEMBLY / GATHERING.", "拉丁语；古典拉丁语。集会／聚集。"],
  ["Ecclesiastical / Medieval Latin; Christian and Medieval Latin. RELIGIOUS COMMUNITY / ITS DWELLING.", "教会／中世纪拉丁语；基督教及中世纪拉丁语。宗教团体／其居所。"],
  [" (via Anglo-French; Middle English covent)", "（经盎格鲁法语；中古英语 covent）"],
  ["English; Middle English from 13th century → present. COMMUNITY / HOUSE OF A RELIGIOUS ORDER, especially nuns.", "英语；自 13 世纪中古英语至今。修会团体／会院，尤指修女。"],
  ["Evidence: mediated; attested.", "证据：经间接来源查阅，有书证。"],
  ["Chinese Mapping: Not selected.", "中文映射：未选定。"],
  ["This is a valid research state. The following semantic comparisons are not selected Featured mappings.", "待定是有效的研究状态。下列语义比较尚未选为精选映射。"],
  ["ASSEMBLY / GATHERING", "集会／聚集"],
  ["Latin · Classical Latin", "拉丁语 · 古典拉丁语"],
  ["Stage candidate:", "阶段候选："],
  ["Semantic: direct · Phonetic: not_evaluated", "语义：直接 · 语音：未评估"],
  ["Semantic shortlist only; Featured remains Pending.", "仅列入语义候选短名单；精选映射仍待定。"],
  ["Research / Evidence · 研究与证据", "研究与证据"],
  ["Meaning first. Consonant-group hit ≠ evidence score.", "先定语义。辅音组匹配与证据评分分别记录。"],
  ["Modern Chinese senses: mediated online evidence. Mainland print editions/pages and earliest attestations: Pending. Historical pronunciation: Pending where no source transcription is recorded.", "现代中文义项采用间接在线证据。中国大陆纸本版次、页码及最早书证待核。缺少来源转写时，历史读音待核。"],
  ["Research / Evidence — candidates, controls and counterexamples", "研究与证据 — 候选、对照及反例"],
  ["Chinese reading", "中文读音"], ["Stage / sense", "阶段／义项"], ["Role / decision", "角色／决定"],
  ["Semantic fit", "语义契合度"], ["Phonetic fit", "语音契合度"], ["Limits", "限制"],
  ["candidate / shortlisted", "候选／入围"], ["candidate / reserved", "候选／保留"],
  ["sound_control / rejected", "语音对照／已驳回"], ["meaning_control / reserved", "语义对照／保留"],
  ["direct —", "直接 —"], ["partial —", "部分 —"], ["mismatch —", "不匹配 —"], ["not_evaluated —", "未评估 —"],
  ["Historical Latin pronunciation Pending; modern English convent /k/ and Mandarin h /x/ differ in manner; remaining syllables do not align.", "拉丁语历史读音待核。现代英语 convent 的 /k/ 与普通话 h /x/ 的发音方式不同，其余音节也不对应。"],
  ["Modern j /tɕ/ differs from convent /k/; rounded Mandarin vowel and English vowels differ; no whole-form similarity.", "现代普通话 j /tɕ/ 与 convent 的 /k/ 不同，普通话圆唇元音与英语元音也不同，整体形式无相似性。"],
  ["Modern h /x/ vs /k/ is only a group feature, not a phonetic match; no remaining segment alignment.", "现代 h /x/ 与 /k/ 仅具有分组特征，并无语音匹配，其余音段也不对应。"],
  ["Modern /kʰ/ and /k/ plus nasal ending give limited surface interest; convent has an extra syllable; no Latin assessment.", "现代 /kʰ/ 与 /k/ 及鼻音结尾有有限的表面比较价值。convent 多一个音节；未评估拉丁语。"],
  ["Four Mandarin syllables versus two English syllables; no systematic alignment.", "普通话四个音节，英语两个音节，无系统对应。"],
  [" Historical IPA and Chinese diachronic attestation not invented.", " 不补写无依据的历史国际音标或汉语历时书证。"],
  ["Focused review 2026-09-20: specific online entry/history; some CNRTL history retrieved through indexed entry text. No fabricated historical IPA.", "2026-09-20 专项核查：具体在线条目及词史。部分 CNRTL 词史经索引条目文本查阅；不编造历史国际音标。"],
  ["Final Tier D Batch 1 — focused Discovery and editorial freeze — Codex delegated review; approved conditional implementation scope, not independent historical proof.", "最终 D 层第 1 批 — 专项发现与编辑冻结。Codex 受托审核，获批范围限于有条件实施，不构成独立历史证据。"],
  ["Modern reading and scoped sense; mediated online reference. Printed Mainland edition/page and earliest attestation Pending; excludes 國語辭典 section.", "现代读音及限定词义；通过在线来源间接查阅。中国大陆纸本版次、页码和最早书证待核；不采用「國語辭典」栏目。"],
  ["Editorial semantic control:", "编辑语义对照："],
  ["Transparent standard-translation/compositional control; dedicated printed entry Pending.", "明确的通用译义／组合语义对照；专门纸本条目待核。"],
  ["Full record and original research archive", "完整记录及原始研究存档"],
  ["Focused Discovery / Freeze", "专项发现／冻结记录"],
  ["Mapping Framework", "多维映射框架"], ["Sound Protocol", "声音协议"],
  ["Candidate generation is not historical proof.", "产生候选不能单独证明历史关系。"],
  ["Translate the actual modern sense first:", "优先翻译实际现代义项："],
  ["Historical-stage comparisons and rejected observations must not replace the normal translation.", "历史阶段比较与已驳回的观察不能替代通用译法。"],
  ["Editorial illustration, not a historical attestation.", "编辑示例，不作历史书证。"],
  ["Future contributions may supply a precise printed dictionary entry or independently supported sound comparison. Pending is not permission to invent evidence.", "欢迎提供准确的纸本词典条目或有独立根据的语音比较。待核证据须核验后才能确认。"],
  ["← Back to Language Book", "← 返回语言书"],
  ["Featured Mapping: Pending", "精选映射：待定"], ["Historical Relation: Not claimed", "历史关系：未提出主张"],
];

const english = [
  ["convent 与 convention 共享 convenire 来源，但 conventio 是独立分支；“习俗从修道院而来”被拒绝。会／聚只比较历史 ASSEMBLY，不能替代现代修道院义。", "convent and convention share convenire as a source, with conventio in a separate branch. The proposed derivation of ‘custom’ from ‘convent’ was rejected. 会 and 聚 are compared only with historical ASSEMBLY and cannot replace the modern convent sense."],
  ["大陆大型纸本辞书的具体版本、页码、原始书证及历史音值未取得，保持 Pending。汉典基本/详细解释只作为在线转引，不冒充纸本核验；不采用其台湾国语辞典栏目。", "Exact editions, pages, original attestations and historical sound values in major Mainland print dictionaries remain pending. Zdic’s basic and detailed explanations are mediated online sources, with print verification still pending. Its Taiwan 國語辭典 section is excluded."],
  ["会合义，不取 kuài 会计；泛集会不是女修道院", "Limited to meeting together, excluding kuài as in 会计. A general assembly is distinct from a convent."],
  ["行为与聚集结果须区分；不是宗教机构名", "Distinguish gathering as an action from its result. This is not a name for a religious institution."],
  ["不取 gě 容量单位；物体合并不必是人的集会", "Excludes the capacity unit gě. Joining objects need not involve an assembly of people."],
  ["闭居或受困不能证明 ASSEMBLY", "Seclusion or confinement supplies no evidence for ASSEMBLY."],
  ["现代语义强；相对一般 ASSEMBLY 过窄，不可倒推", "Strong modern semantic fit. Too narrow for general ASSEMBLY and cannot be projected backwards."],
  ["聚集；会合；集会", "gathering; meeting; assembly"], ["聚集；集合", "gathering; coming together"],
  ["合拢；聚合", "closing together; joining"], ["困住；困难", "trapped; difficulty"], ["宗教团体的居所", "residence of a religious community"],
];

const records = {
  convent: { title: "CONVENT", source: "convent，convention。习俗从修道院而来？",
    observation: "convent, convention. Did custom come from convents?",
    examples: ["She lives in a convent.", "她住在一所修道院。"],
    gloss: "修道院／女修道院", englishGloss: "convent or nunnery",
    extraChinese: [], extraEnglish: [] },
  montrer: { title: "MONTRER", source: "montrer显示，monitor监视器。",
    observation: "montrer, to show; monitor, a monitoring device.",
    examples: ["Montrez-moi le chemin.", "请给我指路。"],
    gloss: "显示／展示／指出（依语境）", englishGloss: "show, display or point out, according to context",
    extraChinese: montrerChinese, extraEnglish: montrerEnglish, exampleLanguage: "fr", exampleEnglish: "Show me the way." },
  marchand: { title: "MARCHAND", source: "marchand商人，march行走。",
    observation: "marchand, merchant; march, walking.",
    examples: ["Un marchand de fruits.", "一位水果商贩。"],
    gloss: "商人／商贩", englishGloss: "merchant or trader",
    extraChinese: marchandChinese, extraEnglish: marchandEnglish, exampleLanguage: "fr", exampleEnglish: "A fruit merchant." },
};

export function focusedWordEdition(archive, slug) {
  const entry = records[slug];
  const [example, exampleZh] = entry.examples;
  return ["en", "zh-Hans"].map(locale => {
    const zh = locale === "zh-Hans";
    let html = archive.replace("<h1>" + entry.title + "</h1>", "")
      .replace(/<h2>([①-⑩]) ([^<]+)<\/h2>/g, (_, number, name) =>
        "<h3>" + number + " " + name + "</h3>")
      .replace(/<h3>([^<]+ · [^<]+)<\/h3>/g, "<h4>$1</h4>")
      .replaceAll('id="research-evidence"', 'id="reading-' + locale + '-research-evidence" data-reader-fragment-source')
      .replaceAll('href="#research-evidence"', 'href="#reading-' + locale + '-research-evidence"');
    const shared = zh ? chinese : english;
    const extra = zh ? entry.extraChinese : entry.extraEnglish;
    for (const [source, translation] of [...extra, ...shared.filter(([key]) => html.includes(key))]) {
      html = html.replaceAll(source, () => translation);
    }
    const exampleMarkup = '<p lang="' + (entry.exampleLanguage || "en") + '">' + example + "</p>";
    html = html.replace("<p>" + entry.source + "</p>",
      '<p lang="zh-Hans">' + entry.source + '</p>' + (zh ? "" : "<p>Translation: " + entry.observation + "</p>"))
      .replace("<p>" + example + "</p><p>" + exampleZh + "</p>",
        zh ? '<p>' + exampleZh + '</p>' + exampleMarkup :
          exampleMarkup + '<p lang="zh-Hans">' + exampleZh + '</p>' +
          (entry.exampleEnglish ? "<p>English translation: " + entry.exampleEnglish + "</p>" : ""));
    if (!zh) html = html.replace(/(<h3>[①-⑩] [^<]+)（[^<]+）(<\/h3>)/g, "$1$2")
      .replace("Original observation · 原始观察（不是已核词源）", "Original observation (etymology unverified)")
      .replace("Historical stages / 完整历史基础", "Historical stages")
      .replaceAll("Research / Evidence · 研究与证据", "Research and evidence")
      .replaceAll(entry.gloss, '<span lang="zh-Hans">' + entry.gloss + "</span> (" + entry.englishGloss + ")");
    return '<article class="reader-word-full" data-reader-copy lang="' + locale + '"><h2>' +
      entry.title + (zh ? " 词条正文" : " full entry") + "</h2><p>" +
      (zh ? "简体中文阅读版。原始研究、出处及作者观察仍可展开查看。"
        : "English reading edition. The original research, sources and author observation remain available.") +
      "</p>" + html + '<p><a href="#word-source-archive">' +
      (zh ? "查看存档词条原文" : "View the original archived entry") + "</a></p></article>";
  }).join("\n");
}
