import { legacyMeaningsEnglish } from "./reader-legacy-meaning-translations.mjs";

// Original-language keys are exact so editorial changes cannot silently
// inherit a translation for a different research claim.
export const diachronicReasons = [
  ["Structural-Semantic Mapping：whole/unity 与指定古籍语境的空间—时间结构比较；不是逐字同构，不是唯一造词过程或所有古代用法。", "Structural-semantic mapping: compare whole/unity with the space–time structure in the specified early textual contexts. This does not establish word-for-word isomorphism, a unique formation process, or every ancient use."],
  ["男性义语义匹配强于声音；男本身不自动编码成年，也不对应所有泛指人类语境。", "The male sense has stronger semantic than phonetic fit. 男 does not by itself specify adulthood and does not cover every generic-human context."],
  ["Structural Mapping ≠ lexical equivalence. 一 + classifier + noun对应限定构式，不表示a等于一；Phonetic Fit Low。", "The structural comparison is limited to the construction 一 + classifier + noun. It does not establish lexical equivalence between a and 一. Phonetic fit is Low."],
  ["办是处理／办理，和 bandon 的权力义仅间接相关；古法语声音仍 Pending。同组标签不能补强语义。", "办 means handle or attend to, and is only indirectly related to the authority sense of bandon. Old French pronunciation is still pending. A shared group label cannot strengthen the semantic evidence."],
  ["有限心理域 Candidate：恐惧不等于窘迫，状态不等于使动；不是标准翻译，也未选为 Featured。", "A candidate limited to a psychological domain. Fear differs from embarrassment, and a state differs from a causative action. This is outside the standard translation and has not been selected as Featured."],
  ["Historical abbā = father → 爸 Candidate；不是现代 abbey 的标准翻译。亲属词偶合／儿童发音是替代解释，不是本词对已证明的起源。", "Historical abbā ‘father’ → 爸 is a candidate. Modern abbey has a separate standard translation. Chance resemblance among kinship terms and child speech are alternative explanations, with no demonstrated origin for this pair."],
  ["SHORT 与不饱满不是同义；REDUCE/COMPRESS 是认知／几何桥梁。D / Low；不是现代整词译法。", "SHORT and lack of fullness differ in meaning. REDUCE/COMPRESS is a cognitive or geometric bridge. D / Low; outside the modern whole-word translation."],
  ["啼是哭叫／鸣叫，不等于宣布；保留 D / Low，d↔t 仅局部音近。", "啼 means cry or call, distinct from proclaiming. The D / Low assessment is retained. d↔t is a partial sound resemblance only."],
  ["退取离职义；标准翻译为退位，职责语境用放弃职责。不能逐字替换所有用法。", "退 is restricted here to leaving office. The standard translation is 退位, and contexts about duties use 放弃职责. Word-for-word substitution does not cover every use."],
  ["现代腹部义与肚 dù 有明确交集；声音仅词中 /d/ 与普通话 [t] 局部近似。Low；不是 dom 词根比较。", "The modern abdomen sense clearly overlaps with 肚 dù. The sound comparison is limited to medial /d/ and Mandarin [t]. Low; no comparison with a dom root is claimed."],
  ["肚 dù 仅对应 abdomin- 身体部位基础；整词 abdominal 标准译为腹部的。现代整词声音单独观察，Low；不推作拉丁古音。", "肚 dù corresponds only to the body-part base abdomin-. The standard translation of abdominal is 腹部的. Modern whole-word sound is an independent Low observation, with no inference about ancient Latin pronunciation."],
  ["现有游／迷仅作语义对照；没有选定音义候选。保留 Pending，不强行配字。", "游 and 迷 are retained as semantic controls. No phonetic-semantic candidate was selected. The mapping stays pending."],
  ["偏取偏离常规义，作为现代语义候选；不代替所有反常语境。", "偏 is a modern semantic candidate for the sense of departing from a norm. It does not substitute in every context involving abnormality."],
  ["愿望义强于 OPEN-MOUTH；不通过嘴巴后缀倒推。古义首见和 Old French 音值 pending。", "The desire sense fits better than OPEN-MOUTH. The comparison does not reconstruct backwards from a mouth-related suffix. The earliest historical attestation and Old French phonetic values remain pending."],
  ["只作现代停止/关闭的认知联想；单字不编码暂时、待恢复及法律悬置。", "A cognitive association limited to modern stopping or closing. The single character does not encode temporariness, possible resumption, or legal suspension."],
  ["骇以惊惧／受惊比较早期身体反应，不能覆盖竖毛、战栗的所有义项；保留 C / Medium，声音弱。", "骇, in the fear or startle sense, compares with the earlier bodily response. It does not cover every bristling or shuddering sense. C / Medium is retained; sound fit is weak."],
  ["恶取 wù 的厌恶义，现代语义直接；声音弱。标准翻译采用憎恶／厌恶。", "恶 is read wù in the aversion sense, with direct modern semantic fit and weak sound fit. The standard translation is 憎恶／厌恶."],
  ["有数量多但没有容器溢出的情境; 强：OVERFLOW；不能替代全部现代大量存在义", "Some contexts involve large quantity without overflow from a container. Strong fit for OVERFLOW, with limited coverage of modern abundance senses."],
  ["不把简体丰的字形当豐义历史证明；丰富不必是经济繁荣; 强：PLENTY；词性/构式须另配，通常非不及物动词", "The simplified shape 丰 does not establish the historical meaning of 豐. Abundance need not be economic prosperity. Strong fit for PLENTY. Part of speech and construction require separate alignment; the Chinese form is generally not an intransitive verb."],
  ["排除 xǐng 反省；省略有时损失意义; 强：省减/省略；不单独保证忠实原意", "Excludes xǐng in 反省. Omission can lose meaning. Strong fit for reduction or omission, with fidelity to the original requiring separate assessment."],
  ["不采用 yāo 称量或约定义；概括不一定删去原文; 强：简约/省减；保留主旨仍须具体语境", "Excludes the yāo reading involving weighing and the agreement sense. Summarizing need not omit the original. Strong fit for concision or reduction; preservation of the main point depends on context."],
  ["noun/verb 不可混用；不用 yàng 历史另一读音拼接; 强：NOURISH/SUSTAIN 动词；不是名词 FOOD", "Noun and verb uses are kept separate. The other historical reading yàng is excluded from the comparison. Strong fit for the verb NOURISH/SUSTAIN; the noun FOOD is outside scope."],
  ["排除把现代 bait 直接等同一般营养；广义食物的原书证待核; 强于只理解现代诱饵，但须标古义", "Modern bait is excluded as a direct equivalent of general sustenance. Original attestations for the broad food sense remain pending. This fits better than modern bait alone, provided the historical sense is explicitly marked."],
  ["Meaning-first semantic-structural Candidate：BOUNDARY → DELIMIT → 划界。只比较 horizein 的界定动作；划不是 horizon 的标准译词。", "Meaning-first semantic-structural candidate: BOUNDARY → DELIMIT → 划界. Limited to the delimiting action of horizein. 划 is outside the standard translation of horizon."],
  ["Chinese Cultural Classification：horse 标准译为马；马 → 午是地支配动物／通行生肖分类，不是 English horse 的历史阶段。", "Chinese cultural classification: 马 is the standard translation of horse. 马 → 午 is the conventional animal associated with the earthly branch in the zodiac, outside the historical development of English horse."],
  ["Chinese Cultural Classification：午 → 火属于五行配属。组合 horse → 马 → 午 → 火是文化路径，不是词义定义、自然因果或英语词源。", "Chinese cultural classification: 午 → 火 belongs to the five-phase correspondences. The chain horse → 马 → 午 → 火 records cultural associations, separately from lexical definitions, natural causation and English etymology."],
  ["甲胄、耿介等义全部排除；不要把介于、中介每个义项机械视为同一历史阶段; Research/control only; see exact Discovery scope.", "Excludes armor, upright character, and other senses. 介于 and 中介 must not be mechanically treated as a single historical stage. Research or control only; see the precise Discovery scope."],
];

