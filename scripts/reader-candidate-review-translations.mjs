// Exact keys preserve the scoped senses and limitations of Package F.
export const candidateReviewTranslations = new Map([
  ["temporal duration, sequence, or a point in time", "时间持续、先后顺序或某一时点"],
  ["noun", "名词"],
  ["A cross-language lexical candidate for the selected sense only; not evidence of shared etymology or universal semantic identity.", "仅限所选义项的跨语言词汇候选。此项不构成共同词源或普遍语义等同的证据。"],
  ["physical or conceptual extent in which position can be described", "可描述位置的实体或概念范围"],
  ["what a word, sign, or expression conveys", "词、符号或表达所传达的内容"],
  ["the spatial relation of being within a boundary", "位于某一边界内的空间关系"],
  ["information or understanding acquired through learning or experience", "通过学习或经验取得的信息或理解"],
  ["change position or cause a change of position", "改变位置，或使某物改变位置"],
  ["verb", "动词"],
  ["become or make different; a resulting difference", "变得不同或使其不同，以及由此产生的差异"],
  ["verb and noun in baseline", "基线含动词和名词"],
  ["have objective reality or being", "具有客观实在性或存在"],
  ["toward or at a higher position", "朝向或处于较高位置"],
  ["adverb/preposition/adjective", "副词／介词／形容词"],
  ["toward or at a lower position", "朝向或处于较低位置"],
  ["a line or limit separating areas, states, or categories", "分隔区域、状态或类别的线或界限"],
  ["in or into an interior area", "处于或进入内部区域"],
  ["preposition/adverb/noun/adjective", "介词／副词／名词／形容词"],
  ["beyond or not within a boundary", "超出边界或不在边界内"],
  ["a place, person, or thing from which something originates", "某事物起源于某个地点、人物或事物"],
  ["a route or way along which movement occurs", "移动所沿的路线或道路"],
  ["an intended result or a destination in a movement schema", "预期结果，或运动图式中的目的地"],
  ["put something over another thing; an object placed over it", "把某物盖在另一物上，以及盖在其上的物体"],
  ["the course toward which something moves or faces", "事物移动或朝向的方位"],
  ["the process or product of expressing content in another language", "用另一种语言表达内容的过程或产物"],
  ["Translations vary by part of speech, collocation, register, and context; the listed forms are not interchangeable in every sentence.", "译法随词性、搭配、语域及语境而异。所列词形只能在部分句子中互换。"],
  ["No cited source supports a common etymology or general phonetic law across English, Chinese, and French.", "所引资料均未给出支持英语、中文和法语共同词源或普适语音规律的证据。"],
  ["supported", "有依据支持"],
  ["Bilingual dictionary evidence supports at least part of the selected lexical comparison.", "双语词典证据至少支持所选词汇比较的一部分。"],
  ["Lexical equivalence is not cognacy. No historical transmission chain or comparative-etymological evidence was found or claimed.", "词义对应与同源关系是不同概念。未发现或主张存在历史传播链或比较词源证据。"],
  ["not_assessed", "未评估"],
  ["No phonetic evidence is used for this candidate.", "此候选未使用语音证据。"],
  ["Surface resemblance, if any, must not affect review status without a separately documented phonetic analysis.", "即使表面相似，也需有单独记录的语音分析，方可影响审核状态。"],
  ["No independent cognitive evidence is recorded.", "未记录独立的认知证据。"],
  ["Project framework text is not independent empirical cognitive evidence.", "项目框架文本不构成独立的实证认知证据。"],
  ["not_supported", "缺乏支持"],
  ["No speculative association is required for the ordinary lexical comparison.", "常用词义的比较无需引入推测关联。"],
  ["Any broader sound-symbolic, universal, metaphorical, or shared-origin claim remains unsupported.", "更广泛的语音象征、普遍性、隐喻或共同起源主张均尚无支持。"],
  ["partial", "部分支持"],
  ["The project source places the concept in an internal semantic framework.", "项目资料将这一概念置于内部语义框架中。"],
  ["Confirm all three source locators open and match the recorded headword/sense.", "确认三项来源均可从标明的出处打开，且与所记录的词头和义项相符。"],
  ["Confirm part of speech and split the record if forms cross grammatical categories.", "核对词性。若词形涉及不同语法类别，应拆分记录。"],
  ["Confirm Chinese and French forms with context-sensitive examples.", "用符合语境的例句核对中文及法语词形。"],
  ["Review counterexamples, uncertainty, and conflicting evidence without deleting them.", "审查并保留反例、不确定性和冲突证据。"],
  ["Confirm the evidence-track labels and non-cognacy boundary.", "核对证据轨道标签及未主张同源的边界。"],
  ["Record a signed decision: reviewed, rejected, or needs_evidence.", "记录已签署的决定：已审核、已驳回或需要证据。"],
]);

