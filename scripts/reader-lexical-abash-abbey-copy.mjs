import { phrasePairs as pairs, lexicalCopy, lexicalParallel } from "./reader-lexical-copy-tools.mjs";

export const abashCopy = lexicalCopy("ABASH", {
  parallel(html, zh) {
    return lexicalParallel(html, zh).replace(/(<p\b[^>]*>)([^<>]+) · ([\p{Script=Han}][^<>]*[。！？])<\/p>/gu,
      (node, open, en, chinese) => /[.!?]$/.test(en) ? open + (zh ? chinese : en) + "</p>" : node);
  },
  en: pairs(`
Standard Translation · 标准翻译 · Supported：使窘迫 · 使难为情 · 使失去从容 | Standard translation (Supported): embarrass, make uncomfortable, disconcert.
使窘迫、使羞愧、使局促不安 | embarrass, make ashamed, or disconcert
语言桥梁、音乐式转化、葡萄园与瑪娜花属于作者的文学及方法论愿景。它们可以启发映射，但不构成规律语音对应、同源关系或 | Language bridges, music-like conversion, a vineyard and manna flowers are part of the author’s literary and methodological vision. They can inspire mapping without establishing regular sound correspondence, cognacy, or
历史切分的证据。 | evidence for that historical segmentation.
记载另一个已废用的 | records a separate, obsolete
“感到窘迫”：中古英语 | “to be disconcerted”: Middle English
缩自 | is a shortening of
— 现代义及平台转录的《说文解字》《广韵》等材料。 | — Modern senses and platform transcriptions from the Shuowen Jiezi and Guangyun, among others.
— 现代义及平台转录的普驾切、普伯切等音韵材料。 | — Modern senses and platform transcriptions of phonological entries including 普驾切 and 普伯切.
Supported — 猛击／狠打；依语境可译猛撞、砸 | Supported — strike or hit forcefully. Context can suggest crash against or smash.
使窘迫／失措 ↔ 猛击 | embarrass or disconcert ↔ strike hard
Language Book Mapping 是 | The Language Book mapping is
，保持 Candidate、C 级、Low confidence。这里不是“abash＝拍”。相关词 | , still Candidate, Level C and Low confidence, without equating abash with 拍. The related word
的标准译义为使窘迫、使羞愧、使局促不安； | has the ordinary sense of embarrassing, shaming or disconcerting.
是独立汉语内部候选。Historical Relation = Not claimed。 | is a separate candidate association within Chinese. Historical Relation: Not claimed.
通向宇航时代的语言桥梁 · A Bridge Toward the Spacefaring Age | A Bridge Toward the Spacefaring Age
文学可以连接原本不相干的事物；研究则负责判断这种连接是否具有可重复的结构。 | Literature may connect what appears unrelated. Research tests whether the connection reveals a repeatable structure.
`),
  "zh-Hans": pairs(`
Literature may connect what appears unrelated; research asks whether the connection reveals a repeatable structure. | 文学可以连接原本无关的事物，研究负责判断这类连接能否揭示可重复的结构。
Standard Translation · 标准翻译 · Supported：使窘迫 · 使难为情 · 使失去从容 | 通用译义（有支持）：使窘迫／使难为情／使失去从容
Mapping Status: Candidate · Level C · Low confidence · Historical Relation: Not claimed | 映射状态：候选 · C 级 · 低置信度 · 未主张历史关系
Related historical correction; standard meaning: embarrass / disconcert. | 相关历史纠错；通用译义为使窘迫／使失去镇定。
Standard meaning: hit / strike violently. Origin uncertain. | 通用译义：猛击／狠打。词源不确定。
Hand-striking / pat / beat; context affects force. Language Book candidate. | 手击／拍打；力度取决于语境。属于语言书候选。
ABASH ↔ 怕: psychological Phonetic-Semantic Candidate; NOT etymology. | ABASH ↔ 怕：心理域音义候选，未作为词源。
Active Association Principle / Cognitive-Pedagogical, NOT etymology. | 主动联系原则／认知教学，与词源分开。
b–p–m–f Consonant-Group Hypothesis / Phonetic-Semantic Candidate, NOT historical cognacy. | b–p–m–f 辅音组假说／音义候选，未主张历史同源。
Pre-register the sample and coding, publish positive and negative cases, compare random and matched controls, and test on held-out data. Avoid cherry-picking. No counterexample corpus has yet been collected; this does not imply that counterexamples are absent. | 预注册样本和编码，发布正例与反例，比较随机及匹配对照，并用留出数据验证。避免选择性采样。反例语料目前尚未收集，不代表没有反例。
`),
  parts: {
    en: pairs(`
文学可以连接原本不相干的事物；研究则负责判断这种连接是否具有可重复的结构。 | Literature can connect unrelated things. Research examines whether the connection reveals a repeatable structure.
查看主动联系说明 → | Read the Active Association explanation →
主动联系： | Active Association:
作者提出的认知与记忆桥梁 | author-proposed cognitive and mnemonic bridge
认知／创作方法；不是 Evidence / Historical method。 | cognitive or creative method, separate from evidence or historical method.
主动联系原则：学习者或语义映射者可以主动连接在形式或语义上具有启发性的表达，作为认知与记忆桥梁，但这种主动联系必须与历史词源关系分开标注。 | Active Association is labeled separately from historical etymology.
怕 pà 仅保留现代 abash 的有限音义候选；BASH ↔ 拍是独立 lexical query / Research comparison，不是 ABASH 的主依据或历史祖先。 | 怕 pà remains a limited sound–meaning candidate for modern abash. BASH ↔ 拍 is a separate lexical query and research comparison, outside the main support and historical ancestry of ABASH.
有限心理域 Candidate：恐惧不等于窘迫，状态不等于使动；不是标准翻译，也未选为 Featured。 | Limited psychological-domain Candidate. Fear and embarrassment differ, as do state and causation. It is neither the standard translation nor selected Featured.
ABASH ↔ 怕 pà — 心理域音义候选。abash 标准义为使窘迫／使难为情／使失去从容；怕为畏惧／害怕。两者不完全同义，不是标准翻译。候选交集为 psychological discomfort / loss of composure / fear-related affect；语义强度 low-to-moderate。害怕不必窘迫，窘迫也不必害怕。 | ABASH ↔ 怕 pà is a sound–meaning candidate in the psychological domain. Abash ordinarily means embarrass, make uncomfortable, or disconcert, while 怕 means fear or be afraid. This is not a standard translation. The overlap is psychological discomfort, loss of composure and fear-related affect, with low-to-moderate semantic strength. Neither fear nor embarrassment entails the other.
abash 中 /ə/ 之后的 /b/（不是词首 b）与怕 pà 的 p /pʰ/ 作为 b↔p 候选，链接 HYP-BPMF-CONSONANT-GROUP。片段选择须预先规定；清浊、送气、元音、词末 /ʃ/ 与声调不同。Candidate／C／Low confidence；Historical Relation: Not claimed。不主张历史音变或英汉同源。 | The medial /b/ after /ə/ in abash and p /pʰ/ in 怕 pà are a candidate b↔p comparison linked to HYP-BPMF-CONSONANT-GROUP. Specify segment selection in advance. Voicing, aspiration, vowel, final /ʃ/ and tone differ. Candidate, Level C, Low confidence. No historical sound change or English–Chinese cognacy is claimed.
两个候选分别链接同一个辅音组假说，不构成历史链。 | The two candidates link independently to the same consonant-group hypothesis and do not form a historical chain.
保留作者旧笔记与“拍下让人惊讶”的认知联想； | The earlier author note and the cognitive association of a strike producing surprise are preserved.
将其早期词史联系到张口、惊愕。现代核心义是使窘迫／局促不安；不能简单分析为现代 | connects the earlier word history to gaping and amazement. The modern core sense is to embarrass or disconcert and cannot simply be analyzed as modern
2026-09-07 独立复核：Merriam-Webster 记中古英语 abaissen／abaschen，经盎格鲁法语 abaiss-／abair（由 esbaer 改形；欧洲大陆古法语 esbahir）。American Heritage 亦记古法语 esbahir；Etymonline 对更深层张口／拟声解释保留不确定性。abahir 不是拉丁语词源。猛击义 bash 在 Merriam-Webster 中起源不明，Etymonline 提出斯堪的纳维亚或拟声可能，不能确定为古英语来源。标准分析不支持现代 a- + bash(hit)；拼写相似不是派生证据，也不证明绝对无关。 | Independent review, 2026-09-07. Merriam-Webster records Middle English abaissen and abaschen through Anglo-French abaiss- and abair, altered from esbaer, with continental Old French esbahir. American Heritage also gives esbahir. Etymonline leaves the deeper gaping or imitative explanation uncertain. Abahir is not a Latin source. For bash meaning strike, Merriam-Webster gives an unknown origin and Etymonline offers possible Scandinavian or imitative origins; Old English origin is unconfirmed. The standard analysis does not support modern a- + bash (hit). Spelling resemblance establishes neither derivation nor absolute unrelatedness.
这一历史缩略关系不能转用于现代“猛击”义。因此不笼统写成“所有 bash 与 abash 完全无关”，也不写“猛击义 bash 发展成 abash”。 | The historical shortening does not transfer to the modern striking sense. It supports neither blanket unrelatedness nor a derivation of abash from bash meaning “strike.”
对猛击义列“起源不明”、首见 1744； | gives an unknown origin and first use in 1744 for the striking sense;
列 1640 年代，并提出斯堪的纳维亚来源或独立拟声形成的可能。这里保留来源分歧与不确定性，不把推测定为词源事实。 | gives the 1640s and proposes possible Scandinavian origin or independent imitative formation. The sources differ and the possibilities remain unresolved.
bash 表达有力击打。“拍”的一般手击、拍打义支持动作域比较；不能把“拍”一概限于轻拍，也不能把所有“拍”的用法都译为 bash。 | bash means strike with force. The general hand-striking senses of 拍 support a comparison in the action domain. 拍 is not limited to light pats, and bash does not translate every use of 拍.
链接 Jinkai Liu 既有辅音组假说。英语 /b/ 与普通话 p /pʰ/ 均可比较发音部位，但清浊、送气、韵部、词末 /ʃ/ 与声调差异仍须评估；这不是历史音变或同源主张。 | Linked to Jinkai Liu’s existing consonant-group hypothesis. English /b/ and Mandarin p /pʰ/ can be compared by place of articulation. Voicing, aspiration, rhyme, final /ʃ/ and tone still require evaluation. This makes no claim of historical sound change or cognacy.
共享动作域具有比较价值；规律声音对应与跨样本重复性尚未建立。维持既有 C 级，不以一个正例提升 b-p-m-f 规则等级。 | The shared action domain has comparative value. Regular sound correspondences and repeatability across samples are unestablished. Level C is retained; one positive case does not increase the grade of b-p-m-f.
“拿砖拍他。”作者报告天津／北方口语中此处“拍”可表达有力击打。此次未找到可直接核验这一地域用法的可靠方言词典条目，故保留作者使用观察身份； | “Hit him with a brick.” The author reports that 拍 can mean forceful striking in Tianjin or northern colloquial speech. The review found no reliable dialect-dictionary entry directly verifying this local use, so it remains an author usage observation;
不能代替天津方言核验。 | cannot substitute for dialect verification in Tianjin.
ABASH ↔ BASH — 主动联系／认知桥梁。Jinkai Liu 提出；属于认知／教学／创作方法，不属于历史证据。学习者可把 BASH 想象为突然的物理冲击，把 ABASH 联系到被弄得失措／窘迫：PHYSICAL IMPACT → PSYCHOLOGICAL DISCONCERT。这是记忆桥梁，不是 abash 的定义，也不是说窘迫必须由击打引起。abash 与猛击义 bash 的历史关系：未确立／本分析不作派生；不是 a- + bash(hit)。 | Jinkai Liu proposes ABASH ↔ BASH as an active cognitive association for teaching or creation. Learners can imagine BASH as a sudden physical impact and ABASH as being disconcerted or embarrassed: PHYSICAL IMPACT → PSYCHOLOGICAL DISCONCERT. This is a memory aid rather than a definition or an assertion that embarrassment requires a blow. No historical derivation from bash meaning hit is established, including a- + bash.
保留主 mapping；它与英语内部的主动联系是两种关系，不合成为 abash → bash → 拍 的历史发展链。 | Retain the primary mapping as separate from the active association within English. Neither forms a historical sequence abash → bash → 拍.
ABASH ↔ 怕 pà（心理域）与 BASH ↔ 拍 pāi（动作域）分别链接 b↔p 假说；ABASH ↔ BASH 只保留主动认知联系。 | ABASH ↔ 怕 pà in the psychological domain and BASH ↔ 拍 pāi in the action domain link independently to the b↔p hypothesis. ABASH ↔ BASH remains an active cognitive association.
《说文》所收异体“𢫦”释为“拊也”，从手、百声；《广韵》记普伯切，滂母、入声、陌韵。现代“拍”也用于“拍照”。 | The Shuowen glosses the variant 𢫦 as 拊也, with 手 as semantic component and 百 as phonetic component. Guangyun records 普伯切, pang initial, entering tone, and mo rhyme. Modern 拍 also means take a photograph.
CUHK：从心、白声；早期有淡泊／无为义。《广韵》并列普駕切（滂母、去声、禡韵）与普伯切（滂母、入声、陌韵）。畏惧义见《玉篇》。CUHK 保留两说：畏惧义与淡泊义属同形字，或畏惧用法与“怖”的口语音有关；不将两义直接串成已确立派生。 | CUHK records 心 as semantic component and 白 as phonetic component, with earlier senses of detachment or nonaction. Guangyun lists 普駕切 (pang initial, departing tone, ma rhyme) and 普伯切 (pang initial, entering tone, mo rhyme). The fear sense appears in Yupian. CUHK retains two views: fear and detachment are homographs, or the fear usage is linked to the spoken pronunciation of 怖. Neither establishes direct derivation of one sense from the other.
现代普通话 pāi／pà 的接近，连同共享声符，只能支持进一步比较；不能据此断言两字同源、派生或存在固定的“动作→情绪”历史链。 | The similarity of modern Mandarin pāi and pà, alongside their related phonetic components, supports further comparison only. It does not establish cognacy, derivation or a fixed historical chain from action to emotion.
是动作与心理反应的候选认知序列，不是 etymological chain；并非每次击打都会导致惊吓、害怕或窘迫。 | is a proposed cognitive sequence from action to psychological response. It is not an etymological chain, and not every blow causes fright, fear or embarrassment.
Etymological-family deduplication｜词源家族去重：abash ↔ 怕 与 bash ↔ 拍 分别记录为两个候选观察，只有词源家族独立性核验通过，才能在实验中计作两个独立观察。当前独立性待核验；bash 深层来源仍未定。现代拼写相似与 Active Association 既不合并历史家族，也不证明家族独立。同一词根的多项派生仅计一个家族；保留正例、反例、随机及匹配控制基线。预注册片段位置（abash 词中 b 与 bash 词首 b）、语义评分及排除条件，对未定家族报告敏感性分析。Experiment Status: Planned / Not run；无结果。 | Deduplication by etymological family: abash ↔ 怕 and bash ↔ 拍 are separate candidate observations, but count independently only after verifying family independence. That verification and the deeper source of bash are pending. Modern spelling and Active Association establish neither family identity nor independence. Count derivatives of one root as one family, retain positive and negative cases and random and matched baselines, and preregister segment position, semantic rating and exclusions. Report a sensitivity analysis for unresolved families. Experiment planned, unrun, with no results.
两个选择的候选不构成规则证明。预先规定词表、语义判定、词首 b ↔ p/m/f 比较范围及排除条件；不按语义相似度挑选样本。收集正例、反例、随机配对与匹配控制基线，盲评并比较 | Two selected examples do not prove a rule. Prespecify the vocabulary, semantic criteria, scope of initial b ↔ p/m/f and exclusions. Avoid sampling by semantic similarity. Collect positive cases, counterexamples and random and matched controls, then score blindly and compare
。控制词频、词长、词性、多义性、借词及谱系依赖，报告样本数、置信区间和留出集表现。分别报告 b↔p、b↔m、b↔f；本例尚未提供 m/f 支持。 | . Control frequency, length, part of speech, polysemy, borrowing and genealogical dependency. Report sample sizes, confidence intervals and holdout performance, with separate results for b↔p, b↔m and b↔f. This case supplies no m/f support.
最新作者观察 · Jinkai Liu，2026-09-07：abash↔怕 与 bash↔拍 可作为两个 b↔p 候选；旧笔记仍保留，独立更正见历史轨。 | Author’s latest observation, Jinkai Liu, 2026-09-07: abash↔怕 and bash↔拍 can be two b↔p candidates. Earlier notes are retained; see the history track for independent corrections.
实验与词条双向链接： | Two-way links between the experiment and entry:
。这是一份未来实验计划，不改动已冻结的实验包。 | . This is a future experiment plan. The frozen experiment package is unchanged.
“拍”是特色映射候选；具体翻译仍须由句子语境决定。 | 拍 is a featured mapping candidate. Actual translation depends on the sentence context.
`),
    "zh-Hans": pairs(`
Anglo-French abair / esbaer (Old French esbahir) | 盎格鲁法语 abair／esbaer（古法语 esbahir）
Old French baer → esbaer/esbahir and Anglo-French abair | 古法语 baer → esbaer／esbahir 及盎格鲁法语 abair
(variant routes; not a + bash) | （有异形路径，未采用 a＋bash 分析）
Candidate hypothesis · Planned / Not run · No results | 候选假说 · 已规划／未运行 · 无结果
Active Association Principle｜主动联系原则: A learner or mapper may deliberately connect formally or semantically suggestive expressions as a cognitive bridge, while keeping that association separate from historical etymology. | 主动联系原则：学习者或映射者可将形式上或语义上具有启发性的表达联系起来，形成认知桥梁，并与历史词源区分记录。
Medieval French; variant relations, not a single ordered spelling ladder | 中世纪法语；异形关系并非单一顺序的拼写阶梯
Modern English; exact dates Pending | 现代英语；确切日期待核
Existing review retained. No forced Chinese winner; unresolved evidence remains Pending. | 保留现有审核，不强选汉语首选项。尚未解决的证据仍待核。
astonishment / loss of composure | 惊愕／失去镇定
embarrass / disconcert | 使窘迫／使失去镇定
GAPE → AMAZEMENT / LOSS OF COMPOSURE → EMBARRASS / DISCONCERT | 张口 → 惊愕／失去镇定 → 使窘迫／使失去镇定
Via Middle English abaissen/abaschen, recorded from 14th century; not a + bash. | 经 14 世纪起有书证的中古英语 abaissen／abaschen 借入，与 a＋bash 分析有别。
Prefix formation and substitution described differently by MW/AHD; gape to amazement. Fear is not a necessary intermediate sense. | MW 与 AHD 对前缀构成和替换的说明不同，张口至惊愕之间并不一定经过恐惧义。
Semantic control only; precise Mainland print entry Pending. | 仅作语义对照；大陆纸本具体条目待核。
Only medial /b/ is selected for the b/p feature; whole-word sounds differ. | b/p 特征仅选用词中 /b/，整词声音有别。
Standard translation; separate from 怕 Candidate. | 通用译义，与“怕”的候选身份分开。
Existing feature comparison retained; no acoustic measurement. | 保留现有特征比较，未进行声学测量。
`),
  },
});

