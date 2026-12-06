import { phrasePairs as pairs, lexicalCopy } from "./reader-lexical-copy-tools.mjs";

const commonEn = pairs(`
历史阶段、完整候选、控制与校准原因 | Historical stages, complete candidates, controls and reasons for calibration
现代；本轮不据此断定最早书证 | modern; this review does not determine the earliest attestation
未核具体纸本版次、原条和页码 | exact print edition, original entry and page not checked
迁移前观察档案（不是当前Featured或词源证据） | Pre-migration observations, separate from current Featured and etymological evidence
Mainland-first：纸本原条、版次与页码未核者Pending。以下引用沿用已批准研究。 | Mainland print entries, editions and pages remain pending where unverified. The references follow approved research.
各项独立评级，纸本 Pending。 | evidence grades are independent and print verification is pending.
`);

const commonZh = pairs(`
Entry: Reviewed · Publication: Published · Featured: Pending · Evidence: 各项独立评级，纸本 Pending。 | 词条已审核 · 已发布 · 精选待定 · 证据分别评级，纸本待核。
Historical pronunciation not_evaluated; modern reference Low. | 历史读音未评估；现代参照为低。
Related meaning groups, not a strict dated sequence: | 相关义群，并非严格断代序列：
Approved Freeze source | 已批准冻结记录的来源
Approved Editorial Freeze | 已批准的编辑冻结记录
`);

