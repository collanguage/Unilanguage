import { phrasePairs as pairs, lexicalCopy, lexicalParallel } from "./reader-lexical-copy-tools.mjs";

export const horizonCopy = {
  ...lexicalCopy("HORIZON", {
    parallel(html, zh) {
      return lexicalParallel(html, zh).replace(/(<article class="literary-work">)([\s\S]*?)(<\/article>)/,
        (_, open, article, close) => open + (zh ? article : '<p class="boundary">English literary translation of Jinkai Liu’s Chinese original.</p>' + article.replaceAll('lang="zh-Hans"', 'lang="en"')) + close);
    },
    parts: {
      en: pairs(`
希腊语 horos（边界）→ horizein（界定）→ horizōn (kuklos)（界定的圆周）→ 拉丁语 horizōn → 古法语 → 中古英语 orizon → 英语 horizon。 | Greek horos (boundary) → horizein (delimit) → horizōn (kuklos) (the delimiting circle) → Latin horizōn → Old French → Middle English orizon → English horizon.
法语十三世纪 orizonte 及经拉丁语借自希腊语的路径。此处是辞书词史，不是历史录音或古音拟构。 | French orizonte in the thirteenth century and borrowing from Greek via Latin. This is a dictionary account without recordings or phonetic reconstruction.
；这里描述的是界定圆周， | , describing the delimitation of a circle.
。古法语路径按所引英语辞典记载，不凭现代法语倒推所有中介年代。古希腊语、拉丁语及古法语的精确音值不在本条拟构。 | . The Old French path follows the cited English dictionary. Modern French is not used to date each intermediate stage. The entry does not reconstruct the exact sounds of Ancient Greek, Latin or Old French.
保留作者“这趟不远”的路径联想：PATH / EXTENT / TRAVEL EVENT。-tance ↔ 趟 只是 phonetic-cognitive candidate，不是标准词素等价。法兰西学院辞典记载法语 distance 借自拉丁语 distantia；英语按 Online Etymology Dictionary：中古英语 distaunce 承接古法语 destance，后来的词义又直接取自拉丁语 distantia，后者与 distare（dis- + stare）有关。两条词史分别核验，不把 -tance 当作“趟”的历史词素。趟的大陆规范音义与两种语言的声音比较也待后续核验。本次不创建 distance 完整词条。 | The author's path association 这趟不远, “this trip is not far”, evokes PATH, EXTENT and TRAVEL EVENT. -tance ↔ 趟 is a phonetic-cognitive candidate. The Académie française dictionary gives French distance as a borrowing from Latin distantia. The Online Etymology Dictionary derives Middle English distaunce from Old French destance and records later senses from Latin distantia, related to distare (dis- + stare). The English and French histories were checked separately, with -tance not claimed as a historical morpheme meaning 趟. Mainland normative senses and sound for 趟 and comparison with both languages remain pending. This entry does not create a full article for distance.
预注册英美录音与普通话材料；比较匹配随机词对、horizon→地平线语义对照、仅听声音与图片提示条件，另以 ABHOR 作不同词族对照。音近评分与记忆收益分别检验；真实词源家族去重，不从单例归纳规律。 | Preregister British and American recordings and Mandarin materials. Compare matched random pairs and the horizon → 地平线 semantic control under audio-only and image-prompt conditions. Use ABHOR as a control from another word family. Test sound ratings and memory gains separately, deduplicate genuine lexical families and avoid drawing a rule from one case.
ABHOR 的作者桥梁讨论情绪之火，且 ANGER ≠ AVERSION；HORIZON 的作者桥梁讨论日光与天际意象。 | The author's ABHOR association concerns emotional fire, with anger distinct from aversion. The HORIZON association concerns sunlight and the skyline.
大陆数字辞书平台；直接取得拼音、horizon 对译及天地相接释义。不是《现代汉语词典》纸本条目。 | Mainland digital dictionary platform. Pinyin, the horizon equivalent and the definition of sky appearing to meet earth were accessed directly. A print entry from 《现代汉语词典》 remains outside the verification.
大陆数字辞书平台的繁体显示页；huǒ、火／燃烧义。读者概述转简体。不使用国语辞典栏或未经校勘的古籍书证。描述性 IPA 为编辑特征转写，不是平台原文或国家规范音标。 | Traditional-character view of a Mainland digital dictionary platform, supporting huǒ and the senses fire or burning. The reader summary uses simplified characters. It excludes the Guoyu dictionary panel and uncollated historical quotations. The descriptive IPA represents editorial features rather than a source transcription or official standard.
直接条目支持太阳初升出地平线；不证明作者火映射。 | The direct entry supports the image of the sun rising above the horizon. It supplies no evidence for the author's fire mapping.
用户本次明确提供的文字与照片；仅作者出处，不是独立语言学证据。 | Text and photograph supplied by the user for this task. They document authorship without supplying independent linguistic evidence.
地平线、火、日出现代规范辞书条目：未取得具体纸本条目；汉典平台只支持可见条目范围，不冒充国家规范。 | Modern normative entries for 地平线, 火 and 日出: specific print entries were unavailable. Zdic supports only the entries consulted and does not substitute for national standards.
火古义、古音与历史对应：本条不拟构古汉语音，不使用未见页码或书证。 | Historical senses, sounds and correspondences for 火: no Old Chinese reconstruction is made and no unseen page or attestation cited.
distance／趟的独立音系比较与趟的大陆规范条目：英法词史已分别核验；声音、量词语义与路径假说留待独立研究。 | Independent phonetic comparison of distance and 趟 and Mainland normative entries for 趟: English and French word histories have been checked separately. Sound, classifier semantics and the path hypothesis await independent study.
发现：独立核对词义、词史、现代读音与可见光景。创造：把地平线、日出日落与火的意象联系起来。转换：把界线与远望写成文字和照片；保留远处与光的关系，新增春天和未来的期待。三者不互相替代证据。 | Discovery checks the senses, word history, modern pronunciation and visible scene independently. Creation associates the horizon and sunrise or sunset with images of fire. Transformation renders the boundary and the distant view in prose and photography, preserving distance and light while adding anticipation of spring and the future. Each layer has its own evidentiary scope.
这是作者原始观察。可靠词源不支持 hor + zone；现代 horizon 也不是 hor 与完整 zone 的逐字拼接。现代可见字形不等于历史词素。 | This is the author's original observation. Established etymology does not support hor + zone, and modern horizon cannot be segmented as hor followed by the complete word zone. The visible modern spelling is distinct from the historical morphology.
Cambridge 英美参考读音均为 /həˈraɪ.zən/，表面音近评为弱。作者关注的 hor-/hori- 对应跨音节片段 /həɹ-/ 或 /həˈɹaɪ-/，不是 /hɔː/ 音节。普通话 huǒ 可描述性宽写为 [xwɔ˨˩˦]。有限近似是清擦音起首；发音部位、元音、介音、r 音与声调均有差异。这是定性评估，不是测量分数。 | Cambridge gives /həˈraɪ.zən/ for both UK and US reference pronunciations. Surface resemblance is rated weak. The author's hor-/hori- spans syllables as /həɹ-/ or /həˈɹaɪ-/, distinct from a syllable /hɔː/. Mandarin huǒ can be described broadly as [xwɔ˨˩˦]. Both start with voiceless fricatives, with differences in place of articulation, vowel, glide, r and tone. The assessment is qualitative.
特别注意：非卷舌／非 rhotic 英音也会发 horizon 中位于元音前的 r；不能套用词尾 r 脱落规则。这里不把整词 horizon 与单音节火说成同音。普通话 [xwɔ˨˩˦] 是描述性宽写，不冒充窄式声学测量或国家规范音标。 | In non-rhotic British English, the r in horizon is pronounced before a vowel. Rules for word-final r do not apply here. The full word horizon and monosyllabic 火 are not homophones. [xwɔ˨˩˦] is a broad descriptive rendering of the Mandarin, with neither acoustic measurement nor official phonetic standardization claimed.
ABHOR：拉丁语 abhorrēre，ab- + horrēre（毛发竖起／战栗）→ 退缩／厌恶。HORIZON：希腊语 horos／horizein → 边界／界定圆周。两条历史词族分离；都映射到火，也不能推出 English hor- = 火。表面声音聚类可以支持提出假说，却不能确立共同词源。 | ABHOR follows Latin abhorrēre, ab- + horrēre (bristle or shudder), to recoil or detest. HORIZON follows Greek horos and horizein, boundary and delimiting a circle. These are separate historical families. Shared association with 火 does not establish English hor- = 火. Surface clustering can motivate a hypothesis but cannot establish common etymology.
Historical Etymology 由独立辞书支持；Standard Translation 由汉典具体条目支持；Phonetic-Semantic 为弱候选观察；Cognitive-Cultural 为作者联想与单独标记的日出背景；Literary 独立保存，不计入词源或实验依据。 | Independent dictionaries support the Historical Etymology. A specific Zdic entry supports the Standard Translation. Phonetic-Semantic evidence is a weak candidate observation. The Cognitive-Cultural layer records an author association and separately labelled sunrise context. The Literary layer is preserved independently and excluded from etymological and experimental evidence.
《看远方的地平线》 | Looking at the Distant Horizon
用户提供的冬日照片，用于本词条文学层。 | Winter photograph provided by the author for the literary section.
冬天的颜色，正是现在的流行色。简单的几种颜色搭配在一起，显得明亮、轻快、靓丽而静洁。 | Winter’s colors are the colors in fashion now. A few plain colors together look bright and light, pretty, quiet and clean.
目光投向极远处。花朵正在悄悄顶出泥土。立春日，沿着地平线走一趟，看看远方的地平线。那里已经有鲜花等待盛开。 | Let your gaze travel far away. Flowers are quietly pushing through the soil. On the first day of spring, take a walk along the horizon and look toward its far edge. Flowers are already waiting to bloom there.
到地平线的距离，其实并不远。 | The distance to the horizon is really not so far.
文学与用户提供的照片是创作语境，不是词源或实验依据；结尾是文学表达，不是可测距离断言。 | The text and supplied photograph provide creative context rather than etymological or experimental evidence. The ending is literary and asserts no measurable distance.
Featured 划 huà 仅比较 historical horizein 的界定动作；Candidate，历史声音未评分。Standard Translation 地平线。火仅为 Secondary Cultural / Visual / Literary Association；旧 D/20 分不转给划。 | Featured 划 huà compares only the delimiting action of historical horizein. It is a candidate with historical sound ungraded. The standard translation is 地平线. 火 remains a secondary cultural, visual or literary association, and its earlier D/20 grade does not transfer to 划.
只比较 horizein 的界定动作；划不是 horizon 的标准译词。 | The comparison is limited to horizein’s action of delimiting. 划 is not a standard translation of horizon.
horizon 指视野中天地或海天看似相接的界线；标准翻译是地平线。火的基本义是燃烧的火，不是地平线。直接词义等同：No。 | horizon is the apparent meeting line of sky and land or sea. The standard translation is 地平线. 火 primarily means fire and has no direct lexical equivalence with horizon.
English horizon：名词；中文地平线 dì píng xiàn；French horizon：阳性名词。火 huǒ 为本条单汉字候选，不用作普通翻译。汉典可见条目支持现代释义与拼音；纸本规范条目 pending。 | English horizon is a noun, Chinese 地平线 is dì píng xiàn, and French horizon is a masculine noun. 火 huǒ is a single-character candidate, separate from ordinary translation. The accessible Zdic entry supports modern meaning and Pinyin; normative print entries remain pending.
据 American Heritage： | According to American Heritage:
界定的圆周 | the delimiting circle
法兰西学院辞典独立记载 | The Académie française dictionary records independently
horizōn 是 horizein 的现在分词形式 | horizōn is the present participle of horizein
不是英语 hor 与 zone 的合成 | it is not a combination of English hor and zone
作者提出： | The author proposes:
太阳也出现在地平线上方，horizon 的词义不是火。这是视觉与文化联想，不是词义定义，也不是太阳物理学主张。 | The sun also appears above the horizon. The word horizon does not mean fire. This is a visual and cultural association, separate from a definition or a statement of solar physics.
D／低置信度：按现行 A/B/C/D 框架属于有意创造的符号与视觉桥梁。没有直接词义对应、汇聚的独立映射证据或已展示的跨案例模式；未来实验计划不自动升为 C。 | D with Low confidence: under the A/B/C/D rubric this is a deliberately created symbolic and visual bridge. There is no direct lexical correspondence, convergent independent mapping evidence or demonstrated cross-case pattern. A proposed experiment does not raise it to C.
四维权重；非声学测量、非同源概率 | four weighted dimensions, without acoustic measurement or cognacy probabilities
仅清擦音起首有有限近似；/ə、aɪ/ 与 /wɔ/ 不同，且 r、介音、声调与音节结构不匹配。英美均弱。 | The voiceless fricative onsets show limited resemblance. /ə, aɪ/ differ from /wɔ/, and r, glide, tone and syllable structure do not align. Fit is weak for both English references.
地平线与火没有直接词义等同，联系需要日出／日落／光的中介。 | Horizon and fire have no direct lexical equivalence. Their association is mediated through sunrise, sunset or light.
日出与地平线的空间背景可核验；延伸到火是作者视觉桥梁，不是已重复验证的模式。 | The spatial setting of sunrise at the horizon is verifiable. Extending it to fire is the author’s visual bridge, without a replicated pattern.
可供文学与记忆研究；普通译句不可替换，尚无盲评结果。 | Available for literary and memory research. Ordinary translation cannot substitute fire, and no blind ratings have been obtained.
总分 20/100，语音 5/30（英美均弱）。这是暂定编辑判断，不是听辨或声学实验结果；分数没有经核验的自动等级阈值，D 按创造／推测关系类型独立判定。 | Total 20/100 and phonetic 5/30, weak in both English references. This is a provisional editorial assessment rather than a listening or acoustic result. No automatic score threshold has been verified; D is assigned independently to the creative or speculative relationship.
定性音系特征比较；未测定数值距离 | qualitative phonological feature comparison, without measured distance
/x/：软腭清擦音；部位不同 | /x/: voiceless velar fricative with different place of articulation
两种参考口音都保留元音前 /ɹ/ | both reference accents retain prevocalic /ɹ/
第二音节重读；无对应词汇声调 | second-syllable stress and no corresponding lexical tone
第三声；单念可记 214，语流实现有变化 | third tone, citation contour 214, with variation in connected speech
这两种桥梁都不能倒推英语词根定义。 | Neither association establishes the definition of an English root.
地平线与火没有直接词义等同。 | There is no direct lexical equivalence between horizon and fire.
希腊语边界词史独立于火及拉丁语 horrēre。 | The Greek boundary-related history is independent of 火 and Latin horrēre.
表面拆分不能冒充历史词素；horizon 甚至不含完整的 zone 字符串。 | Visual segmentation does not identify historical morphemes. horizon does not even contain the full string zone.
太阳也在地平线上方；地平线并不必有太阳或火。 | The sun can also stand above the horizon. A horizon need not contain the sun or fire.
选取片段、按拼写联想与挑选案例会造成偏差。 | Segment selection, spelling-based association and case selection may bias comparisons.
ABHOR/HORIZON 历史词族分离；不能从两个作者映射推出 English hor- = 火。 | ABHOR and HORIZON belong to separate histories. Two author associations do not establish that English hor- means fire.
例句（编辑自拟）：We watched the horizon.／我们望着地平线。这里译为地平线，不译为火。 | Editorial example: We watched the horizon. The translation is 我们望着地平线, using 地平线 rather than 火.
亮／靓 liàng、儿化音 liar、clearly 留在文学／原始笔记层。证据不足，不进入 Evidence；liar 不作为 liàng 的规范儿化转写，也不建立正式历史主张。 | 亮/靓 liàng, the r-colored form liar and clearly stay in the literary or raw notes. Evidence is insufficient. liar does not serve as standard transcription of r-colored liàng or support a historical claim.
欢迎提交可核验辞书条目、音系反例及独立实验。所有网络来源核验日：2026-09-13；下列出处仅支持各自范围。 | Verifiable dictionary entries, phonological counterexamples and independent experiments are welcome. Online sources were checked on 2026-09-13. Each supports only its stated claim.
不是历史词源或词义等同。 | This supplies no historical etymology or lexical equivalence.
正式公开词条；火是作者候选映射，地平线是标准翻译。发表不升级假说。 | Publicly published entry. 火 is an author candidate and 地平线 is the standard translation. Publication does not raise the hypothesis grade.
`),
      "zh-Hans": pairs(`
to bound / define / delimit | 划界／界定
Counterexample / Methodological Control · ABHOR 对照 | 反例与方法对照 · ABHOR
Direct entry retrieved: Middle English distaunce from Old French destance; later senses directly from Latin distantia, from distare. Kept separate from HORIZON history. | 已直接查阅条目：中古英语 distaunce 来自古法语 destance；后出的义项直接来自与 distare 有关的拉丁语 distantia。该词史与 HORIZON 分开。
Greek horos (boundary) → horizein (delimit) → horizōn (kuklos) → Late Latin horizon/horizont- → English horizon; French/ME forms independently documented in Research | 希腊语 horos（边界）→ horizein（界定）→ horizōn (kuklos) → 晚期拉丁语 horizon/horizont- → 英语 horizon；研究部分分别记录法语和中古英语词形。
Secondary Cultural / Visual / Literary Association only: horizon → sunrise/sunset → light/sun imagery → 火。不是历史词源或词义等同。 | 仅作次要文化／视觉／文学联想：horizon → 日出或日落 → 光或太阳意象 → 火。未主张历史词源或词义等同。
Featured Historical-unit Semantic-Structural Candidate · Candidate · semantic support; historical sound Pending | 精选历史单位语义—结构候选 · 候选 · 有语义支持，历史读音待核
Direct entry: thirteenth-century orizonte; Greek via Latin. Independent French record. | 直接条目：十三世纪 orizonte，经拉丁语源自希腊语。法语记录独立。
Search-indexed dictionary text retrieved; direct fetch returned 403. Both accents /həˈraɪ.zən/; no audio measurement. | 取得词典索引文字；直接访问返回 403。两种参照口音均为 /həˈraɪ.zən/，未做声音测量。
Repository read: D speculative/creative; A/B/C/D assigned independently from numeric scores; no verified automatic cutoff. | 已查仓库：D 为推测或创造；A／B／C／D 与数字评分独立，没有经核验的自动分界值。
Search-indexed entry: Latin distantia. Independent French history, not evidence for the author’s -tance ↔ 趟 observation. | 搜索索引条目：拉丁语 distantia。独立的法语词史，不作作者 -tance ↔ 趟 观察的证据。
Specific Mainland digital entry within its visible scope; not a print dictionary or directly collated ancient text. | 仅限大陆数字辞书的具体可见条目；纸本辞书和古籍原文未直接核验。
Mainland print edition/entry not directly obtained; no page or quotation invented. | 未直接取得大陆纸本版本或具体条目，未补写页码或引文。
Sunrise context is documented; extending this to fire is an author visual/literary association, not linguistic proof. | 有文献支持日出背景；延伸至火属于作者的视觉或文学联想，不作语言学证据。
Ancient Greek layer; exact attestation and pronunciation Pending | 古希腊语层；确切书证及读音待核
Ancient Greek layer; exact attestation Pending | 古希腊语层；确切书证待核
Meaning-first DELIMIT action has a useful Chinese candidate. horos boundary is its derivational basis, not the modern fragment hor-. | 先核词义后为界定动作选择汉语候选。派生基础为 horos“界限”，与现代片段 hor- 有别。
Participial formation used with circle; boundary/delimitation motivates the term. No compulsory Chinese mapping. | 作“圆周”修饰语的分词构形；语义基于界限或界定。未强选汉语映射。
Via Late Latin horizon/horizont-; existing French and Middle English evidence retained in Research. No modern hor + zone analysis. | 经晚期拉丁语 horizon／horizont-；法语及中古英语证据保留于研究层。未采用现代 hor＋zone 分析。
This Featured is selected semantically. Greek historical sound not frozen; no phonetic score inferred from spelling or modern horizon. | 精选按词义选定。希腊语历史音未冻结，不凭拼写或现代 horizon 推断音系分数。
Modern lexical translation; not 划 or 火. | 现代词汇通用译义；划与火另行分层。
Existing feature comparison retained; no acoustic measurement. | 保留现有特征比较；未进行声学测量。
No sound score for the visual/literary association. Previous weak surface-sound observation survives only as Research. | 视觉／文学联想无音系评分。旧弱表面音近仅留作研究。
`),
    },
  }),
  imageLabels: new Map([["积雪河岸、落叶树木、河面日光、远桥与路旁的人。", "Snow-covered riverbank, bare trees, sunlight on the water, a distant bridge and people beside the path."]]),
};
