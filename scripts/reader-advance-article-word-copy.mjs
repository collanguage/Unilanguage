const pairs = text => text.trim().split("\n").map(row => row.split(" | "));
const archivalBaseline = "原有评级、评分、反例及逐项来源见本页各折叠研究章节；本批按已批准 Freeze 校准；旧主张不代表当前证据等级。";
const foundRecords = "下列是已冻结的有限检索记录；历史阶段未冻结音值时，现代参照评分不会转入历史音评分。";

const commonEn = [
  [archivalBaseline, "Original ratings, scores, counterexamples and itemized sources appear in the archived research sections. This batch follows the approved freeze. Earlier claims retain their historical status."],
  [foundRecords, "These are the frozen, bounded search records. Modern reference scores do not carry over to historical stages with unfrozen pronunciations."],
  ...pairs(`
历史阶段、完整候选、控制与校准原因 | Historical stages, complete candidates, controls and calibration reasons
历史阶段、完整候选、反例与Rejected观察 | Historical stages, complete candidates, counterexamples and rejected observations
Discovery候选完整记录 | Complete discovery records
完整结构化研究记录 | Complete structured research record
具体来源 | Itemized source
Featured Mapping is optional. Pending 是有效研究状态，不是页面错误。 | Featured Mapping is optional. Pending is a valid research state.
Featured 是编辑选择，不是证据等级。Historical Relation: Not claimed。 | Featured is an editorial selection with independent evidence grades. Historical Relation: Not claimed.
Research / Evidence · 研究与证据 | Research and evidence
迁移前观察档案（不是当前Featured或词源证据） | Pre-migration observations, separate from current Featured and etymological evidence
原观察档案（不是当前证据） | Original observation archive, separate from current evidence
现代；本轮不据此断定最早书证 | modern; no earliest attestation determined here
未核具体纸本版次、原条和页码 | exact print editions, entries and pages have not been checked
各项独立评级，纸本 Pending。 | Evidence tracks are graded independently; print sources are pending.
`),
];
const commonZh = [
  [archivalBaseline, "原有评级、评分、反例及逐项来源见本页各研究存档。本批按已批准的冻结资料校准；旧主张保留历史身份。"],
  ...pairs(`
Language Book · Author: Jinkai Liu | 语言书 · 作者：Jinkai Liu
Standard Translation: | 通用译义：
Featured Mapping: Pending | 精选映射：待定
Featured Mapping is optional. Pending 是有效研究状态，不是页面错误。 | 精选映射可留空。待定是有效的研究状态。
Featured 是编辑选择，不是证据等级。 | 精选表示编辑选择，证据等级独立记录。
Research / Evidence | 研究与证据
Sources / References | 来源与参考
Sources | 来源
Entry: Reviewed · Publication: Published · Featured: Pending · Evidence: 各项独立评级，纸本 Pending。 | 词条：已审核 · 发布：已发布 · 精选：待定 · 证据分项评级，纸本待核。
Modern Mandarin | 现代普通话
Chinese layer: | 汉语层：
Chinese Mapping: Candidates recorded | 中文映射：已记录候选
Chinese Mapping: Not selected | 中文映射：未选定
Source unit: | 来源单位：
Source refs: | 参考来源：
Historical Relation: Not claimed | 历史关系：未主张
Historical pronunciation not_evaluated; modern reference Low. | 历史音未评估；现代参照为低。
candidate / shortlisted | 候选／入围
candidate / reserved | 候选／保留
candidate / rejected | 候选／已驳回
sound_control / rejected | 语音对照／已驳回
meaning_control / reserved | 语义对照／保留
semantic_only | 仅语义
Approved Freeze source | 已批准冻结记录的来源
Approved Editorial Freeze | 已批准的编辑冻结
comparison_inference: lead — Editorial comparison; previous qualitative levels and unvalidated component scores remain in original Research fields. | 比较推论：线索 — 编辑比较；旧定性评级及未经校准的分项分数保留在原研究字段。
chinese_sense: mediated — Approved online / mediated concrete sense; no upgrade during migration. | 汉语义项：间接证据 — 已获批准的在线或转引义项，迁移未提升等级。
chinese_sense: pending — Pending: | 汉语义项：待核 —
Mainland: Pending: | 大陆纸本待核：
`),
];