export const absoluteCopy = lexicalCopy("ABSOLUTE", {
  parts: {
    en: [...commonEn, ...pairs(`
绝对的／完全的／不受限制的 | absolute, complete, or unrestricted
解／脱只比解开、解除、摆脱；全只比完整。Latin release、complete、unrestricted是相关共存义群，不构成已证严格时间直线；物理释放→抽象完整的强叙事撤回。 | 解 and 脱 are limited to unbinding, releasing or escaping. 全 compares completeness only. Latin senses of release, completeness and being unrestricted coexist as related groups without a proven chronological sequence. A strong narrative of physical release leading to abstract completeness was withdrawn.
松开／解除；absolvere 还具完成义 | loosen or release; absolvere also has a completion sense
完成的／不受约束的等 | completed or unrestricted, among other senses
古典／后续拉丁语；各技术义首见未全面核 | Classical and later Latin; the first uses of specialized senses are not all verified
现代已核；古解开/解决的先后与引申路线 Pending | modern sense checked; ordering and extension of the historical unbind and resolve senses remain pending
解开束缚；解除、处理解决 | unbind or release; remove or resolve
不能直译 modern absolute | cannot directly translate modern absolute
与 absolute 全形及 solvere 均无已核近音 | no verified phonetic match to either whole absolute or solvere
解除不等于完整或无条件；jiè 押送、xiè 姓等排除 | release does not entail completeness or being unconditional; excludes jiè escort in custody and the surname xiè
/ʂ/ 与 Latin spelling s 不足以评近音，全历史音未评 | /ʂ/ and Latin written s are insufficient for judging sound fit; historical pronunciation was not evaluated in full
sh 不临时塞入 z-c-s | sh is not added ad hoc to z-c-s
解释、释疑不等于 complete；排除佛教专称 | explanation and resolving doubt differ from completeness; excludes the Buddhist proper epithet
取下、离开、摆脱；脱略等不拘束语境 | remove, leave or escape; contexts of freedom from restraint such as 脱略
不能从 absolute 尾部选 t 就认定根音近 | selecting final t from absolute does not establish root sound similarity
脱稿的完成不可推广为脱=complete；脱离也可能非自由 | completion in 脱稿 is not a general COMPLETE sense of 脱; departure can occur without freedom
无全形或历史单位近音 | no whole-form or historical-unit sound match
全体不等于无条件；未找到它从 physical release 演变的证据 | entirety is distinct from unconditionality; no evidence was found of development from physical release
翻动加热食物；不含一般解决义 | stir food while heating, excluding general resolution
现代 solve /sɒlv/ 与 /ʈʂʰau/ 的声母韵母尾音都不同 | modern solve /sɒlv/ and /ʈʂʰau/ differ in onset, vowel and coda
不把 ch 自动算 c，也不以组命中救语义 | ch is not automatically counted as c; membership cannot supply a semantic match
炒熟/炒作不能证明解开或不受限；English solve 是相关词而非 absolute 的历史祖先 | frying or hyping does not establish unbinding or freedom from limits; English solve is related but outside the ancestry of absolute
只截取 absolute 中 /sə/ 有局部 s/u-like 印象，不是有效根比较 | extracting /sə/ from absolute gives a local s/u-like impression, without a valid root comparison
片段可制造假阳性；不谎称与整词高度近音 | segment selection can produce false positives, without high whole-word resemblance
鬆：放松、松开；不取松树义 | 鬆: relax or loosen; excludes pine tree
Latin 完整读音未评，初始 s 相同不足 | full Latin pronunciation not assessed; a shared initial s is insufficient
松弛不等于绝对、完整；松/鬆合并字形不能混证 | looseness differs from absolute or complete; merged vernacular spellings 松/鬆 cannot merge evidence
无条件、不受限制；完全（按语境） | unconditional, unrestricted or complete, depending on context
不能把现代术语倒推成 Latin release 的翻译；古其他同形义不并入 | modern terminology does not retrospectively translate Latin release; other historical homograph senses remain separate
完整、无条件、不受限制；依语境 | complete, unconditional or unrestricted depending on context
词素派生，不是 English solve → absolute；release/complete 分支共存 | morpheme derivation, not English solve → absolute; release and completeness coexist
absolvere 的过去分词形容词化；不能把每个释义都造成年代阶段 | use of the past participle of absolvere as an adjective, without assigning each definition a separate chronological stage
现代义群分支；法语 absolu 为平行相关资料，不强插成英语必经祖先 | modern sense branches; French absolu is related parallel evidence rather than a mandatory English ancestor
`)],
    "zh-Hans": [...commonZh, ...pairs(`
Form relationship only: participial derivation / English borrowing. Release, complete and unrestricted senses are not dated successive steps. | 此处只表词形关系，即分词派生和英语借入。释放、完整和不受限制不是已断代的连续步骤。
Sense groups overlap. No strict semantic chronology is asserted. | 各义群重叠，未主张严格的语义时间顺序。
High for UNBIND/RELEASE | 解开／释放义高
High for RELEASE; Low COMPLETE | 释放义高；完整义低
High physical release; Medium abstract freedom in constructions | 物理释放义高；构式中的抽象自由义中
High for COMPLETE; Medium for unrestricted | 完整义高；不受限制义中
High for LOOSEN | 松开义高
None for RELEASE/COMPLETE | 释放／完整义均无
`)],
  },
});

