import { readFileSync } from "node:fs";

// Exact publication-side translations for the visible fields of all 54 active
// production candidates. Word forms, provenance locators, and IDs stay exact.
const toChinese = [
  ["No verbatim author observation in inventory; do not attribute imported extraction to Jinkai Liu", "存量资料未收录作者的逐字观察原文，不应将导入摘录归于 Jinkai Liu。"],
  ["No Featured; per-candidate values preserved", "未选定精选映射，各候选原有值均保留。"],
  ["See independent candidate evaluations", "参见各候选的独立评估。"],
  ["unknown provenance", "来源不详"],
  ["English primary; French cognate/borrowing source recorded separately", "以英语为主；法语同源或借词来源另记。"],
  ["Retain frozen sense boundaries and candidates; no new Featured or evidence promotion.", "保留冻结的义项边界与候选；未新增精选映射，亦未上调证据。"],
  ["Cultural / Structural Research Object", "文化／结构研究对象"],
  ["Cultural / Structural Research Object. No writing-system origin proof, no all-writing-from-trigrams claim, no cross-civilization historical evidence.", "文化／结构研究对象。未证明文字系统的起源，未主张所有文字源自卦象，亦无跨文明历史证据。"],
  ["Chinese Cultural / Mythological Observation", "中国文化／神话观察"],
  ["Chinese Cultural / Mythological Observation. Traditional textual/iconographic account is not biological/historical fact; no proof of cross-civilization contact or linguistic common origin. Underlying image evidence Pending.", "中国文化／神话观察。传统文字或图像记述与生物学或历史事实分别看待。未证明跨文明接触或语言共同起源，底层图像证据待核。"],
  ["Limited Structural-Semantic Candidate", "有限范围的结构—语义候选"],
  ["shape / external form only; excludes être en forme and other senses; Semantic Fit High; Phonetic Fit Low.", "仅限形状／外形义，排除 être en forme 等其他义项。语义契合度高，语音契合度低。"],
  ["intermediary / connecting structure only; matchmaker is not directly equivalent to mass media; Semantic Fit Medium–High; Phonetic Fit Low.", "仅限中介／连接结构义。matchmaker 与 mass media 无直接等同关系。语义契合度中高，语音契合度低。"],
  ["Sense-specific semantic comparisons only; no Featured selected or evidence promotion.", "仅限指定义项的语义比较；未选定精选映射，亦未上调证据。"],
  ["Suitability / fitting-together comparison. Latin assembly and Chinese 聚合 are separately labelled polysemy comparison, not shared evolution or whole-word equivalence.", "比较适合／契合义。拉丁语的组装义与中文「聚合」另标为多义比较，未主张共同演变或整个词等同。"],
  ["identify a previously known entity / acknowledge; excludes unrestricted specialized constructions", "识别先前已知的实体／承认；排除未经限定的专门构式。"],
  ["Named Mainland print dictionary entries remain Pending. Nuclear containment structure, plasma confinement and political-policy detail excluded from this intake, not unresolved blockers for the selected general sense.", "中国大陆指定纸本词典条目仍待核。核安全壳结构、等离子体约束和政治政策细节不在本次受理范围，所选常用义无须等待这些内容。"],
  ["Mainland print entry references Pending; deeper reconstruction not needed for this selected modern sense. L→光 remains Untested outside the accepted lexical claim; LIGHT literary layer supplies no evidence.", "中国大陆纸本条目引用待核，所选现代义无需更深层重构。L→光仍未检验，超出已受理的词汇主张；LIGHT 的文学层不提供证据。"],
  ["Chinese historical dating not established; retain modern comparison only.", "中文历史年代尚未确立，仅保留现代用法比较。"],
  ["Article a/an and pronoun histories are outside this item; no automatic transfer from legacy A.", "冠词 a/an 和代词历史不在本项范围，既有 A 词条的标注不自动沿用。"],
  ["French/English records may later be split by lexical identity; keep English primary and French source/comparison explicit.", "法语和英语记录以后可按词汇身份拆分；当前以英语为主，并明确列出法语来源和比较。"],
  ["Do not adjudicate reserved MAD target; its appearance in raw wording is not a historical edge.", "保留的 MAD 目标尚未裁定；原始措辞中出现它不构成历史关系。"],
  ["Original note wording preserved; no new pre-AI target eligibility decision.", "保留原笔记措辞；未对 AI 介入前目标的资格作出新决定。"],
  ["Earliest Chinese metaphor dates not verified; no diachronic Chinese claim.", "中文隐喻最早年代未核验；未提出中文历时主张。"],
  ["L hypothesis remains Untested; no new experiment.", "L 假说仍未检验；未运行新实验。"],
  ["Chinese metaphor chronology and print entries Pending.", "中文隐喻的年代序列及纸本条目待核。"],
  ["Exact literary source is not present in this selected intake record; do not import or invent a poem.", "此次选定的受理记录未载明确切文学出处；不引入或编造诗作。"],
  ["Historical Chinese 怜爱 sense citation needs Mainland edition verification.", "中文「怜爱」历史义项的引文需核验中国大陆版次。"],
  ["Original authorship remains unknown; no attribution update proposed", "原作者仍不明；未提出更新署名。"],
  ["OE verb to noun derivation details beyond cited entry remain Pending.", "所引条目以外的古英语动词派生名词细节仍待核。"],
  ["Imported pie_del_1 label not independently deep-etymology verified; retained as imported grouping, not active PIE claim。", "导入的 pie_del_1 标签未获独立的深层词源核验。保留为导入分组，当前不提出原始印欧语主张。"],
  ["Original authorship unknown; no provenance upgrade", "原作者不明；来源状态未提升。"],
  ["No historical Chinese pronunciation reconstruction attempted", "未尝试重构汉语历史读音。"],
  ["Mainland large paper-dictionary exact entries / editions / pages: Pending; online evidence is not paper verification.", "中国大陆大型纸本辞书的具体条目、版次及页码待核。在线资料不能替代纸本核验。"],
  ["Formation dating / underlying textual or iconographic edition: Pending as scoped in frozen research section.", "形成时间及所依据的文字或图像版本待核，范围见冻结研究部分。"],
  ["Online lexical leads; exact large paper dictionary entry/edition/page Pending. Zdic aggregates multiple sources and is not proof of Mainland paper verification.", "已有在线词汇线索，大型纸本辞书的具体条目、版次及页码待核。汉典汇集多种来源，不能据此认定已核验中国大陆纸本。"],
  ["Chinese exact print edition/page and textual variants Pending; digital transcriptions only", "中文资料的具体纸本版次、页码及异文待核，目前仅有数字转录。"],
  ["Old Chinese reconstruction and period-aligned phonetic comparison Pending", "上古汉语重构及按时段对齐的语音比较待核。"],
  ["Dated Chinese semantic-development links Pending; no shared chronology claimed", "带有明确日期的中文语义发展关系待核；未主张共享年代序列。"],
  ["author_is_fact: false", "作者观察不计作事实"],
  ["literary_is_etymology: false", "文学材料不计作词源证据"],
  ["cultural_is_etymology: false", "文化材料不计作词源证据"],
  ["phonetics_is_common_origin: false", "语音相似不计作共同起源的证据"],
  ["structural_is_common_origin: false", "结构相似不计作共同起源的证据"],
  ["pending_promoted: false", "待核证据未上调"],
  ["Mainland-first access via 汉典 does not make embedded dictionary transcriptions independently checked Mainland print evidence.", "优先通过汉典查阅中国大陆资料，其中的辞书转录仍需独立核验纸本。"],
  ["Every Old Chinese reconstruction remains Pending; fanqie/rhyme labels are documentary leads, not reconstructed IPA.", "上古汉语重构均待核。反切及韵部标注属于文献线索，不作为重构的国际音标。"],
  ["Phonetic expansion was not run as a systematic retrieval experiment in this bounded depth run. Do not report zero retained as experimental efficacy.", "本轮限定深度研究未执行系统检索式语音扩展。保留项为零不能报告为实验有效性结果。"],
  ["Featured proposals are new editorial recommendations, not automatically inherited or approved.", "精选提案属于新的编辑建议，不会自动沿用或获批。"],
];
const both = [
  ["古英语具体文本日期及大陆纸本书证；不影响限定现代语义proposal", "Specific Old English text dates and Mainland print attestations are pending. The bounded modern semantic proposal is unaffected.", "古英语具体文本日期和中国大陆纸本书证待核；不影响限定的现代语义提案。"],
  ["具体古汉语动的感情义首证与大陆纸本定位；本proposal仅使用已见现代双义", "The earliest Classical Chinese affective sense of 动 and its Mainland print location are pending. This proposal uses only the two observed modern senses.", "古汉语「动」的感情义首证及其中国大陆纸本出处待核。本提案仅依据已见的两个现代义项。"],
  ["中文双义年代序列Pending；不要求它与欧洲历史同步", "The chronology of the two Chinese senses is pending. It need not synchronize with European history.", "两个中文义项的年代序列待核，不要求与欧洲历史同步。"],
  ["更深bodina/Gaulish来源仍不确定；大陆纸本田界书证Pending", "The deeper bodina / Gaulish origin remains uncertain. Mainland print attestation for the field-boundary sense is pending.", "更深层的 bodina／高卢语来源仍不确定，中国大陆纸本「田界」义书证待核。"],
  ["抽象path首次年代；更深词源；计算机/数学分支不纳入本freeze", "First dating of abstract path and deeper etymology remain pending. Computing and mathematics branches are outside this freeze.", "抽象义 path 的首见年代和深层词源待核。计算机及数学分支不在本次冻结范围。"],
  ["Pending：本轮未取得《现代汉语词典》《新华字典》《汉语大词典》等具体版次条目影印；汉典网络条目不替代纸本核验。", "Pending: no entry scans for specific editions of 《现代汉语词典》, 《新华字典》, 《汉语大词典》 or similar dictionaries were obtained. Zdic online entries do not substitute for print verification.", "待核：未取得《现代汉语词典》《新华字典》《汉语大词典》等指定版次的条目影印。汉典网络条目不替代纸本核验。"],
  ["Pending: 《现代汉语词典》《汉语大词典》《汉语大字典》等具体纸本条目/版本页码未取得；不伪造书证。", "Pending: exact print entries, edition details and pages for 《现代汉语词典》, 《汉语大词典》, 《汉语大字典》 and similar sources were not obtained. No attestation is fabricated.", "待核：未取得《现代汉语词典》《汉语大词典》《汉语大字典》等具体纸本条目、版次或页码。不伪造书证。"],
  ["W形状假说仍不具有实验支持；本条不重跑 Experiment 002。", "The W shape hypothesis still lacks experimental support. Experiment 002 was not rerun for this record.", "W 形状假说仍缺乏实验支持。本条未重跑实验 002。"],
  ["了解的具体词条复核；不扩展到法语第三语言研究。", "Recheck the specific entry for 了解. This scope does not extend to French as a third language.", "「了解」的具体条目待复核。此范围不扩展至法语第三语言研究。"],
  ["存在/有条目正文复读失败；纸本核验Pending。", "Repeat retrieval of the entries for 存在 and 有 failed. Print verification is pending.", "重新获取「存在」和「有」的条目正文失败，纸本核验待完成。"],
  ["不研究与归档CUN的声音串关系。", "The sound-sequence relation to archived CUN is outside scope.", "与归档 CUN 的音串关系不在研究范围。"],
  ["方向/导大型纸本条目Pending；不做全面介词替换规则。", "Large print dictionary entries for 方向 and 导 are pending. No comprehensive preposition-substitution rule is proposed.", "「方向」和「导」的大型纸本辞书条目待核；未提出全面的介词替换规则。"],
  ["本轮确认 translate family；translation 名词独立借入路径只作Pending，不补链。", "The translate family was confirmed in this round. The noun translation’s independent borrowing path remains pending; no link has been added.", "本轮确认 translate 词族；名词 translation 的独立借入路径待核，未补写历史链条。"],
  ["锐/尖/敏/急纸本义项和年代；本轮不复核ACUMEN entry。", "Print senses and dating for 锐, 尖, 敏 and 急 are pending. This round did not recheck ACUMEN.", "「锐」「尖」「敏」「急」的纸本义项及年代待核。本轮未复核 ACUMEN 词条。"],
  ["French最早书证及filamentum构词细节Pending；English及French词身份已确认。", "Earliest French attestation and filamentum’s formation details are pending. The English and French lexical identities are confirmed.", "法语最早书证及 filamentum 的构词细节待核；英语和法语词汇身份已确认。"],
  ["纤维/花丝等专门术语的具体词条另限范围。", "Exact entries for specialist terms such as 纤维 and 花丝 are separately scoped.", "「纤维」「花丝」等专门术语的具体条目另有研究范围。"],
  ["中文空间/时间义共存有在线支持；确切演变先后及纸本Pending。", "Online sources support coexistence of the Chinese spatial and temporal senses. Exact developmental order and print verification remain pending.", "在线资料支持中文空间义和时间义并存。确切演变顺序和纸本核验待定。"],
  ["Pending: 未取得大陆大型纸本辞书具体条目；网上基本/详细解释不冒充纸本核验。", "Pending: exact entries in large Mainland print dictionaries were not obtained. Online basic or detailed definitions are separate from print verification.", "待核：未取得中国大陆大型纸本辞书的具体条目；在线基本或详细义项与纸本核验分别记录。"],
  ["催迫／紧迫 only; excludes squeezing fruit, buttons and crowding", "Limited to pressing or urgency (催迫／紧迫). Excludes squeezing fruit, pressing buttons and crowding.", "仅限「催迫／紧迫」义，排除挤压水果、按按钮和拥挤。"],
];
export const productionTranslations = new Map([
  ...toChinese.map(([en, zh]) => [en, [en, zh]]),
  ...both.map(([source, en, zh]) => [source, [en, zh]]),
]);