function selectParallel(html, zh) {
  return html.replace(/>([^<>]+)</g, (node, text) => {
    const line = text.trim();
    const divider = line.indexOf(" · ");
    if (divider === -1) return node;
    const en = line.slice(0, divider);
    const chinese = line.slice(divider + 3);
    if ((!/^[①-⑩]/u.test(en) && !/[.!?]$/.test(en)) ||
        !(/[\p{Script=Han}]{3}/u.test(chinese)) || / \| /.test(chinese)) return node;
    return ">" + (zh ? chinese : en) + "<";
  });
}

const advanceBoundary = "进／前是直接语义比较；往 wǎng从旧Featured/校准案例降为Research Candidate，限去／前往；声音Low。van/vance不是独立历史根，不因旧选择保留Featured。";
const advanceEn = "进 and 前 are direct semantic comparisons. 往 wǎng was moved from the historical Featured calibration case to Research Candidate, limited to going or proceeding. Phonetic fit is Low. van/vance is not an independent historical root, and the prior selection does not maintain Featured status.";

export const advanceCopy = {
  title: ["ADVANCE reading edition", "ADVANCE 词条阅读版"],
  parallel(html, zh) {
    return selectParallel(html, zh).replace(/(<p>English <strong>advance<\/strong> foregrounds[\s\S]+?<\/p>)\s*<p lang="zh-Hans">([\s\S]+?)<\/p>/,
      (_, en, chinese) => zh ? "<p>" + chinese + "</p>" : en);
  },
  en: pairs(`
Stage / Cultural Mappings｜阶段与文化分层 | Historical stages and cultural layers
Primary · 主要研究 Mapping | Primary research comparison in this archive
Secondary · 普通词汇对应 | Secondary ordinary lexical equivalents in this archive
Classification boundary · 分类边界： | Classification boundary:
Source-backed Etymology · 有来源词源 | Source-backed etymology
Open the complete layered record · 查看完整分层记录 → | Open the complete layered record →
View Data Foundation · 查看数据基础 | View the Data Foundation
Mainland-first：纸本原条、版次与页码未核者Pending。以下引用沿用已批准研究。 | Mainland print editions, original entries and page numbers remain pending where unverified. The references below follow the approved research.
`),
  "zh-Hans": pairs(`
Stage / Cultural Mappings｜阶段与文化分层 | 阶段与文化分层
Primary · 主要研究 Mapping | 旧研究主要映射
Secondary · 普通词汇对应 | 旧记录中的普通词汇对应
Language Book · Calibration Case 03 | 语言书 · 校准案例 03
/ədˈvæns/ · verb / noun | /ədˈvæns/ · 动词／名词
Classification boundary · 分类边界： | 分类边界：
English | 英语
Discovery候选完整记录 | 发现层候选完整记录
迁移前观察档案（不是当前Featured或词源证据） | 迁移前观察档案（不作当前精选或词源证据）
⑨ Examples · 例句 | ⑨ 例句
French | 法语
English: | 英语：
French: | 法语：
← Middle English | ← 中古英语
← Anglo-French | ← 盎格鲁法语
← Vulgar Latin | ← 通俗拉丁语拟构形式
← Latin | ← 拉丁语
reflects Anglo-French | 源自盎格鲁法语
, formed from | ，由下列成分构成：
. French | 。法语
is described as a deverbal noun from | 被说明为由下列动词派生的名词：
is deverbal from | 是由下列动词派生的名词：
; French | ；法语
, v., 推进; | ，动词，推进；
, n., 推进; proposed segmentations | ，名词，推进；拟议切分为
and | 与
; proposed observation | ；作者提出的观察：
, adjective, “前的.” Chinese | ，拟议形容词，意为“前的”。汉语：
Status: | 状态：
Untested · | 未检验 ·
Confidence: | 置信度：
Low · | 低 ·
Identity: | 身份：
Author Hypothesis · | 作者假说 ·
AI Review: | AI 审核：
Not Reviewed | 未审核
Chinese lexical equivalents: | 汉语词汇对应：
is the author-proposed primary research mapping and remains | 是作者提出的主要研究映射，状态保留为
Candidate / Not AI Reviewed | 候选／未经 AI 审核
. 推进 and 前进 are secondary lexical mappings. The research mapping is not presented as the ordinary dictionary translation or as historical cognacy. | 。推进与前进是旧版记录的次要词义对应。研究映射未作为通用词典译义，也未作为历史同源关系。
Open the complete layered record · 查看完整分层记录 → | 查看完整分层记录 →
Identity: Author Idea · Status: Candidate | 身份：作者构想 · 状态：候选
Identity: Source-backed lexical mappings | 身份：有来源支持的词义映射
Source-backed chain: | 有来源支持的词史：
(“before, in front,” from | （“之前、在前面”，来自
these sources do not establish a historical morpheme | 这些来源未确立
meaning “前的,” and they do not support common origin with Chinese 往. | 是表示“前的”的历史语素，亦未支持它与汉语“往”有共同词源。
Source-backed Etymology · 有来源词源 | 有来源支持的词源
MOVE → FORWARD / TOWARD A DIRECTION | 移动 → 向前／朝某一方向
The second line illustrates semantic overlap; it does not make 往 a universal translation for every sense of advance. | 第二句展示语义重合；“往”并不通用于 advance 的每个义项。
View Data Foundation · 查看数据基础 | 查看数据基础
← Back to Language Book | ← 返回语言书
`),
  parts: {
    en: [[advanceBoundary, advanceEn], ...commonEn, ...pairs(`
往后退也成立；历史辞书 wàng 朝向不得与 wǎng 去混用 | 往 also occurs in 往后退, moving backwards; the historical dictionary reading wàng “face toward” must be distinguished from wǎng “go”
进入、进食、进贡义不一并映射；金融预付等义不在本轮 | the enter, eat and present-tribute senses are outside this mapping, as are financial advances
历史单位 abante 的位置义不是所有 modern advance 词性 | the positional sense of historical abante does not cover all modern uses of advance
不能把 /v/ 临时算 b-p-m-f | /v/ is not assigned ad hoc to b-p-m-f
迈步未必进步；古远行义也不必向前领先 | taking a step does not imply progress; the old long-journey sense does not imply pulling ahead
不能因水流会运动而转成前进义 | flowing water does not establish the sense of advancing
声音某维更近却无进步义；不能把停泊说成前进 | some closer sound features coexist with no progress sense; anchoring is distinct from advancing
与进、前共享语素，只作构式验证，不重复计成功 | shares the morphemes 进 and 前; checks the construction without double-counting successes
现代 /væns/ 对 /wɑŋ/ 有 v/w、n/ŋ、尾 s、元音差；whole word 还多 /əd/ | modern /væns/ versus /wɑŋ/ differs in v/w, n/ŋ, final s and vowel; the whole word additionally has /əd/
不配 /ədvæns/ | does not align with /ədvæns/
Latin abante 未做完整历史音值评分 | no complete historical sound rating for Latin abante
无 v/w/n/s 的有效全形对应 | no valid whole-form alignment for v/w/n/s
与往同节段；故对 /væns/ 的相似程度并不更差 | shares the segments of 往 and is therefore no less similar to /væns/
鼻尾 /n/ 比往的 /ŋ/ 更接近 /væn/，仍缺 s 且 v≠w | final /n/ is closer to /væn/ than the /ŋ/ of 往, but s is absent and v≠w
动作方式更窄 | narrower manner of movement
中古英语至现代；本轮不强定首见 | Middle English to present; no exact first attestation assigned here
古代晚期至早期罗曼语；精确年代未核 | Late Antiquity through early Romance; exact dates unverified
进展及向前移动 | progress and forward movement
空间前方、顺序在先；向前 | ahead in space, preceding in order, or moving forward
12世纪有见证 | attested in the 12th century
*abantiāre 为重构派生形式 | *abantiāre is a reconstructed derivative
TLFi列1155比喻进步，1172–75具体前移：不能声称最早文本必先具体后抽象 | TLFi gives a figurative progress sense in 1155 and concrete forward movement in 1172–75. The earliest texts do not require concrete senses to precede abstract ones.
d 是与 Latin ad- 联想有关的改形；van/vance 非独立历史根 | d reflects remodeling associated with Latin ad-. van/vance is not an independent historical root.
`)],
    "zh-Hans": [...commonZh, ...pairs(`
v/w 不在已批准四组，independent hypothesis | v/w 不在已批准的四组内；独立假说
High for MOVE FORWARD / PROGRESS | 向前移动／进步义高
High for BEFORE/IN FRONT | 之前／在前面义高
Medium for directed motion; Low–Medium for PROGRESS | 定向运动义中；进步义低至中
MOVE FORWARD / PROGRESS / precede in selected contexts | 向前移动／进步／在特定语境中居前
BEFORE / IN FRONT → move forward basis | 之前／在前面 → 向前移动的构词基础
Related meaning groups, not a strict dated sequence: | 相关义群，并非严格的断代顺序：
abante attested; *abantiāre explicitly reconstructed, not an attested quotation. | abante 有书证；*abantiāre 是明确标示的拟构形式，没有直接引文。
modern advance /væns/ segment; not a historical root | 现代 advance 的 /væns/ 音段，未作为历史词根
v/w independent observation only | v/w 仅为独立观察
`)],
  },
};