export const sharedShortlists = ["sky", "language", "advance", "absolute", "generate"].map(slug =>
  [slug, legacyMeaningsEnglish[slug] + " Shortlist."]);

export const englishStageReasons = [
  ["historical ONE ↔ 一 yī: direct semantic comparison only; not modern article equivalence.", "历史层 ONE ↔ 一 yī 仅为直接语义比较，未主张现代冠词等同。"],
  ["Existing review retained. No forced Chinese winner; unresolved evidence remains Pending.", "保留既有审核。未强行选定中文候选，未解决的证据仍待核。"],
  ["Dialect candidate promising; locality, original-character identification and source historical sound unresolved", "方言候选值得进一步研究；地点、原字认定及来源历史音值仍未解决。"],
  ["Semantic shortlist only; Featured remains Pending.", "仅进入语义候选短名单，精选映射仍待定。"],
];

diachronicReasons.push(
  ["Supported只可指译义；不能继承为音近或同源等级；OC专项*[l̥]eŋ不支持不变s起首; Featured Mapping: Pending。声是标准／语义Mapping；响／发声解释动词。嗓只留人声子域Research。历史根对应与拟声解释Pending；健康、测深不得并入听觉历史链。", "Supported applies only to the translation, with separate ratings for sound resemblance and cognacy. Focused Old Chinese *[l̥]eŋ does not support an unchanged initial s. Featured mapping is Pending. 声 is the standard or semantic mapping, while 响 and 发声 explain verbal senses. 嗓 is retained as research for human voice only. Historical root correspondence and the onomatopoeic explanation remain pending. Health and depth-measuring senses stay outside the auditory history."],
  ["声音大义是另一sense；动词不能直接替代所有名词sound; Featured Mapping: Pending。声是标准／语义Mapping；响／发声解释动词。嗓只留人声子域Research。历史根对应与拟声解释Pending；健康、测深不得并入听觉历史链。", "Loudness is a separate sense. The verb cannot replace every noun use of sound. Featured mapping is Pending. 声 is the standard or semantic mapping, while 响 and 发声 explain verbal senses. 嗓 is retained as research for human voice only. Historical root correspondence and the onomatopoeic explanation remain pending. Health and depth-measuring senses stay outside the auditory history."],
  ["不取 bēi 背负义；不把字母 a 的名称当 aback 发音；OC另见专项; Featured Mapping: Pending。背仅比较历史空间／back成分；蒙仅为突发失措子义候选。Pending是有效研究结果，不是页面错误。", "Excludes bēi in the sense of carrying on the back. The letter name a is not used as the pronunciation of aback. See the separate Old Chinese analysis. Featured mapping is Pending. 背 compares only the historical spatial/back component. 蒙 is a candidate only for the sudden loss of composure. Pending is a valid research result."],
  ["排除méng覆盖、měng蒙古与欺骗/瞎猜；不推成永久无知或必定昏迷; Featured Mapping: Pending。背仅比较历史空间／back成分；蒙仅为突发失措子义候选。Pending是有效研究结果，不是页面错误。", "Excludes méng meaning cover, měng as in Mongolia, and the deception or guessing senses. There is no inference of permanent ignorance or inevitable loss of consciousness. Featured mapping is Pending. 背 compares only the historical spatial/back component. 蒙 is a candidate only for the sudden loss of composure. Pending is a valid research result."],
);
