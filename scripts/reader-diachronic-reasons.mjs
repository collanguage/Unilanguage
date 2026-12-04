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

export const featuredReasons = [
  ["Featured 斡 wò 只绑定 TURN 历史成分；Semantic Fit direct，Phonetic Fit not evaluated。宇+宙为独立 Structural-Semantic Mapping。", "Featured 斡 wò applies only to the historical TURN component. Semantic Fit is direct and Phonetic Fit is not evaluated. 宇+宙 is an independent structural-semantic mapping."],
  ["man ↔ 男 nán 比较现代男性义；语义强于声音。M–N 是独立待验证假说，不归入 b-p-m-f 或 d-t-n-l。", "man ↔ 男 nán compares the modern male sense, with stronger semantic than phonetic fit. M–N is an independent hypothesis awaiting testing, outside the b-p-m-f and d-t-n-l groups."],
  ["沿用整词 LET GO / RELEASE → 放的编辑选择（Low）。声音只比较 abandon 词中 /b/ 与 fàng 起音；不是整词同音，也不涵盖全部现代义。历史 bandon 的权力义另列。", "The editorial whole-word choice LET GO / RELEASE → 放 remains Low. Only medial /b/ in abandon is compared with the onset of fàng. The comparison does not establish whole-word homophony or cover all modern senses. Historical bandon in the authority sense is recorded separately."],
  ["Modern abbey = 修道院；historical abbā = father → 爸 bà Candidate。历史来源音值 Pending，不能把转写当 IPA。父／爹／爷分读义留 Research，阿比 Pending。", "Modern abbey means 修道院. Historical abbā ‘father’ → 爸 bà is a candidate. Historical source sounds are pending, and transcription is not treated as IPA. The readings and senses of 父／爹／爷 remain research, and 阿比 is pending."],
  ["动词缩写／缩短独立记录；Featured 瘪 biě 只比较 brev-/brevi-，为 D / Low 音义＋认知候选，不是整词译法。纸本辞书 Pending。", "The verb senses abbreviate or shorten are recorded independently. Featured 瘪 biě compares only with brev-/brevi- as a D / Low phonetic-semantic and cognitive candidate. Whole-word translation and print-dictionary verification are separate, with the latter still pending."],
  ["名词缩略形式／结果独立记录；Featured 瘪 biě 只比较 brev-/brevi-，为 D / Low 音义＋认知候选，不是整词译法。纸本辞书 Pending。", "The shortened form or result, a noun sense, is recorded independently. Featured 瘪 biě compares only with brev-/brevi- as a D / Low phonetic-semantic and cognitive candidate. Whole-word translation and print-dictionary verification are separate, with the latter still pending."],
  ["沿用 historical-unit dic-/dicāre → 啼（D / Low）。啼为哭叫／鸣叫，只构成宽泛发声联系，不等于 DECLARE，也不是整个 abdicate 的译词。现代退位义独立保留。", "The historical-unit candidate dic-/dicāre → 啼 remains D / Low. 啼 means cry or call, with only a broad vocal association. It is not equivalent to DECLARE or to the whole word abdicate. The modern 退位 sense remains independent."],
  ["沿用词族 ERR / ERROR 的错误义 → 讹（C / Low），声音只检验现代英语 err。它是词族比较分支，不是 aberrant 必经祖先；讹不是整个形容词的标准翻译。", "The family ERR / ERROR → 讹 comparison for the error sense remains C / Low. Only modern English err was assessed for sound. This is a comparative branch of the family and need not be an ancestor of aberrant. 讹 is outside the standard translation of the complete adjective."],
  ["沿用火的情绪／方言候选（D / Low），不是现代标准译词。作者报告与独立方言证据分开；独立证据、地域仍 Pending。声音仅比较现代 -hor 与普通话 huǒ，不代表方言实录。", "火 remains an affective or dialect candidate at D / Low, outside the modern standard translation. Author testimony and independent dialect evidence are separate. The latter and the region remain pending. Modern -hor is compared only with Mandarin huǒ, without a dialect recording claim."],
  ["Featured 划 huà 仅比较 historical horizein 的界定动作；Candidate，历史声音未评分。Standard Translation 地平线。火仅为 Secondary Cultural / Visual / Literary Association；旧 D/20 分不转给划。", "Featured 划 huà is limited to comparing the delimiting action of historical horizein. Its status is Candidate and historical sound is unscored. Standard translation: 地平线. 火 is solely a secondary cultural, visual or literary association. Its former D/20 score does not transfer to 划."],
  ["Featured 马 mǎ 保留标准动物义。马→午是生肖／地支配属；午→火是另一五行分类。文化链 Candidate / D / Low，与 horse↔火弱声音观察分开；文化加分为零。", "Featured 马 mǎ retains the standard animal sense. 马→午 pairs a zodiac animal with an earthly branch. 午→火 is a separate five-phase classification. The cultural chain is Candidate / D / Low, independent of the weak horse↔火 sound observation; the cultural score contribution is zero."],
];

export const featuredLabels = [
  ["Limited Cognitive / Phonetic-Semantic Candidate", "有限范围的认知／语音—语义候选"],
  ["Historical-unit Phonetic-Semantic Candidate", "历史单位语音—语义候选"],
  ["Whole-word Phonetic-Semantic Candidate", "整词语音—语义候选"],
  ["Structural-Semantic Candidate", "结构—语义候选"],
  ["Whole-word mapping · 整词映射 · LET GO / RELEASE → 放 · b ↔ f Candidate",
    "整词映射 · LET GO／RELEASE → 放 · b ↔ f 候选", "Whole-word mapping · LET GO / RELEASE → 放 · b ↔ f Candidate"],
  ["Featured Cognitive / Transformation Mapping Candidate｜特色认知／转换映射候选 · D / Low",
    "精选认知／转换映射候选 · D 级／低", "Featured Cognitive / Transformation Mapping Candidate · D / Low"],
  ["Featured Historical-unit Phonetic-Semantic Candidate｜特色历史单位音义候选 · D / Low",
    "精选历史单位语音—语义候选 · D 级／低", "Featured Historical-unit Phonetic-Semantic Candidate · D / Low"],
  ["Featured phonetic-semantic candidate · 特色音义候选", "精选语音—语义候选", "Featured phonetic-semantic candidate"],
  ["Featured Historical-unit Phonetic-Semantic Candidate · basis: ERR / ERROR ↔ 讹（错误义；非整词翻译） · C / Low",
    "精选历史单位语音—语义候选 · 基础：ERR／ERROR ↔ 讹（错误义，整词译义另列） · C 级／低",
    "Featured Historical-unit Phonetic-Semantic Candidate · ERR / ERROR ↔ 讹 in the error sense only · C / Low"],
  ["Featured Phonetic-Semantic / Dialectal-Affective Candidate · Low confidence · Level D", "精选语音—语义／方言情绪义候选 · 低置信度 · D 级"],
  ["Featured Historical-unit Semantic-Structural Candidate", "精选历史单位语义—结构候选"],
  ["Editorially Featured Standard / Modern Lexical Mapping", "编辑精选的通用／现代词汇映射"],
  ["Featured intermediary semantic-bridge Candidate", "精选中介语义桥候选"],
];