const articleBoundary = "English indefinite article a/an；a + singular count noun ↔ 一 + classifier + noun仅为适用构式中的Structural-Semantic comparison，不是逐词等价。historical ONE ↔ 一 yī只属于历史数词层。Consonant-group expansion: Not applicable。";

export const articleCopy = {
  title: ["A/AN reading edition", "A/AN 词条阅读版"],
  parallel: selectParallel,
  en: pairs(`
不定冠词；依语境译“一＋量词”或不显译 | Indefinite article. Depending on context, use 一 plus a classifier or leave the article implicit.
Modern English · 约1500年至今；本轮比较当代标准用法 | Modern English · approximately 1500 to present; comparison limited to present standard uses
Old English · 约450–1100年语言层；非该词首次见证年 | Old English · approximate period 450–1100, not the first attestation date
C02 一＋量词＋名词（一个N等） yī＋CL词典式；“一个”语流可读yí ge | C02 一 + classifier + noun (e.g. 一个 N); citation yī + CL, with 一个 pronounced yí ge in connected speech
C04 个（個） gè；具体口语轻声ge须按构式 | C04 个 (個) gè; neutral-tone ge in speech depends on the construction
C05 甲（旧候选） jiǎ；广东话gaap3，旧记录gaa3未获支持 | C05 甲 (earlier candidate), jiǎ; Cantonese gaap3, with the earlier gaa3 unsubstantiated
a，一个。甲 jia。粤语一为甲，与英语类似。 | Original author observation (rejected as evidence): “a, one. 甲 jia. Cantonese one is 甲, similar to English.”
Structural / Historical Comparisons｜结构与历史比较 | Structural and historical comparisons
Counterexamples / 方法边界 | Counterexamples and methodological limits
三个人 / 这个人都有量词“个”，不能推出“个”等于a。 | Both 三个人 and 这个人 use the classifier 个, which therefore cannot be equated with a.
具体在线证据与Pending分开；全文未取得的论文摘要不当作全文核验。 | Itemized online evidence is recorded separately from pending material. An abstract does not count as full-text verification when the paper was unavailable.
`),
  "zh-Hans": pairs(`
Standard Function: English indefinite article a/an | 通用功能：英语不定冠词 a/an
Structural / Historical Comparisons｜结构与历史比较 | 结构与历史比较
Counterexamples / 方法边界 | 反例与方法边界
Structural Mapping ≠ lexical equivalence. | 结构映射与词汇等价分别评估。
Discovery候选完整记录 | 发现层候选完整记录
历史阶段、完整候选、反例与Rejected观察 | 历史阶段、完整候选、反例及已驳回的观察
ān · ONE：数词一 | ān · 数词“一”
Old English ān → Middle English an/a → Modern English a/an; modern one is a related continuation, not an ancestor. | 古英语 ān → 中古英语 an/a → 现代英语 a/an；现代 one 为相关延续形式，非祖形。
ONE → indefinite grammatical function; modern numeral, classifier and indefiniteness are distinct. | 数词“一” → 不定语法功能；现代数词、量词与不定性各自独立。
historical ONE ↔ 一 yī: direct semantic comparison only; not modern article equivalence. | 历史数词 ONE ↔ 一 yī：仅为直接语义比较，未主张现代冠词等价。
— Direct dictionary entry; homonyms excluded | — 词典直接条目；排除同形异义词
— Direct dictionary account; precise first attestation not established | — 词典直接说明；未确定确切的最早书证
— Direct modern IPA and usage | — 现代国际音标及用法的直接资料
— Online entry; not a verified Mainland print edition | — 在线条目；大陆纸本未核验
— Online entry and mediated old quotations; print original Pending | — 在线条目与间接古文引文；纸本原文待核
— Online reading; exact Mainland dialect dictionary page Pending | — 在线读音；大陆方言词典具体页码待核
— Online basic/detailed section only | — 仅在线基本及详细义项
— Online detailed section only | — 仅在线详细义项
— Publisher indexed first page/abstract read; direct full PDF retriever timed out. Author argument, not universal consensus. | — 已读出版方索引首页／摘要；获取完整 PDF 超时。保留为作者论点。
— Publisher abstract read; full paper not inspected; supplementary international research | — 已读出版方摘要；未核正文；为补充国际研究
— Search-index excerpt only; direct PDF404. Bibliographic identity/full argument Pending; counterevidence lead only | — 仅搜索索引摘录；直接 PDF 返回 404。出版身份及完整论证待核；仅作反证线索
`),
  parts: {
    en: [[articleBoundary, "English indefinite article a/an. The comparison of a + singular count noun with 一 + classifier + noun is structural-semantic and limited to applicable constructions. Historical ONE ↔ 一 yī is confined to the historical numeral layer. Consonant-group expansion is not applicable."], ...commonEn, ...pairs(`
[i]与/ə,eɪ/不等同；不能将现代yī用作上古音 | [i] differs from /ə, eɪ/, and modern yī cannot stand for Old Chinese pronunciation
jat1有/j/和塞音尾/t/，a无此两项，an尾/n/也不同；声调不等于重音 | jat1 has /j/ and final stop /t/, whereas a lacks both and an has /n/; tone differs from stress
现代；引用古例年代仅属原文metadata | modern, with dates of old examples retained only as source metadata
不明说/不明确指明的人或物 | a person or thing not explicitly identified
不定限定功能；与数词用法分化 | indefinite determiner function, differentiated from numeral use
引入不定个体、类别成员等；不局限于听者/说者均未知 | introduces indefinite individuals or members of a class, among other functions; not restricted to referents unknown to both hearer and speaker
一 + classifier + noun对应限定构式，不表示a等于一；Phonetic Fit Low。 | 一 + classifier + noun is a comparison between determiner constructions, not an equation of a with 一. Phonetic fit is Low.
Numeral、classifier、indefiniteness分别处理；不声称两种语言具有相同语法化年表。 | Numeral, classifier and indefiniteness are treated separately. No shared chronology of grammaticalization is asserted.
甲降为Rejected / Raw Research。现核Mandarin jiǎ / Cantonese gaap3；旧gaa3仅为未核旧记录。首位不等于ONE或冠词。 | 甲 is reduced to Rejected / Raw Research. Verified modern readings are Mandarin jiǎ and Cantonese gaap3. Earlier gaa3 remains an unverified record. First position does not entail numeral ONE or article function.
现代读音；古义引文不等于古音 | modern reading; citations of an old sense do not provide a historical pronunciation
数词ONE；排除统一、全部等其他义 | numeral ONE, excluding unity, totality and other senses
无定/类别功能不能只由数词ONE推出 | indefinite and category functions cannot be inferred from the numeral ONE alone
当代；完整语法化年代链Pending | contemporary; full chronology of grammaticalization pending
适用构式中引入一个个体；数词/限定功能须逐例区分 | introduces an individual in applicable constructions; numeral and determiner functions must be distinguished case by case
并非所有“一量名”都无定；不主张已形成独立冠词词类或与英语相同年代史 | not all numeral–classifier–noun phrases are indefinite; no separate article class or chronology identical to English is claimed
现代粤语参照；地域细分原始方言条目Pending | modern Cantonese reference; original dialect entries for specific localities pending
数词一；量词构式功能不能凭读音继承 | numeral one; classifier construction function cannot be inferred from pronunciation
旧注未指定地点/录音；不能排除其他方言变体，也不能把旧记音认作标准粤语 | earlier notes lack locations or recordings; other dialect variants are possible, and the old transcription is not established as standard Cantonese
现代；页面古例仅mediated，不证明冠词起点 | modern; old examples on the page are mediated and do not establish an origin date for the article
量词；限“来了个人”等个体化构式 | classifier, limited to individuating constructions such as 来了个人
不能把一＋个整体功能全部归给个；排除gě自个儿义和古代这/那义 | the function of 一＋个 cannot be ascribed wholly to 个; excludes gě in 自个儿 and the historical this/that senses
现代参照；旧注采集年代/地域未明 | modern reference; the time and place of the earlier recording are unclear
甲壳、天干首位等；本轮未发现ONE/indefinite article义 | carapace, first celestial stem and other uses; this review found no ONE or indefinite-article sense
首位/第一不等于数词一，更不等于不定冠词；不得替作者猜成个或其他字 | first in order does not mean numeral one or indefinite article; the author’s form cannot be replaced by conjecturing 个 or another character
同为弱读/虚词不证明同类语法功能 | weak pronunciation or function-word status alone does not establish a shared grammatical role
不得将尾n套入d-t-n-l；不比较未核Old English IPA | final n is outside the d-t-n-l onset grouping; unverified Old English IPA is excluded
某常意味着特定但不明说；a可有非特指、类指和职业类别义 | 某 often selects a specific but unstated referent; a can instead mark nonspecific, generic and occupational categories
语法化的来源基础 | source of the grammaticalization comparison
弱读、元音弱化及辅音前n脱落；不是只按字母分配 | weak pronunciation, vowel reduction and loss of n before consonants; distribution is phonological, beyond letter spelling
共时异形a/an及强弱式，不是两个依次替代的阶段 | synchronic variants a/an and their strong and weak forms; they are not two sequential replacements
多成分构式不能被缩成/a/；音节数和辅音均不匹配 | the multicomponent construction cannot be reduced to /a/; neither syllable count nor consonants match
/k/为额外声母；局部弱读元音近似不能抵消句法差异 | /k/ is an additional onset, and local similarity between weak vowels does not overcome syntactic differences
粤语有/k/及/p/尾；普通话有/tɕ/介音；都不等于a/an | Cantonese has /k/ and final /p/, and the Mandarin form has /tɕ/; neither equals a/an
元音单音节有表层兴趣，但/a/不等于弱式/ə/或强式/eɪ/；句法位置不同 | a monosyllabic vowel is of surface interest; /a/ differs from weak /ə/ and strong /eɪ/, and the syntactic positions differ
都有鼻音尾/n/；元音/æ/与汉语an有差异且有声调；拼写an相同不等于同音 | both have final nasal /n/. /æ/ differs from the Chinese an vowel, and the Chinese form also has tone. Shared spelling does not establish homophony.
入b-p-m-f无来源声母支撑 | lacks a source onset that would support inclusion in b-p-m-f
未取得《现代汉语词典》《新华字典》《汉语大词典》《汉语大字典》《辞源》具体纸本条目/页码 | specific entries or pages were not obtained from the printed 《现代汉语词典》, 《新华字典》, 《汉语大词典》, 《汉语大字典》 or 《辞源》
`)],
    "zh-Hans": [[articleBoundary, "英语不定冠词 a/an。a＋单数可数名词和一＋量词＋名词仅在适用构式中作结构语义比较。历史 ONE ↔ 一 yī 仅属历史数词层。不适用辅音组扩展。"], ...commonZh, ...pairs(`
一 + classifier + noun | 一＋量词＋名词
Dialect: contemporary Guangzhou/Hong Kong Cantonese reference | 方言：当代广州及香港粤语参照
A3 only in a documented construction | A3 仅限有记录的构式
No applicable source onset group · Reject current Mapping; retain provenance · Priority: None | 来源声母无适用分组 · 已驳回当前映射，保留出处 · 无优先级
Coda /n/ is not an onset group hit · Sound control; rejected Featured · Priority: None | 韵尾 /n/ 不算声母组匹配 · 语音对照；已驳回精选 · 无优先级
No source consonant onset supporting a defined group; a/an are vowel-initial. | 源词 a/an 以元音起首，没有支持特定分组的声母。
Tone and English stress are different dimensions; no historical reconstruction inferred. | 声调与英语重音是不同维度，此处不据此推拟历史音。
chinese_sense: mediated — Online Cantonese reading; Mainland dialect print entry/construction Pending | 汉语义项：间接证据 — 粤语在线读音；大陆纸本方言条目及构式待核
chinese_sense: mediated — Online senses + Mainland paper abstract + supplementary research abstract | 汉语义项：间接证据 — 在线义项、大陆论文摘要及补充研究摘要
chinese_sense: mediated — Concrete online classifier sense; exact grammatical status Pending | 汉语义项：间接证据 — 具体在线量词义；确切语法身份待核
chinese_sense: mediated — Online contrary reading/sense evidence; original author hearing unresolved | 汉语义项：间接证据 — 在线读音与义项反证；作者原始听记未解
High at ONE; partial at modern article | 历史数词“一”义高；现代冠词功能部分契合
High in selected indefinite NPs; not universal | 在所选不定名词短语中为高；并非普遍成立
High for ONE; article role Pending | 数词“一”义高；冠词作用待核
High in selected unspecified contexts; partial overall | 所选未指明对象的语境中为高；整体为部分吻合
Partial; construction-dependent | 部分；取决于构式
Limited surface resemblance only | 仅有限的表面近似
Medium partial against strong an; no semantic support | 与强读 an 的部分音近为中；无语义支持
Low modern; historical not_evaluated | 现代参照为低；历史音未评估
Numeral to indefinite function with weak pronunciation; exact first year Pending. | 数词向不定功能转变，伴随弱读；确切起始年份待核。
Modern a/an coexist as conditioned allomorphs; not an→a replacement of all uses. | 现代 a/an 是共存的条件异形；并未由 a 取代 an 的所有用法。
Historical IPA not independently verified; keep source spelling ān | 历史国际音标未独立核验；保留源拼写 ān
Full historical IPA Pending; no modern IPA back-projection | 完整历史国际音标待核；不得用现代音标倒推
`)],
  },
};
