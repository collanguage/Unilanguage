import { lexicalCopy, lexicalParallel, phrasePairs } from "./reader-lexical-copy-tools.mjs";
import { pipelineProse } from "./reader-pipeline-translations.mjs";

export const newCopy = lexicalCopy("NEW", {
  "zh-Hans": [
    ...Object.entries(pipelineProse).map(([original, translation]) =>
      [original, Array.isArray(translation) ? translation[1] : translation]),
    ["PHONETIC", "语音观察"], ["CULTURAL", "文化关联"], ["AUTHOR", "作者解释"],
  ],
  parallel(html, zh) {
    return lexicalParallel(html.replace(/(<p lang="zh-Hans">架起语言之间的桥梁[^<]+<\/p>)<p>(Build bridges between languages[^<]+)<\/p>/,
      (_, chinese, english) => zh ? chinese : '<p lang="en">' + english + "</p>"), zh);
  },
  parts: {
    en: phrasePairs(`
[宋]赵与时撰；大陆数字古籍平台中介，转录有明显讹字，底本与校勘版本未确认。只概述子初／子正分日辨析，不复录损坏句文，不推广成全时代制度。 | By Zhao Yushi (Song), via a Mainland digital classical-text platform. The transcription contains evident errors, and the underlying and collated editions are unconfirmed. Used only to summarize the distinction between 子初 and 子正, without reproducing damaged sentences or generalizing to all periods.
[明]陈嘉谟汇编；可见炎帝神农“人身牛首”叙述，底本版本与图像未核定。仅证明该转录含此叙事，不是人物生理事实或 NEW 的词源证据。 | Compiled by Chen Jiamo (Ming). The visible text describes the Flame Emperor Shennong as having a human body and an ox head. The source edition and illustration remain unverified. This establishes only that the transcript contains the narrative, with no physiological claim or evidence for the etymology of NEW.
牛 → 丑牛 → 时辰: Chinese Cultural Classification. 子时为首；丑时约 01–03 时. Sequence, calendrical day boundary and historical systems are distinct. | 牛 → 丑牛 → 时辰 is a Chinese cultural classification. 子时 comes first and 丑时 is approximately 01:00–03:00. Sequence, calendar day boundaries and historical systems are distinct.
English new：形容词；French nouveau：形容词；牛：名词。new → 新的用于普通翻译，new → 牛用于本条候选研究。牛 niú 的拼音与声调由汉典条目支持；《汉语拼音方案》转录明确 niu（牛）的拼式。纸本规范辞书条目 pending。 | English new and French nouveau are adjectives, and 牛 is a noun. Ordinary translation uses new → 新的. This entry studies new → 牛 as a candidate. Zdic supports the pinyin and tone of 牛 niú. The transcript of the Hanyu Pinyin Scheme specifies the spelling niu for 牛. Normative print entries remain pending.
汉典音标栏作 niou˧˥；这里可描述性转写为 [njoʊ̯˧˥]，仅用来展示介音、韵核、收尾与声调，不冒充窄式测量或国家规范 IPA。元音实际实现依说话人、语速而变；拼写 new／niu 不是距离量表。 | Zdic gives niou˧˥. The descriptive transcription [njoʊ̯˧˥] shows the glide, nucleus, final movement and tone. It represents neither a narrow measurement nor official standardized IPA. The vowel varies with speaker and speaking rate, and new and niu spellings do not measure distance.
《图像本草蒙筌》的识典古籍转录含炎帝神农人身牛首叙述；保留为叙事传统旁证。底本与图像未核定，不将神农与炎帝在所有文献中一概等同，不推论人物生理事实，与 NEW 的语言学关系无关。 | Shidian Guji's transcript of 《图像本草蒙筌》 describes the Flame Emperor Shennong with a human body and an ox head. It is retained as secondary evidence of a narrative tradition. The source edition and illustration are unverified. Identification of Shennong with the Flame Emperor across texts, physical facts about the person, and a linguistic relation to NEW are outside the scope of the evidence.
New，新的。牛 niu。丑牛时辰为一天新的开始。English new adj. 新的；French nouveau adj. 新的；Chinese 牛 n.。子鼠丑牛。子不代表新，牛时辰是新的开始。另提及 Nibiru/Anunnaki 与神农氏人身牛头。原始推想仅留档：Not evidence for etymology or historical relation。 | Author's earlier note, in translation: New means 新的. 牛 niu. The time of the 丑 ox is a new beginning of the day. English new and French nouveau are adjectives meaning 新的, while Chinese 牛 is a noun. 子 is paired with the rat and 丑 with the ox. In the author's interpretation, 子 does not represent new and the ox hour is a new beginning. The note also mentions Nibiru/Anunnaki and the image of Shennong with a human body and an ox head. These earlier speculations are held for provenance and supply no etymological or historical evidence.
Nibiru／Anunnaki：Not evidence for etymology or historical relation。不进入 Historical、Phonetic-Semantic 或文化事实证据；不为它们增设无关词源链。 | Nibiru and Anunnaki supply no etymological or historical evidence. They are excluded from historical, phonetic-semantic and verified cultural evidence. No unrelated etymological chain is added.
预注册两种英语参考口音与普通话的听辨；设置匹配随机词对、new→新语义对照、知晓／不知晓文化背景的听者，以及无文化联系的音近对照。记忆收益与音系距离分别测试，词源家族去重；不从单例归纳规律。 | Preregister listening tests using two English reference accents and Mandarin. Include matched random pairs, a new → 新 semantic control, listeners with and without the cultural context, and sound-alike controls with no cultural relation. Test memory gains and phonological distance separately, deduplicate word families, and avoid inference of patterns from one case.
例句为编辑自拟，不是书证；不能把第一句译成“牛的一天”。文学上可以想象夜色中丑牛走过、一天继续展开，但须保留文学标签。 | The editor wrote the examples for illustration. They are not attestations. The first does not translate as “an ox's day.” The image of the 丑 ox passing through the night and the day continuing to unfold belongs to the literary layer.
大陆数字辞书平台；仅使用拼音、基本／详细解释及音标栏，不使用其国语辞典栏，不冒充纸本规范辞书。 | Mainland digital dictionary platform. Uses pinyin, basic and detailed definitions, and phonetic notation. The Guoyu dictionary panel and normative print editions are outside the verified scope.
华东师范大学语言文字工作委员会网页转录；韵母表后规则（5）明确 iou → iu 和 niu（牛）。它支持拼写规则，不单独证明牛的声调。 | Transcript from the East China Normal University language committee. Rule (5) after the rime table specifies iou → iu and niu (牛). It supports spelling; the tone of 牛 requires separate evidence.
博物馆展览说明与生肖图注支持子鼠、丑牛配对；不证明牛有新的词义。 | The museum exhibition text and zodiac caption support the 子–rat and 丑–ox pairings. They do not attest a sense of 牛 meaning new.
中央纪委国家监委网站文化文章，2019-07-22；仅用于通行时段换算及子时列首，不据此断言所有时代的日界。 | Cultural article on the CCDI and National Commission of Supervision website, 2019-07-22. Used for conventional time conversions and the first position of 子时. Day boundaries in different periods require separate evidence.
子初／子正日界及神农叙述的底本：平台转录有版本／OCR限制；历代通史与具体图像未核验 | Source editions for the 子初 and 子正 day boundary and Shennong narrative: the platform texts have edition and OCR limitations. Cross-period history and the specific image remain unverified.
文学愿景，不是自动翻译或词源证据。 | Literary vision only. It supplies no machine translation or etymological evidence.
词条状态沿用现行 schema 的 Draft；网页公开不代表 Published／Reviewed 状态升级。 | The entry retains its Draft status under the current schema. Public access does not promote it to Published or Reviewed.
new 的常规译义是新的；牛的基本词义属 cattle／ox／cow 类，依语境区分。直接词义等同：No／unsupported。这里的意义桥梁是间接文化联想。 | The usual translation of new is 新的. 牛 refers to cattle, an ox or a cow, depending on context. Direct semantic equivalence is unsupported. This proposed connection rests on an indirect cultural association.
新的；独立列明拉丁语词源，不因表面形式推断关系。 | 新的. The Latin etymology is recorded independently. Surface resemblance does not establish a relation.
作者原创文化—时间映射假说：牛 → 丑牛 → 夜间周期展开 → renewal／new。“子不代表新”是作者本条的映射选择，不是辞书义，也不否认日界与子时的关系。 | The author's cultural and temporal mapping hypothesis is 牛 → 丑牛 → progression of the night cycle → renewal or new. The choice to exclude 子 from this mapping reflects the author's interpretation. It leaves the calendrical relation between 子时 and the day boundary open.
保留作者“子不代表新”的限定，解释为本条选取牛的创作意图；不改写成历史定义。Primary Mapping 仅一个：new → 牛 niú。 | The author's qualification about 子 explains the creative choice of 牛 in this entry. The only Primary Mapping is new → 牛 niú.
D／低置信度：按现行 Mapping Framework 属于创造的符号桥梁；模板也将创造关系列为 D。未来实验计划不自动将其升为 C。 | D, low confidence. The current Mapping Framework and template classify created symbolic relations as D. A future experiment plan does not promote this entry to C.
发现层记录各自词义、音段和已见文化资料；创造层提出丑牛与更新的桥梁；转换层把语言变为音乐般的文学意象。三者不能互相代替验证。 | Discovery records the individual senses, sound segments and cultural sources consulted. Creation proposes an association between 丑牛 and renewal. Transformation turns language into literary imagery of music. Each layer requires its own verification.
英语 new 承接中古英语 newe／new／nywe 和古英语 nīowe／nīewe／nēowe；Merriam-Webster 上溯至日耳曼语拟构 *neuja- 及印欧语拟构 *neu̯i̯o-、*neu̯o-。法语 nouveau 来自拉丁语 novellus，后者由 novus 派生。拉丁语基础词与英语词的印欧词族关系有独立辞书依据；二者均不据此与牛建立历史关系。 | English new continues Middle English newe, new and nywe and Old English nīowe, nīewe and nēowe. Merriam-Webster traces it to reconstructed Germanic *neuja- and Indo-European *neu̯i̯o- and *neu̯o-. French nouveau comes from Latin novellus, derived from novus. Dictionary evidence independently supports the Indo-European family relation between the Latin base and the English word. It establishes no historical relation to 牛.
以上印欧词族关系属于独立词源研究，不延伸到牛。星号表示拟构形式；古／中古英语的具体分期、方言音值与音变年代未核验，标 pending；不把历史拼写当作 IPA，也不把现代 /njuː/ 倒投到古英语。 | The Indo-European word family belongs to independent etymological research and does not extend to 牛. Asterisks mark reconstructed forms. Exact Old and Middle English periods, dialect pronunciations and dates of sound changes remain pending. Historical spelling is distinct from IPA, and modern /njuː/ is not projected back onto Old English.
表面音近：UK /njuː/ 评为中等，US /nuː/ 评为有限至中等；这是定性编辑评估，不是测量分数。共同点是 /n/；英式 /j/ 与普通话介音近似，美式参考读音没有该音。英语 /uː/ 与普通话 iou 韵母及其元音运动不同；普通话阳平也没有英语词汇声调对应。 | Surface sound resemblance is qualitatively rated moderate for UK /njuː/ and limited to moderate for US /nuː/. The shared segment is /n/. UK /j/ resembles the Mandarin glide, while the US reference form has no such segment. English /uː/ differs from the Mandarin iou rime and its vowel movement. The Mandarin rising tone has no English lexical-tone counterpart.
已核验的文化背景：子—鼠、丑—牛；通行换算子时 23:00–01:00、丑时 01:00–03:00。《宾退录》平台转录区分子时前后部分的日期归属，并辨析是否一入子时就换日；这说明存在历史辨析，不能据此宣布历代统一制度。 | The verified cultural background pairs 子 with the rat and 丑 with the ox. The conventional clock equivalents are 23:00–01:00 for 子时 and 01:00–03:00 for 丑时. The platform transcript of 《宾退录》 discusses the calendar dates assigned to the two halves of 子时 and whether the date changes at its opening. This documents a historical discussion, with practices across periods still to be established.
钟点是现代通行换算，不把古代地方太阳时等同于今天统一时区。《宾退录》转录存在讹字，底本校勘 pending；这里只概述子初／子正辨析。未找到合格依据证明丑时普遍是日界；丑时是子时之后的夜间时段。 | The clock values use the modern convention. Historical local solar time is distinct from modern standardized time zones. The platform's 《宾退录》 transcript contains errors and collation against its source edition remains pending. This entry summarizes only the distinction between 子初 and 子正. No qualified evidence establishes 丑时 as a general day boundary. It is the night period following 子时.
现代参考读音的特征比较；不是声学测量 | Qualitative feature comparison of modern reference pronunciations
i 介音；更接近保留 yod 的英语 | i glide, closer to English varieties that retain yod
iou → iu；并非同一个长单元音 | iou → iu, distinct from a long monophthong
收尾元音运动；无辅音韵尾 | Final vowel movement with no consonantal coda
阳平；普通话常规标值 35 | Rising tone, conventionally 35 in Standard Mandarin
牛无已核验的“新”标准义；音近可能偶然；作者文化桥梁不证明历史同源。 | No verified standard sense of 牛 means new. The sound resemblance could be coincidental. The author's cultural association does not establish cognacy.
未来可纳入 phonetic-cultural mapping benchmark；当前 experiments 为空、无结果，不声称单案例证明规律。 | A future phonetic and cultural mapping benchmark could include this case. The experiments field is empty and there are no results. A single example does not establish a pattern.
Author: Jinkai Liu。欢迎提供规范辞书具体条目、明确底本、口音录音、反例及实验设计。 | Author: Jinkai Liu. Specific normative dictionary entries, identifiable source editions, accent recordings, counterexamples and experimental designs are welcome.
牛现代规范音义：未取得具体条目；汉典与拼音方案仅在各自范围内支持 | Modern standard pronunciation and meaning of 牛: specific print entries were unavailable. The Han Dian entry and Hanyu Pinyin Scheme support only their respective claims.
牛历史字义与古音：不引用未见条目，不在本条拟构古汉语音 | Historical senses and pronunciation of 牛: no citations from unseen entries and no reconstruction of Old Chinese in this entry.
`),
    "zh-Hans": phrasePairs(`
Nibiru／Anunnaki：Not evidence for etymology or historical relation。 | Nibiru／Anunnaki：不作词源或历史关系证据。
Accessed 2026-09-13 | 查阅于 2026-09-13
Dictionary word history; reconstructed forms are models, not recordings. | 词典词史；拟构词形是研究模型。
Indexed dictionary entry text retrieved; direct page body was unavailable. Latin novellus derives from novus. | 已取得索引的词典条目文字，无法直接访问正文。拉丁语 novellus 派生自 novus。
UK and US dictionary reference pronunciations, not every speaker or accent. | 词典所列英式、美式参照读音，范围限于这些参照。
User-provided manuscript in this task; not independent linguistic evidence. | 本任务中用户提供的手稿，属于作者原文出处。
Repository rubric: D covers symbolic/created relations; C covers experimental patterns. | 仓库评级准则：D 涵盖符号和创造关系；C 涵盖实验模式。
English new historical phonetic stages：Historical spellings and etymology verified, but exact Old/Middle English IPA and dated sound-change sequence not verified; modern /njuː/ not projected backward | 英语 new 的历史语音阶段：历史拼写及词源已核验；古英语、中古英语的确切 IPA 与音变年代序列未核验，现代 /njuː/ 不用于倒推。
Language Book · Second-Pipeline Pilot · Jinkai Liu | 语言书 · 第二流程试点 · Jinkai Liu
Evidence Status: Candidate · D (entry mapping only). Featured selection is editorial, not an evidence grade. Pending is a valid research result. | 证据状态：候选 · D（仅指词条映射）。精选由编辑决定，证据等级独立记录。待核也是有效的研究结果。
new ↔ 牛 niú: limited modern sound observation; 牛 has no ordinary NEW meaning. Semantic fit is weak; culture cannot raise phonetic evidence. | new ↔ 牛 niú：有限的现代音近观察。牛没有 NEW 的一般词义，语义吻合度弱。文化联想无法提高语音证据等级。
牛 → 丑牛 → 时辰: Chinese Cultural Classification. 子时为首；丑时约 01–03 时. Sequence, calendrical day boundary and historical systems are distinct. | 牛 → 丑牛 → 时辰：汉语文化分类。子时列首，丑时约为 01–03 时。时辰次序、历法日界和各时期制度须分别讨论。
Counterinterpretation: new → 新 is the standard meaning. 丑牛 does not prove a sound relation or lexical etymology; 丑时 is not objectively the beginning of the day. | 反向解释：new → 新是通用译义。丑牛无法证明语音关系或词源，丑时作为普遍日界也缺乏依据。
Pending: Mainland printed entries, ancient-text collation, period-specific day boundaries, independent phonetic/cultural experiments. Candidate D / Low / Draft remain unchanged. | 待核：大陆纸本条目、古籍校勘、各时期的日界及独立语音和文化实验。保留候选 D、低置信度、草稿状态。
Provenance only. Earlier wording is retained for comparison; the frozen classifications above govern the current entry. Historical interpretations below are not newly endorsed. | 以下仅作出处存档，保留旧表述供比较。当前词条采用上方冻结分类，未重新确认下列历史解释。
牛 has no supported standard NEW sense in the consulted lexical entry; print normative entry verification remains pending. | 已查辞书未提供支持牛具有 NEW 标准义项的证据，规范辞书纸本的具体条目仍待核查。
Selecting one attractive pair invites selection bias; English new and French nouveau are not independent etymological replications. | 只挑选一组有吸引力的词对会带来选择偏差。英语 new 与法语 nouveau 不能作为独立的词源重复验证。
“新的开始” is Author’s Cultural/Semantic Interpretation, not the factual start of every traditional day. | 「新的开始」是作者的文化与语义诠释。历代日界仍需分别核查。
Independent English etymology; modern resemblance may be accidental. | 英语有独立词源；现代音近可能是巧合。
Yod-dropping / accent selection changes the comparison. | /j/ 的脱落及所选口音会影响比较。
Mandarin iou rime and rising tone are unmatched; spelling is not sound. | 普通话的 iou 韵母和阳平未找到对应；拼写无法代替读音。
The zodiac-to-renewal bridge is authored; cultural facts do not prove cognacy. | 生肖到更新的联想由作者提出；文化事实无法证明同源。
`),
  },
});