const notes = new Map([
  ["Online lexical support; paper Pending", "在线词汇资料有支持；纸本待核"],
  ["Online basic lexical section; paper Pending", "在线基本义项；纸本待核"],
  ["Online basic and verb senses; paper Pending", "在线基本义项及动词义项；纸本待核"],
  ["Online assemble sense; paper Pending", "在线组装义；纸本待核"],
  ["Online fit/assemble senses; paper Pending", "在线契合义与组装义；纸本待核"],
  ["Ordinary usage candidate; direct Mainland entry retrieval Pending", "常用义候选；直接获取中国大陆辞书条目待完成"],
  ["Mainland art practitioner usage supports art scope; dictionary entry Pending", "中国大陆艺术从业者的用法支持艺术领域范围；辞书条目待核"],
  ["Usage proposal; dedicated entry verification Pending", "用法提案；专门条目待核"],
  ["Indexed online entry; repeated full retrieval intermittent, exact paper entry Pending", "已编入在线索引；重复获取全文时断时续，具体纸本条目待核"],
  ["Online literary lexical sense; paper Pending", "在线文学用词释义；纸本待核"],
]);

export function productionFieldTranslation(source) {
  if (productionTranslations.has(source)) return productionTranslations.get(source);
  const note = /^(\p{Script=Han}+): (.+)$/u.exec(source);
  if (!note || !notes.has(note[2])) return null;
  return [source, note[1] + "：" + notes.get(note[2])];
}