const sourcePhrases = new Map([
  ["project-primary-source", "项目原始资料"],
  ["authoritative-bilingual-dictionary", "权威双语词典"],
  ["document-level occurrence", "文件层面的出现位置"],
  ["headword, part-of-speech label, sense divisions, translations, and examples", "词头、词性标注、义项划分、译法及例句"],
  ["definition", "定义"], ["containment", "容纳"], ["operations", "操作"],
  ["direction", "方向"], ["boundary", "边界"], ["movement", "移动"], ["sky-case", "Sky 案例"],
  ["Package E baseline commit 1a06dfd", "E 包基线提交 1a06dfd"],
  ["live web edition; no stable release number displayed", "在线版，页面未显示固定版本号"],
  ["The project source contains the concept or protocol role from which Package E extracted this candidate.", "项目资料记载了 E 包提取该候选时依据的概念或协议角色。"],
  ["candidate inclusion in this fixed 19-record review queue", "将候选纳入此固定的 19 条记录审核队列"],
  ["project-internal semantic context", "项目内的语义语境"],
  ["ordinary lexical comparison for the selected sense", "所选义项的常用词义比较"],
  ["external lexical equivalence", "外部词汇等同关系"],
  ["shared etymology", "共同词源"],
  ["phonetic correspondence", "语音对应"],
  ["publication readiness", "是否具备发布条件"],
  ["common origin, borrowing, or regular sound correspondence", "共同起源、借词或规律语音对应"],
  ["the Unilanguage protocol mapping level", "Unilanguage 协议的映射层级"],
  ["The Chinese containment page supports control/limitation senses, not the proposed spatial relation; the French contain page concerns the verb contenir.", "中文 containment 页面支持控制或限制义，拟议空间关系尚无支持。法语 contain 页面涉及动词 contenir。"],
  ["candidate", "候选"], ["needs evidence", "需要证据"],
  ["high", "高"], ["medium", "中"], ["low", "低"],
]);
for (const [source, translation] of sourcePhrases) candidateReviewTranslations.set(source, translation);

export function translateCandidateSource(source) {
  const locator = /^headword “(.+)”; reviewer-selected sense: (.+)$/.exec(source);
  if (locator) {
    const sense = candidateReviewTranslations.get(locator[2]);
    if (sense) return "词头「" + locator[1] + "」，审核所选义项：" + sense;
  }

  const forms = /^The page permits verification of the (.+) headword, sense boundaries, and candidate (Mandarin Chinese|French) rendering “(.+)”\.$/.exec(source);
  if (forms) {
    const part = candidateReviewTranslations.get(forms[1]);
    if (part) return "可从该页核验词头（" + part + "）、义项范围及" +
      (forms[2] === "French" ? "法语" : "普通话") + "候选译法「" + forms[3] + "」。";
  }

  const supported = /^(Mandarin Chinese|French) candidate form\(s\): (.+)$/.exec(source);
  if (supported) return (supported[1] === "French" ? "法语" : "普通话") + "候选词形：" + supported[2];

  const limit = /^The page does not establish unrestricted equivalence across every sense of “(.+)”\.$/.exec(source);
  if (limit) return "该页不足以确立「" + limit[1] + "」的所有义项均可无条件等同。";
  return candidateReviewTranslations.get(source);
}
