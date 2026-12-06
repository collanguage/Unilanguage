import { phrasePairs as pairs, lexicalCopy, lexicalParallel } from "./reader-lexical-copy-tools.mjs";

export const abeyanceCopy = lexicalCopy("ABEYANCE", {
  parallel(html, zh) {
    return lexicalParallel(html, zh)
      .replace(/(<(?:p|blockquote)\b[^>]*>)(默默的看着绿色的雨中[^<]+)<\/(p|blockquote)>\s*<(?:p|blockquote)\b[^>]*>(I silently watched the green rain[^<]+)<\/(?:p|blockquote)>/,
        (_, open, chinese, tag, en) => open.replace(/ lang="[^"]+"/, "") + (zh ? chinese : en) + "</" + tag + ">")
      .replace(/<p>(The plan remains in abeyance until next week\.)<br\s*\/?>\s*(这项计划暂时搁置到下周。)<\/p>/,
        (_, en, chinese) => "<p>" + (zh ? chinese : en) + "</p>")
      .replace(/<p>(La décision reste en suspens\.)<br\s*\/?>\s*(决定仍悬而未决。)<\/p>/,
        (_, french, chinese) => '<p><span lang="fr">' + french + "</span><br>" +
          (zh ? chinese : "The decision remains unresolved.") + "</p>")
      .replace("<summary>作者完整原始研究笔记（含待校准主张）</summary><blockquote>",
        "<summary>" + (zh ? "作者原始研究笔记（原文，含待校准主张）" :
          "Original author research note (source wording, with claims pending reassessment)") + "</summary><blockquote>");
  },
  parts: {
    en: pairs(`
大陆数字辞书平台；基本／详细解释及音标栏；不以古籍转录冒充直接书证 | Mainland digital dictionary platform. Basic and detailed definitions and phonetic notation are within scope. Transcribed historical citations remain mediated.
词语解释（不采用嵌入国语辞典） | Word definitions, excluding the embedded Guoyu dictionary
基本/详细解释；不采用嵌入国语辞典 | Basic and detailed definitions, excluding the embedded Guoyu dictionary
暂缓／搁置／暂时中止的状态 | a state of temporary suspension or being held in abeyance
Featured 是编辑选择，不是证据等级。阶段候选及限制见下方。 | Featured records an editorial selection. Evidence grades, stage candidates and their limits are documented separately below.
中英文原文逐字保留 | the Chinese and English originals are preserved verbatim
这里的“关闭烦恼”是作者意象；保留英语 closed 的文学表达，不把它当作标准翻译或历史证据。 | “Closing the worries” is the author’s image. The literary expression closed is retained, with no role as a standard translation or historical evidence.
abeyance：暂时搁置、停止活动或未生效的状态。常见 | abeyance denotes temporary suspension, inactivity or a state not in effect. A common expression is
。它是名词，不是动词“终止”，也不必意味着永久结束。 | . It is a noun, distinct from the verb terminate, and need not imply a permanent end.
旧候选的词义与限制保存在 Research；它不改变标准翻译。 | Earlier candidate senses and limitations are preserved in Research. The standard translation remains independent.
标准翻译与候选研究分开。 | Standard translation and candidate research are recorded separately.
没有候选同时完成所需的语音范围与词义证据核验；不自动沿用旧 Featured。 | No candidate has passed the necessary checks for both phonetic scope and lexical evidence. The prior Featured choice does not carry over automatically.
重构通俗拉丁语 *batare 的开口／哈欠义，经古法语 baer/bayer 的张开义与愿望义，到盎格鲁法语法律 abeiance，再到现代 abeyance。各义可以共存，不是严格反义化；法律悬置在1410年的盎格鲁法语材料已出现。 | Reconstructed Vulgar Latin *batare denotes opening the mouth or yawning. Old French baer/bayer has opening and desire senses, followed in the account by legal Anglo-French abeiance and modern abeyance. The senses can coexist, without strict reversal. Legal suspension already appears in Anglo-French material dated 1410.
具体派生中介仍需核验，现代法语 [baje] 不冒充古法语 IPA。*batare 深源到拟声/未定处停止，不能接英文释词 gape 的 PIE 根。a- 不是本词的否定前缀。 | The precise derivational intermediates remain to be verified. Modern French [baje] does not stand for Old French IPA. The deeper origin of *batare stops at possible imitation or uncertainty and is not linked to the PIE root of the English gloss gape. a- does not serve as a negative prefix in this word.
一个阶段可以没有汉语 Mapping。以下三张卡是研究候选，不是三个标准翻译。 | A stage may have no Chinese mapping. The three cards below are research candidates, separate from standard translations.
愿望义强于 OPEN-MOUTH；不通过嘴巴后缀倒推。古义首见和 Old French 音值 pending。 | The desire sense has stronger evidence than OPEN-MOUTH. It is not inferred from the suffix in 嘴巴. Earliest historical sense attestation and Old French sound values remain pending.
只作现代停止/关闭的认知联想；单字不编码暂时、待恢复及法律悬置。 | Limited to a modern cognitive association with stopping or closing. The single character does not encode temporariness, resumption or legal suspension.
Featured 是编辑选择，不是证据等级；旧闭候选及旧评分保留在 Research，不能代表所有新阶段候选。 | Featured is an editorial decision with independent evidence grades. The earlier 闭 candidate and score are preserved in Research and do not represent all new stage candidates.
巴的愿望义比通过“嘴巴”解释张口更可靠；方言开口候选有论文支持但点位、调值和本字认定需继续核验。闭仅用于现代停止/关闭的认知比较，不把 suspension 简化为 literal CLOSE。 | The desire sense of 巴 is better supported than inferring opening the mouth from 嘴巴. A paper supports the dialect opening candidate, but locality, tone value and original-character identification still need verification. 闭 serves a modern cognitive comparison with stopping or closing, without reducing suspension to literal CLOSE.
语义、语音、词典证据分别评价。b-p-m-f 仅扩充检索范围；Old French 音值不足时明确 Not evaluated，不用现代法语读音补位。 | Evaluate semantics, sound and dictionary evidence independently. b-p-m-f only broadens the search. Inadequate Old French sound documentation is explicitly Not evaluated; modern French pronunciation does not fill the gap.
查看完整证据与反例 | See complete evidence and counterexamples
形容词，“处于暂缓／搁置状态的”，由 abeyance 逆构而来。不是泛指“暂时”，不作为本名词的索引别名。 | adjective meaning in abeyance or suspended, back-formed from abeyance. It is narrower than “temporary” generally and is not an index alias for the noun.
bay“海湾”为名词；bay“长声吠叫”为动词（另有吠叫名词义）。MW 对海湾义与 baer 的关系仅标可能，吠叫义经拟声 abaier；二者都不是现代 abeyance 的构词成分。建筑间隔义另属开口相关义项。 | bay “inlet” is a noun, and bay “bark at length” is a verb with a separate barking noun sense. MW gives only a possible connection of the inlet sense with baer and derives barking via imitative abaier. Neither is a component of modern abeyance. The architectural bay belongs separately to the opening senses.
历史阶段候选不替换标准翻译；“雨中烦恼也关闭了”保留为作者文学表达。 | Historical-stage candidates do not replace standard translation. “The worries were also closed in the rain” is retained as the author’s literary expression.
以下为编辑例句，并非辞书原句或历史书证： | Editorial illustration, separate from dictionary quotations and historical attestations:
作者雨中散文见上方文学层；该段没有使用 abeyance，作为相关意象保留，不计作该词的词汇用例。 | The author’s prose about rain appears in the literary section above. The passage does not use abeyance and is retained as imagery, outside the set of lexical attestations.
大陆纸本辞书：《现代汉语词典》《新华字典》《汉语大词典》《汉语大字典》《辞源》的具体词条未直接取得，均 pending；不伪造页码，不以出版社介绍代替词条。 | Exact entries from the Mainland print dictionaries 《现代汉语词典》, 《新华字典》, 《汉语大词典》, 《汉语大字典》 and 《辞源》 were not obtained directly and remain pending. Page numbers are not invented and publisher descriptions do not substitute for entries.
作者完整原始研究笔记（含待校准主张） | Complete original author research note (including uncalibrated claims)
来源审计与检索记录 | Source audit and search records
展开历史链、候选、controls、淘汰项与逐项证据 | Expand historical sequence, candidates, controls, rejected items and individual evidence
广西粤语；沿江白话层次、廉州话/桂南平话相关讨论；单个调查点未绑定 | Guangxi Yue, with discussion of riverside Baihua, Lianzhou speech and southern Guangxi Pinghua; no individual survey point is assigned
张大嘴；打开、裂开（大幅度） | open the mouth wide; open wide or split widely
论文 pp.55、59 记擘大嘴 [mak7b]；本字为作者推测，精确点位/调值/调查年份 pending。 | The paper, pp. 55 and 59, records 擘大嘴 [mak7b]. The original-character identification is the author’s conjecture. Exact locality, tone contour and survey year remain pending.
张开、干裂；巴巴方言开/希望 | open, crack from dryness; dialect 巴巴 means open or hope
支持一般张开；嘴巴不能证明 GAPE/YAWN。 | supports opening generally; 嘴巴 does not establish GAPE/YAWN.
口部动作不等于张口；音组不能补语义。 | Mouth movement differs from gaping, and the sound group cannot supply the missing meaning.
盼望；巴望/巴不得表达愿望 | hope for; the constructions 巴望 and 巴不得 express desire
C 阶段强语义 p- 候选；古代美目义不能给愿望义定年。 | A strong semantic p-initial candidate for stage C. The historical bright-eyes sense does not date the desire sense.
DESIRE 候选但现代参照音弱；保留不挤入展示。 | DESIRE candidate with weak modern phonetic fit; retained outside the displayed shortlist.
等待是组外语义控制，不完整表达法律权属空缺或暂时停用状态。 | Waiting is an out-of-group semantic control. It does not fully express a legal title gap or temporary suspension.
`),
    "zh-Hans": pairs(`
OPEN WIDE / OPEN MOUTH | 张开／张口
TEMPORARY SUSPENSION / INACTIVITY | 暂时中止／停止活动
author-published legacy website; imported 2026-09-01; original observation preserved independently from evaluation | 作者发表的旧网站，2026-09-01 导入；原观察与评估分别保留
Specific entry rechecked 2026-09-19; Anglo-French path and separate modern suspension sense. | 2026-09-19 复核具体条目，涵盖盎格鲁法语路径及独立记录的现代暂缓义。
Separate inlet, bark and architectural senses; preserve perhaps in inlet etymology; checked 2026-09-19 | 区分海湾、吠叫和建筑义；海湾义词源保留「可能」的限定；2026-09-19 核查
in abeyance → en suspens; phrase equivalent, not historical form; checked 2026-09-19 | in abeyance → en suspens，短语译义；2026-09-19 核查
Supplied in this conversation 2026-09-19; both language versions preserved verbatim. | 2026-09-19 在本次对话中提供；两种语言版本逐字保留。
One dialect syllable vs modern French two; Old French assessment pending | 方言一个音节，现代法语两个；古法语待评估
Chinese tone is not French/English stress; dialect category is not contour | 汉语声调与法语、英语重音分别记录；方言调类与调值分别记录
Modern bayer has [j] and second vowel; no whole-form identity | 现代 bayer 有 [j] 和第二个元音，完整词形并不相同
chinese_sense: direct — | 汉语义项：直接证据 —
chinese_pronunciation: mediated — | 汉语读音：间接证据 —
Specific entry: noun, IPA, temporary suspension, Chinese gloss; checked 2026-09-19 | 具体条目：名词身份、IPA、暂缓义、中文译义；2026-09-19 核查
Specific adjective and back-formation entry; checked 2026-09-19 | 形容词及逆构的具体条目；2026-09-19 核查
Étymologie 1–2; modern Prononc. Historical meanings and forms; modern French pronunciation is NOT Old French IPA | 词源第 1–2 项及现代读音。记录历史义项和形式，现代法语读音与古法语 IPA 分开
Dire, Ne pas dire Onomatopoeic explanation; no PIE descent inferred | 《Dire, Ne pas dire》提供拟声解释；未推断原始印欧语传承
Legal state without claimant/owner already in Anglo-Norman | 盎格鲁诺曼语已见无主张者或所有人的法律状态
headword Modern legal suspension; not advice for a particular case | 词目：现代法律上的悬置；仅作词义说明
Mediated electronic entry; original dictionary edition/pages not directly obtained | 转引的电子条目；未直接取得原辞书版次和页码
Mediated entry; ancient bright-eyes sense does not date the desire sense | 转引条目；古代眼睛明亮的义项无法确定愿望义的年代
Direct scholarly classification; dictionary definitions partly cite 倒序现代汉语词典, not uniformly 现汉7 | 直接使用学术分类；辞书释义部分引自《倒序现代汉语词典》，来源并非统一为《现代汉语词典》第七版
Direct paper: 擘大嘴 [mak7b]; 本字 is author analysis; numerals are tone categories; precise survey locality/date/tone contour pending | 直接使用论文：擘大嘴 [mak7b]；本字为论文作者分析；数字表示调类；调查地点、日期和调值仍待核
Official local gazetteer: open / earnest hope; web phonetic symbols corrupted, not used | 官方地方志：张开／殷切盼望；网页音标损坏，未采用
Suffix analysis is a confound; 嘴巴 does not prove standalone 巴 = gape | 后缀分析构成干扰；嘴巴无法证明独立的巴有张嘴义
Modern hope sense; no ancient first-attestation claim | 现代盼望义；未主张古代首见书证
Eager desire; separate from constituent segmentation and antiquity | 殷切愿望；与词素切分及历史年代分别记录
pàn hope sense; spelling and meaning separately scoped | pàn 的盼望义，字形和义项分别限域
Specific digital platform entry inspected; Mainland original dictionary edition/attestation pending | 已查数字平台的具体条目；大陆辞书原版及书证待核
Actual consulted sources, gaps, controls and publication decision; not an experiment | 实际查阅的出处、缺项、对照和发表决定；属于检索记录
Entry Reviewed · Mapping Candidate · Historical Relation: Not claimed | 词条已审核 · 映射候选 · 未主张历史关系
Standard Translation: Supported · Featured Mapping: Pending · Stage candidates: independently evaluated · Historical Relation: Not claimed · Experiment: Not tested | 通用译义有支持 · 精选映射待定 · 阶段候选独立评价 · 未主张历史关系 · 实验未运行
1121–35 open-wide citation; later overlapping senses | 1121–35 年有张大义书证；后续义项重叠
Dialect candidate promising; locality, original-character identification and source historical sound unresolved | 方言候选值得保留，调查地点、本字认定及来源历史音待核
ASPIRE / DESIRE; hopeful expectation, not prediction | 企求／愿望；带希望的期待，与预测有别
Modern use; exact English first sense dates pending | 现代用法；英语各义项确切首见日期待核
Reconstructed Vulgar Latin; no dated attestation | 拟构通俗拉丁语；无断代书证
Reconstructed source retained as context; no separate YAWN mapping run, OPEN retrieval belongs to B; historical sound unresolved | 拟构来源作为背景；未单独检索哈欠义，张开义检索属于 B；历史音待核
Legal suspension: temporarily without claimant or owner | 法律悬置：暂时无权利主张人或所有人
Modern field material discussed in issue 21; exact survey/publication dates pending | 第 21 期所讨论的现代调查资料；确切调查及出版年份待核
Historical source IPA pending; modern French [baje] is a labelled comparator only, not Old French evidence | 来源历史音标待核；现代法语 [baje] 只作明确标注的比较参照，未用作古法语证据
Original dated Mainland edition/attestation not obtained; modern meaning is not a first-attestation date | 未取得有年代的大陆原版或书证；现代义项不代表首见日期
Pinyin or source notation only; dialect tone contour/locality pending | 仅拼音或来源记音；方言调值及调查地点待核
7b is lower yin entering tone CATEGORY, not IPA contour | 7b 是阴入低类的调类标签，与 IPA 调值有别
Author-proposed original character; not independently proved | 本字为作者提出，尚未经独立核证
Modern documented use; earliest desire/open sense not established | 有记录的现代用法；愿望／张开义最早书证未定
Semantic control outside labial group | 唇音组之外的语义对照
巴 and 盼 shortlisted for desire; historical sound and earliest Chinese desire attestations pending | 巴和盼入围愿望义；历史音及汉语愿望义最早书证待核
Word constructions do not automatically establish every standalone sense | 词语构式不自动确立每个单字义项
Do not transfer OC snake/place reconstruction to desire | 上古汉语蛇／地名义的拟音不转用于愿望义
Similar bā sound, unrelated numeral meaning | bā 音近；数词义无关
待 does not encode legal ownership/title gap; no selected phonetic-semantic mapping | 待不编码法律权属空缺；未选定音义映射
闭 reserved as modern cognitive candidate, not literal translation | 闭作为现代认知候选保留，字面译义独立
Modern /beɪ/ and bì differ in voicing and vowel; whole word has extra syllables | 现代 /beɪ/ 和 bì 的清浊及元音不同；英语整词还有额外音节
`),
  },
});