const corpus = JSON.parse(readFileSync(new URL("../data/candidates/production-corpus.v0.1.json", import.meta.url), "utf8"));

function displayedList(value) {
  if (Array.isArray(value)) return value;
  if (value && typeof value === "object") return Object.entries(value).map(([key, item]) => key + ": " + JSON.stringify(item));
  return value ? [String(value)] : [];
}

export function productionReaderTranslations(labels) {
  const translations = new Map(labels.map(([en, zh]) => [en, [en, zh]]));
  for (const record of corpus.records) {
    if (record.review_status !== "candidate" || record.publication_status !== "not_published") continue;
    const b = record.baseline_record || {};
    const summary = b.research_record?.featured_summary;
    const fields = [
      b.source_language, b.mapping_type || summary?.type, b.editorial_boundary || summary?.scope,
      b.depth_status, b.phonetic_fit, b.historical_relation, b.provenance || b.author_observation?.status,
      ...displayedList(b.pending || record.blockers), ...displayedList(b.research_record?.evidence_boundaries),
    ];
    for (const field of fields) {
      if (!field || field === "D2" || translations.has(field)) continue;
      const translation = productionFieldTranslation(field);
      if (!translation) throw new Error("Missing production reader translation for " + record.candidate_id + ": " + field);
      translations.set(field, translation);
    }
  }
  return translations;
}