export const generateCopy = lexicalCopy("GENERATE", {
  parts: {
    en: [...commonEn, ...pairs(`
生限生育／产生，产限生育／生产构式；gan/gun/gin/gen、根、干等旧观察保留Raw/Research provenance，不进入历史词源链。 | 生 is limited to begetting or bringing forth and 产 to childbirth or production constructions. Earlier gan/gun/gin/gen, 根 and 干 observations remain Raw/Research provenance outside the historical chain.
使产生、生成；生育义仍存在 | cause to arise or generate; the procreation sense also persists
1509起所核英语记录；现代层 | consulted English records from 1509; modern layer
现代；古生育/产生义在线材料，具体时序待核 | modern; historical begetting or producing senses are documented in online sources, with exact chronology pending
需逐句区分及物生出与不及物发生 | distinguish transitive bringing forth from intransitive occurrence by sentence
/ʂəŋ/ 对现代 /dʒen/ 的部位、韵尾不同；全词更远 | /ʂəŋ/ and modern /dʒen/ differ in place and coda, with even less whole-word similarity
不是所有生义都适用；同一字多义不是已完成的词义演变年表 | not all senses of 生 apply; polysemy does not supply a completed historical chronology
/ʈʂʰan/ 对 /dʒen/ 仅塞擦音和 n 特征有限，清浊送气元音异 | /ʈʂʰan/ and /dʒen/ have only limited affricate and n features in common; voicing, aspiration and vowel differ
身体生育与抽象产生的扩展有研究价值，但首次年代未核 | extension from physical procreation to abstract production merits study; earliest dates are not verified
生养；限生育，不含教育的一切义 | beget or rear, restricted to childbirth and excluding broader education senses
培养已经存在的对象不等于使其产生；教育义排除 | cultivating an existing entity differs from generating it; educational senses are excluded
植物根；事物来源、根本 | plant root; source or basis of something
gēn=[kən]，字母 g 不等于英语 /dʒ/；Latin 历史全音值 Pending | gēn=[kən]; the spelling g differs from English /dʒ/. Full historical Latin sound values remain pending.
genus=出身/族类不是植物根；名词来源不等于生产动作 | genus denotes descent or kind rather than a plant root; a source noun differs from the act of producing
幹：做、从事某事；不采用 gān 乾燥 | 幹: do or engage in something; excludes gān meaning dry
/kan/ 与 /dʒen/ 声母元音不同，余部缺失 | /kan/ and /dʒen/ differ in onset and vowel; remaining segments are absent
拼音 g 不是 English generate 的音系 g | Pinyin g is not the initial sound of English generate
旧 gan 未定调和义；乾/干/幹不能混为一个历史语义系统 | earlier gan is not assigned a tone or sense; 乾, 干 and 幹 cannot be collapsed into one historical semantic system
与根同音，故任何根的局部近音也适用于跟 | homophonous with 根, so any partial resemblance for 根 also applies to 跟
物体底部联想仍不能推出生育 | a bottom-of-object association does not establish a BEGET sense
只对旧 raw gun 拼写有表面吸引，非 generate 全音 | superficial interest limited to the legacy written gun, not the full sound of generate
不能由滚动→动→产生无限延长联想 | the association from rolling to moving to producing cannot be extended indefinitely
种类、族类；取名词，非 zhòng 种植 | kind or category, using the noun and excluding zhòng “plant”
不能用它拼成现代 generate 的声音证据 | cannot be combined to manufacture sound evidence for modern generate
不是 generate 整词译法；生物分类 rank species 也不等于 genus rank | not a whole-word translation for generate; biological species and genus ranks differ
古典拉丁语层，精确首见未核 | Classical Latin layer; exact first attestation unverified
generāre 的派生基础；KIND 不是 generate 后起阶段 | morphological base of generāre; KIND is not a later stage of generate
动词及分词词干是相关形态，不拆成互相独立发现 | verb and participial stem are related forms, without independent discovery credit
把生育与广义产生并列；不捏造唯一语义年表 | procreation and broader production are shown alongside one another, without an invented single chronology
无匹配节段 | no matching segments
干 gan，gun、gin，gen，generate。generate ↔ 干 gan / 根 gen。辅音不变规则同样适用于词根的意义。 | Original author note, translated: 干 gan, gun, gin, gen, generate. generate ↔ 干 gan / 根 gen. The rule of consonant invariance also applies to root meaning.
`)],
    "zh-Hans": [...commonZh, ...pairs(`
birth/descent; family/kind; BEGET / PRODUCE | 出生／血统；家族／种类；生育／产生
High for procreate; Medium/Low for all produce | 生育义高；覆盖所有产生义时为中／低
Low–Medium cognitive origin; Low BEGET action | 认知上的来源义低至中；生育动作义低
High for genus KIND only | 仅 genus 的种类义高
High for BEGET/PRODUCE | 生育／产生义高
None for BEGET | 生育义无
legacy g-k-h proposal applies only after source sound layer is fixed | 旧 g-k-h 提案仅在确定来源语音层后比较
g group baseline control, not expansion gain | g 组基线对照，不计扩展收益
`)],
  },
});