const abbeyStage = "Historical abbā = father → 爸 Candidate；不是现代 abbey 的标准翻译。亲属词偶合／儿童发音是替代解释，不是本词对已证明的起源。";
export const abbeyCopy = lexicalCopy("ABBEY", {
  parallel(html, zh) {
    return lexicalParallel(html, zh)
      .replace(/<p>((?:The bud,|This is a family\/semantic summary,|The family ultimately|Select 爸 for FATHER|Kinship control:|父 \/ 爸 \/ 爹 \/ 爷 vary)[^<>]+)<\/p>\s*<p(?: lang="zh-Hans")?>([^<>]+)<\/p>/g,
        (_, en, chinese) => "<p>" + (zh ? chinese : en) + "</p>")
      .replace(/(<p>)([^<>]+) · ([\p{Script=Han}][^<>]*[。！？])<\/p>/gu,
      (node, open, en, chinese) => /[.!?]$/.test(en) ? open + (zh ? chinese : en) + "</p>" : node);
  },
  en: pairs(`
修道院是灵魂修持、生长出玫瑰蓓蕾的圣所。 | Literary translation: The abbey is a sanctuary where the soul cultivates itself and rosebuds grow.
这个词应该从犹太教的阿比而来 | The word should come from 阿比 in Judaism.
英语：abbey [&#39;æbi] n. 修道院。法语：abbaye n. 修道院；abbé n. 修道院院长；abbesse n. 女修道院院长。汉语候选：比 bi；笔 bi；以及文学候选‘蓓 bei／蓓蕾’。解释：这个词应该从犹太教的阿比而来。而比或许是用笔 bi 的意思。或者解释成蓓 bei、蓓蕾；这里用一个蓓蕾的蓓字对应，因为修道院是人的灵魂的修持，而生长出绚丽的玫瑰的蓓蕾的圣所。 | Translation of the original author note: English abbey ['æbi], noun, monastery. French abbaye, monastery; abbé, abbot; abbesse, abbess. Proposed Chinese forms are 比 bi and 笔 bi, with 蓓 bei or 蓓蕾 as literary candidates. The author suggests a source in 阿比 in Judaism and associates 比 with 笔 bi, a writing instrument. The alternative literary reading uses 蓓 from “bud,” imagining an abbey as a sanctuary of spiritual cultivation where brilliant rosebuds grow.
`),
  "zh-Hans": pairs(`
Original Author Hypothesis | 原始作者假说
爸: root candidate + kinship control | 爸：词根候选及亲属词对照
ABBEY in Mapper | 映射器中的 ABBEY
Legacy Recalibration report / template / queue | 旧记录校准报告／模板／队列
Kinship Calibration / Control | 亲属词校准／对照
Compare source-language consonant with Chinese pronunciation | 比较来源语辅音与汉语读音
Mapping Level: Weak / Low confidence candidate; Schema grade Unrated. Semantic fit FATHER: High. Surface sound resemblance: salient but partial. Historical relation: Not claimed. These are editorial assessments, not experimental scores. | 映射层级：弱／低置信候选；数据结构评级未评定。“父亲”义契合度高，表面音近显著但仅为局部。未主张历史关系。这里是编辑评估，未取得实验分数。
b ↔ b / b-p-m-f candidate group. Pinyin b in bà represents unaspirated /p/. Comparison labels are not identical IPA values. Gemination, vowels, syllable structure and tone require independent evaluation; no sound law established. | b ↔ b／b-p-m-f 候选组。bà 的拼音 b 表示不送气 /p/，比较标签不代表相同国际音标。重辅音、元音、音节结构及声调须独立评估，未确立音变规律。
Earliest dated witnesses for each term; distinguish source composition from surviving edition | 核对每个词的最早断代书证，区分成书时间与现存版本。
Old/Middle Chinese reconstructions with named systems; dialect location/date/transcription | 注明上古／中古音拟构体系，方言注明地点、年代及转写。
Aramaic period-specific phonology and family-deduplicated non-kinship controls | 按时代区分阿拉姆语音系，并使用按语族去重的非亲属称谓对照。
Preregister semantic selection independently of sound; blinded sound ratings; retain 父/爹/爷 regardless of group fit; compare kinship and non-kinship baselines, unrelated /ba,pa,ma/ items and shuffled meaning controls; count abbey/abbaye/abbé/abbot/abbess as one historical family; do not constrain Chinese-internal semantic paths. | 独立于语音预注册语义筛选，实行语音盲评，无论分组是否匹配均保留父／爹／爷。比较亲属及非亲属基线、无关的 /ba, pa, ma/ 形式和打乱语义的对照。abbey／abbaye／abbé／abbot／abbess 计为一个历史词族，汉语内部语义路径不设分组限制。
`),
  parts: {
    en: [[abbeyStage, "Historical abbā means father and is compared with 爸 as a Candidate. It is not the standard translation of modern abbey. Similar kinship vocabulary or childhood articulatory patterns are alternative explanations; neither is established as the origin of this pairing."], ...pairs(`
Modern abbey = 修道院；historical abbā = father → 爸 bà Candidate。历史来源音值 Pending，不能把转写当 IPA。父／爹／爷分读义留 Research，阿比 Pending。 | Modern abbey translates as 修道院. Historical abbā “father” → 爸 bà is Candidate. Historical sound values are pending; transliteration is not IPA. 父, 爹 and 爷 retain separate readings and senses in Research, and 阿比 remains pending.
abbaye / abbé / abbot / abbess / abba：同一历史词族的不同形式与角色，不增加独立 Published entry 数。 | abbaye, abbé, abbot, abbess and abba are different forms and roles in one historical family. They do not raise the count of independently published entries.
蓓／蓓蕾：Literary / Cognitive Association · Published / Author-proposed · NOT etymology。 | 蓓 / 蓓蕾 is a Literary / Cognitive Association, published and author-proposed with no etymological status.
比／笔：weak phonetic / author observations；缺少独立语义证据，不作为 primary mapping。 | 比 and 笔 are weak phonetic author observations. Independent semantic evidence is absent and neither is a primary mapping.
欢迎提交独立词源、方言材料与反例。 | Independent etymological evidence, dialect material and counterexamples are welcome.
`)],
    "zh-Hans": [[abbeyStage, "历史 abbā 的父亲义 → 爸，属候选。现代 abbey 的通用译义另行记录。亲属词偶合或儿童发音为替代解释，尚未证明是该词对的起源。"], ...pairs(`
English abbey ← Anglo-French / Old French abbeie / abaïe (also abeie / abbaye) ← Late / Medieval ecclesiastical Latin abbatia ← Latin abbas ← Greek abbas ← Aramaic abba “father / my father” | 英语 abbey ← 盎格鲁法语／古法语 abbeie／abaïe（又作 abeie／abbaye）← 晚期／中古教会拉丁语 abbatia ← 拉丁语 abbas ← 希腊语 abbas ← 阿拉姆语 abba“父亲／我的父亲”
Aramaic abbā → Late Greek abbâs → Late Latin abbās / abbāt- → Medieval Latin abbātia → Anglo-French abeie/abbaye | 阿拉姆语 abbā → 晚期希腊语 abbâs → 晚期拉丁语 abbās／abbāt- → 中古拉丁语 abbātia → 盎格鲁法语 abeie／abbaye
derivation from LATE-LATIN: Institution/office formation from abbāt-; no required Chinese mapping. | 派生自 LATE-LATIN：机构／职务义由 abbāt- 构成，不要求汉语映射。
borrowing from MEDIEVAL-LATIN: Via Anglo-French abeie/abbaye and Middle English. English abbot is a related word, not an ancestor. | 借自 MEDIEVAL-LATIN：经盎格鲁法语 abeie／abbaye 和中古英语。英语 abbot 是相关词，未作为祖形。
Editorial Chinese translation; English institution sense supported by MW. Mainland print entry Pending. | 汉语编辑译义；MW 支持英语机构义；大陆纸本条目待核。
root candidate + kinship control · ABBEY in Mapper · Legacy Recalibration report / template / queue | 词根候选及亲属词对照 · 映射器中的 ABBEY · 旧记录校准报告／模板／队列
Historical-unit Phonetic-Semantic Candidate · Candidate · Low confidence | 历史成分音义候选 · 候选 · 低置信度
Aramaic historical source; dialect and first attestation Pending | 阿拉姆语历史来源，方言和最早书证待核
Late Antiquity; exact attestation Pending | 古代晚期；确切书证待核
Existing review retained. No forced Chinese winner; unresolved evidence remains Pending. | 保留现有审核，不强选汉语首选项。尚未解决的证据仍待核。
ABBA (FATHER) → ABBAS / ABBOT / ABBÉ (SPIRITUAL FATHER / MONASTIC SUPERIOR) → ABBATIA / ABBAYE / ABBEY (office/institution → monastery) | ABBA（父亲）→ ABBAS／ABBOT／ABBÉ（属灵之父／修道院长）→ ABBATIA／ABBAYE／ABBEY（职务／机构 → 修道院）
Ordinary translation: abbey → 修道院／修院；do not translate the whole word as 爸. | 通用译义：abbey → 修道院／修院。根级比较中的“爸”不翻译整词。
Via Late Greek abbâs; spiritual father/title distinguished from biological father. | 经晚期希腊语 abbâs 借入；属灵之父或称谓与生身父亲分开。
Chapter/source | 章节／来源
Meaning control for father; not an undifferentiated synonym for abbey. | 父亲义的语义对照；不能直接等同于 abbey。
Raw phonetic observation only; original script, language and referent unresolved. | 仅为原始语音观察；原文字形、语言及指称尚未确定。
Standard translation of the institution; not father. | 机构义的通用译义，与父亲义分开。
Existing feature comparison retained; no acoustic measurement. | 保留现有特征比较，未进行声学测量。
`)],
  },
});
