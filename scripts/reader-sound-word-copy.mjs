const pairs = text => text.trim().split("\n").map(row => row.split(" | "));

const sourceScope = {
  en: "The sources below were checked on 2026-12-06. The shared reference IDs on the research cards have different scopes. PF-SOUND-02 covers the modern auditory noun. PF-SOUND-03 links to the CNRTL entry for French son and its Latin history. Use the separate Merriam-Webster and Etymonline senses (PF-SOUND-01, 04) for the English histories of healthy, depth probing and waterway. PF-SOUND-05–20 support the stated Chinese dictionary senses or controls. PF-SOUND-06 is an online dictionary summary. Print editions, historical sound values and proposed Chinese–English root links remain outside this check.",
  "zh-Hans": "下列来源核于 2026-12-06。研究卡片共列的来源编号各有适用范围。PF-SOUND-02 仅支持现代英语听觉名词。PF-SOUND-03 链接至 CNRTL 的法语 son 名词词源及其拉丁语沿革。英语的健康、测深和水道义各自的词史，见韦氏和 Etymonline（PF-SOUND-01、04）的分义条目。PF-SOUND-05–20 支持所列汉语辞书义项或对照，其中 PF-SOUND-06 为线上辞书摘要。纸本、历史音值及拟议英汉词根关系均未在本次核查中验证。",
};

export const soundCopy = {
  title: ["SOUND reading edition", "SOUND 词条阅读版"],
  parallel(html, zh) {
    return html.replace(/<p>\s*小提琴的声音响起时，([\s\S]+?)<\/p>\s*<hr>\s*<p>([\s\S]+?)<\/p>/,
      (_, chinese, english) => zh ? "<p>小提琴的声音响起时，" + chinese + "</p>" : "<p>" + english + "</p>")
      .replace(/>([^<>]+)</g, (node, content) => {
        const label = content.trim().match(/^(Research archive · )?([①-⑩]A? )?([^（]+)（([^）]+)）$/);
        if (!label || (!label[1] && !label[2] && !label[3].startsWith("Rule"))) return node;
        return ">" + (zh && label[1] ? "研究存档 · " : label[1] || "") + (label[2] || "") +
          (zh ? (label[3].match(/^Rule (\d+) · /)?.[1] ? "规则 " + label[3].match(/^Rule (\d+) · /)[1] + " · " : "") + label[4] : label[3]) + "<";
      })
      .replace(/<p><a [^>]+>Merriam-Webster: sound<\/a> · PF-SOUND-01<\/p>/,
        firstSource => '<p data-sound-source-scope>' + sourceScope[zh ? "zh-Hans" : "en"] + "</p>" + firstSource);
  },
  en: pairs(`
历史阶段、完整候选、控制与校准原因 | Historical stages, complete candidate inventory, controls and calibration
当前模型、证据与 Pending | Current model, evidence and pending checks
完整结构化研究记录 | Complete structured research record
小提琴、森林溪流、教堂、太阳、圣人与“凝固的音乐”均属文学意象，不构成历史或语音证据。中文依据 Jinkai Liu 原稿整理；英文为文学译文。 | The violin, forest stream, church, sun, saint and “frozen music” are literary imagery. They do not provide historical or phonetic evidence. The Chinese text was prepared from Jinkai Liu’s manuscript. The English text is its literary translation.
在 Unilanguage 中，Sound 不只是物理声音， 而是意义出现之前最早可以被感知的信息形式。 | In Unilanguage, Sound denotes physical sound and the earliest perceptible form of information before meaning emerges.
备注：名词 sound 通常译为“声音”，动词 to sound 在本条语境中对应“响／响起”； 单字“声 shēng”作为特色词义形式单独展示。 | The noun sound ordinarily translates as 声音. The verb to sound translates as 响 or 响起 here. The written form 声 shēng is shown separately as a concise lexical form.
表示“可听见的声音”的英语 | The English word
，经中古英语 | in the sense of audible sound is traced through Middle English
、盎格鲁法语 | and Anglo-French
，追溯至拉丁语 | to Latin
，并与 | , which is related to
“发声”相关。 | “to make a sound.”
说明：上述拉丁—英法词史与汉语“声／响”的历史相互独立。 sound 与“声 shēng”的对应是低置信的现代语音—语义候选，不是同源结论。 | The Latin, English and French history is independent of the history of Chinese 声 and 响. The sound–声 shēng correspondence is a low-confidence modern phonetic–semantic candidate. No cognacy is claimed.
汉语“声”偏向声音本身； “响”偏向声音发生、发出、回荡。 | Chinese 声 emphasizes sound itself, while 响 emphasizes its occurrence, production or reverberation.
当小提琴声音响起时， 真正进入意识的，不只是音乐， 而是一次振动。 | When the violin sounds, a vibration reaches our awareness as well as music.
空气开始振动，耳朵感受到振动， 记忆开始寻找相似的经验， 于是意义逐渐形成。 | The air begins to vibrate, the ear senses it, and memory searches for comparable experiences. Meaning gradually takes shape.
如果我们认为语言可能由更早的共同语言变化而来， 那么辅音可以被看作一种相对稳定的语言要素。 即使两个词属于不同语系， 也可以通过辅音、元音和语义关系寻找其深层共通性。 | If languages are understood as possibly evolving from an earlier common language, consonants may be regarded as relatively stable. Even for words from separate families, the author proposes comparing consonants, vowels and semantic relationships for deeper similarities.
如果不从共同起源的角度解释， Unilanguage 仍然可以刻意地寻找不同语言之间的共通性。 这种共通性可以是两个词开头的辅音， 也可以是词根中间的元音或声音结构。 | Unilanguage can also deliberately look for similarities without an explanation based on common origin, for instance in initial consonants, internal root vowels or sound structure.
因此，英语 | Accordingly, English
可以与汉语 | can be compared with Chinese
建立对应关系。 这种对应不是简单的翻译， 而是一种声音、意义与结构之间的映射。 | as a mapping across sound, meaning and structure, beyond a direct translation.
声音不仅可以听见。声音占据空间，经历时间， 唤起情感，形成记忆，并最终进入语言。 | Sound can be heard, occupies space and unfolds in time. It evokes emotion, forms memories and ultimately enters language.
在语言演化过程中，辅音可能比元音更稳定， 因此可以作为跨语言映射的重要线索。 | The author proposes that consonants may be more stable than vowels in language evolution and may therefore offer clues for cross-language mapping.
即使不能证明两个词有直接历史来源， 我们也可以有意识地寻找语言之间的共通性。 | We can deliberately look for similarities between languages even where there is no demonstrated direct historical relationship.
词汇开头的辅音，可以作为建立语义对应的一个锚点。 | A word’s initial consonant can serve as an anchor when exploring semantic correspondences.
词根内部的元音，也可能提示声音方向、情感色彩和语义倾向。 | An internal root vowel may suggest sound direction, emotional color or semantic tendencies.
在这个例子中，英语 | In this example, English
与汉语 | and Chinese
通过意义和宽泛的起首擦音近似建立联系。 | are linked by meaning and a broad similarity in their initial fricatives.
当我们听见一把小提琴， 我们听见的并不仅仅是声音。 我们听见的是空间、时间、记忆、情感与文明， 它们共同凝聚在一次振动之中。 | When we hear a violin, we hear space, time, memory, emotion and civilization as well as sound, all condensed into a vibration.
本页面是 Unilanguage Protocol 的一部分。 欢迎读者、作者、语言学家、翻译者、艺术家和研究者共同参与。 可以提交文学引言、词汇解释、语义映射、词源补充或协议规则建议。 | This page is part of the Unilanguage Protocol. Readers, writers, linguists, translators, artists and researchers are invited to contribute literary introductions, lexical explanations, semantic mappings, etymological notes or proposed protocol rules.
Literature：诗歌、散文、场景描写 | Literature: poetry, prose and descriptions of scenes
Lexical Notes：词汇解释、例句、词源 | Lexical notes: definitions, examples and etymology
Protocol Notes：语义规则、结构建议 | Protocol notes: semantic rules and structural proposals
Mapping：英、汉、法及其他语言对应 | Mapping: correspondences for English, Chinese, French and other languages
Knowledge Graph：概念连接与知识图谱 | Knowledge graph: concept connections and knowledge graphs
Images / Music：图片、音乐、插图 | Images and music: photographs, music and illustrations
All contributions will be reviewed before publication. 所有投稿在发布前都需要审核。 | All contributions will be reviewed before publication.
`),
  "zh-Hans": pairs(`
Language Book · Author: Jinkai Liu | 语言书 · 作者：Jinkai Liu
Literary boundary · 文学边界： | 文学边界：
is vibration perceived by living beings. In physics, sound is a mechanical wave. In language, sound is the medium of speech. | 是生物能够感知的振动。在物理学中，声音是机械波；在语言中，声音是口语的媒介。
Sound = Vibration + Perception + Memory | 声音＝振动＋感知＋记忆
English: sound /saʊnd/ — 声音；响起 | 英语：sound /saʊnd/ — 声音；响起
Chinese: 声 shēng — 名词；响 xiǎng — 动词 | 汉语：声 shēng — 名词；响 xiǎng — 动词
French: son /sɔ̃/ — 名词；sonner /sɔ.ne/ — 动词 | 法语：son /sɔ̃/ — 名词；sonner /sɔ.ne/ — 动词
Physical Vibration | 物理振动
Sound | 声音
Perception | 感知
Memory | 记忆
Meaning | 意义
Language | 语言
Knowledge | 知识
Space | 空间
Time | 时间
Human | 人
Time · Meaning · | 时间 · 意义 ·
Consonants may preserve relatively stable structural information during language evolution. | 辅音可能在语言演化中保留相对稳定的结构信息。
Even without proving a direct historical origin, Unilanguage may intentionally search for common phonetic and semantic structures between languages. | 即使没有证实直接的历史来源，Unilanguage 也可以有意识地寻找跨语言的共同语音与语义结构。
The first consonant of a word may become an anchor for semantic comparison. | 词首辅音可以作为语义比较的锚点。
The vowel inside a root may also help reveal sound patterns, emotional direction and semantic tendency. | 词根内部的元音也可能帮助识别声音模式、情感方向和语义倾向。
initial consonant: s | 首辅音：s
sound / voice / resonance | 声音／人声／共鸣
In this example, English | 在这个例子中，英语
and Chinese | 与汉语
are connected through both meaning and a broad initial-sibilant resemblance. | 在词义和宽泛的词首咝音近似上可作比较。
English /s/ and Mandarin sh /ʂ/ are not the same consonant. This low-confidence comparison does not claim regular sound change or historical cognacy. | 英语 /s/ 和普通话 sh /ʂ/ 是不同辅音。这项低置信比较未主张规则性音变或历史同源。
Sound is the first layer of the Semantic Protocol. Without sound, language has no first entrance into human perception. | 声音是语义协议的第一层。按此协议，声音是语言进入人类感知的第一道入口。
When we hear a violin, we are not hearing only sound. We are hearing space, time, memory, emotion and civilization condensed into vibration. | 当我们听见小提琴，也听见空间、时间、记忆、情感和文明凝聚在振动中。
This page is part of the Unilanguage Protocol. Readers, writers, linguists, translators, artists and researchers may contribute literary texts, lexical explanations, semantic mappings, etymology notes or protocol ideas. | 本页属于 Unilanguage 协议。读者、作家、语言学家、译者、艺术家和研究者都可提供文学作品、词汇解释、语义映射、词源补充或协议构想。
All contributions will be reviewed before publication. 所有投稿在发布前都需要审核。 | 所有投稿在发布前都需要审核。
Review Hypothesis Lab · 查看假说实验室 | 查看假说实验室
Literature：诗歌、散文、场景描写 | 文学：诗歌、散文、场景描写
Lexical Notes：词汇解释、例句、词源 | 词汇笔记：词汇解释、例句、词源
Protocol Notes：语义规则、结构建议 | 协议笔记：语义规则、结构建议
Mapping：英、汉、法及其他语言对应 | 映射：英、汉、法及其他语言对应
Knowledge Graph：概念连接与知识图谱 | 知识图谱：概念连接与知识图谱
Images / Music：图片、音乐、插图 | 图像／音乐：图片、音乐、插图
`),
  parts: {
    en: pairs(`
Literary boundary · 文学边界： | Literary boundary:
Review Hypothesis Lab · 查看假说实验室 | Review Hypothesis Lab
具体来源 | Itemized source
源自拉丁语 | derives from Latin
鸟兽叫；器物发声 | animal cries or sound emitted by an object
voice子域，不是一般auditory phenomenon | voice subdomain, outside the general auditory sense
喧嚷、嘈杂声 | clamor or noise
附加杂乱/高声限制 | adds a condition of disorder or loudness
马叫、声音沙哑 | neighing or a hoarse sound
受声源/音质约束 | limited by the sound source or quality
形容风声 | describes the sound of wind
风声子类 | wind-sound subtype
特定声响 | a specific sound
桑树 | mulberry tree
s 声音控制 | s sound control
高起；本轮控制sense取此 | rise high; this is the selected control sense
强健、健康 | hale; healthy
对healthy子义；auditory mismatch | for the health subsense; mismatch in the auditory sense
探察、探测 | explore or probe
测量；推测 | measure or infer
/s/对[ɕ]，iaŋ与aʊnd差异明显 | /s/ versus [ɕ]; iaŋ differs markedly from aʊnd
m、iŋ与saʊnd不同 | m and iŋ differ from saʊnd
局部：ao接近aʊ；[ts]≠s，缺-nd，声调不同 | local similarity: ao is close to aʊ; [ts]≠s, -nd is absent, and the tones differ
s相同，a对aʊ只是局部，缺-nd | shared s; a resembles only part of aʊ; -nd is absent
缺-nd | lacks -nd
[tsʰɤ]与saʊnd不近 | [tsʰɤ] does not closely match saʊnd
Standard translation · 通用翻译： | Standard translation:
Reader note · 读者说明： | Reader note:
Research / Evidence｜研究与证据 | Research and evidence
Research / Evidence · 研究与证据 | Research and evidence
Stage / Cultural Mappings｜阶段与文化分层 | Historical stages and cultural layers
Discovery候选完整记录 | Complete discovery records
迁移前摘要：已被当前分层结论取代，非当前 Featured | Pre-migration summary superseded by the current layered assessment
Featured lexical mapping · 特色词义映射 | Featured lexical mapping
Featured Mapping is optional. Pending 是有效研究状态，不是页面错误。 | Featured Mapping is optional. Pending is a valid research state.
Featured 是编辑选择，不是证据等级。Historical Relation: Not claimed。 | Featured is an editorial selection whose evidence grades are recorded independently. Historical Relation: Not claimed.
下列是已冻结的有限检索记录；历史阶段未冻结音值时，现代参照评分不会转入历史音评分。 | These are the frozen, bounded search records. Where historical sounds are not frozen, modern reference ratings do not carry over to historical sound ratings.
能引起听觉的声音；声响 | audible sound
发出声音、响起；亦有声响名词义 | to make a sound or ring out; also a noun meaning sound
声音、音响；特定语境有音乐/音调限制 | sound; some contexts restrict it to music or pitch
嗓音、人声；另义为喉咙 | human voice; separately, throat
有抑扬地念、诵读 | to intone or recite with modulation
啧啧类舌口声，亦有争辩等义 | clicking of the tongue; also a sense of arguing
对不及物发声；使动需使…响 | for intransitive sounding; the causative requires a construction like 使…响
在声音义；部分古代乐论有声/音区分 | for the sound sense; some historical music theory distinguishes 声 and 音
适合钟鸣/鸟鸣，不包所有声音 | covers a ringing bell or birdsong, outside the full range of sound
发声的一种行为 | one kind of vocal activity
对probe；测水深要探深/测深等构式 | for probing; sounding depth needs constructions such as 探深 or 测深
对measure动作；水深对象需补出 | for measurement; the object of water depth must be specified
整词一音节但韵不合 | both are monosyllables, but their rhymes do not match
现代无s起首，in≠aʊnd；Latin历史音未冻结 | modern form lacks initial s, and in≠aʊnd; the historical Latin pronunciation is not frozen
局部：s相同，a类元音与鼻音尾近似；a≠aʊ，ŋ≠nd，无-d，声调不同 | locally: shared s, with similar a-type vowel and nasal coda; a≠aʊ, ŋ≠nd, no final -d and different tone
s相同；uŋ与aʊnd不同；法语son的拼写不当历史IPA | shared s; uŋ differs from aʊnd; the spelling of French son is not used as historical IPA
s相同，i舌尖元音与aʊnd不同；缺鼻塞尾 | shared s; its apical i is unlike aʊnd and it lacks the nasal-plus-stop coda
局部：与嗓音段接近，s+a+ŋ；仍缺双元音与-d | locally similar to the segments of 嗓, s+a+ŋ, still lacking the diphthong and -d
s+鼻尾近似有限；uŋ≠aʊnd | s and nasal ending offer limited similarity; uŋ≠aʊnd
tʰ≠s，an和aʊnd仅鼻音偶合 | tʰ≠s; an and aʊnd overlap only in nasality
sh不属于冻结的z-c-s；仅独立宽泛咝音观察 | sh is outside the frozen z-c-s group; independent broad sibilant observation only
组外；x不自动纳入z-c-s | outside the group; x is not automatically included in z-c-s
组外语义控制；不从s临时跳到m组 | outside-group semantic control; no ad hoc shift from s to the m group
组外语义控制 | outside-group semantic control
组外义项边界控制 | outside-group sense-boundary control
z-c-s命中特征仅适用于probe表面音；不计auditory扩展收益 | z-c-s membership concerns the surface sound of the probing sense only; it does not count as auditory expansion
古音/古义不能直接从现代声音合成词推出；不把一切声限定成音乐 | historical sounds and senses cannot be inferred directly from the modern compound 声音; sound in general does not imply music
附加声源与语体限制；不能将每次声音译成鸣 | additional source and register restrictions; 鸣 does not translate every sound
必须选嗓音义；器官喉咙≠声音；水声/钟声不可通用；不是sonus的已证根对应 | restrict to the voice sense; the throat as an organ differs from sound; excludes water and bell sounds; no verified root correspondence with sonus
noise不是中性sound全义；仅留子类对照 | noise is narrower than neutral sound; retained as a subtype control
言语内容与诵读方式过窄；不因法语son近拼写升为通用sound | speech content and recitation manner are too narrow; spelling resemblance to French son does not make it a generic equivalent of sound
嘶不代表所有声；仅可单列声象子类型，不能证明sound本词拟声 | 嘶 does not cover all sounds; it is an independently classified sound-image subtype and cannot establish sound as onomatopoeic
拟声词属性属于飒而非自动属于英语sound；不因含sound义同源 | the onomatopoeic quality of 飒 does not transfer to English sound, and a shared auditory sense does not establish cognacy
固定啧啧构式/语用限制；不泛化作声音总称 | limited to the fixed 啧啧 construction and its pragmatic uses; not a generic sound term
桑不因与嗓同音段或作声旁而有voice义 | sharing segments with 嗓 or serving as its phonetic component does not give 桑 the meaning voice
耸人听闻不等于声音；古耳聋义更不等于声音现象 | 耸人听闻 does not mean sound, and the old deafness sense is distinct from auditory phenomena
不能把这个sound与声合成一条链；不覆盖sound argument所有用法 | this sound cannot be combined with 声 in one lineage, and the comparison does not cover all uses such as sound argument
探测并不必借声音；现代声呐技术不证明两词源相同 | probing does not require sound; modern sonar provides no evidence of shared etymology
measure/probe的同形不许给声音义加分 | homography in the measuring or probing sense contributes no evidence to the auditory sense
原有评级、评分、反例及逐项来源见本页各折叠研究章节；本批按已批准 Freeze 校准；旧主张不代表当前证据等级。 | Original ratings, scores, counterexamples and itemized sources appear in the archived sections. The approved freeze governs this batch. Earlier claims retain their historical status.
“声”先作为简洁汉语形式展示，“声音”仍是现代通用名词翻译；sound /saʊnd/ 与“声”shēng 的辅音近似只作低置信现代音义观察，不主张同源。 | 声 is presented first as a concise Chinese form, while 声音 remains the general modern noun translation. Consonant resemblance between sound /saʊnd/ and 声 shēng is a low-confidence modern phonetic–semantic observation. No cognacy is asserted.
迁移前研究档案：旧 Featured、合并评分及假说不代表当前结论；请以页首和当前模型为准。 | Pre-migration research archive. See the header and current model for the current assessment. The earlier Featured choices, aggregate scores and hypotheses remain historical.
声是标准／语义Mapping；响／发声解释动词。嗓只留人声子域Research。历史根对应与拟声解释Pending；健康、测深不得并入听觉历史链。 | 声 is a standard semantic mapping. 响 or 发声 glosses the verb. 嗓 remains a research comparison confined to the human-voice subdomain. Historical root correspondence and an onomatopoeic explanation are pending. The health and depth-probing senses remain separate from the auditory lineage.
现代普通话；本轮2026参考，不声称初见年代 | present-day Mandarin reference for the 2026 review, with no proposed first attestation
Supported只可指译义；不能继承为音近或同源等级；OC专项*[l̥]eŋ不支持不变s起首 | Supported applies only to translation meaning and carries over to neither phonetic similarity nor cognacy. The Old Chinese comparison *[l̥]eŋ does not support an unchanged s-initial.
声音大义是另一sense；动词不能直接替代所有名词sound | The broad auditory noun sense is separate. The verb cannot directly replace all noun uses of sound.
各项独立评级，纸本 Pending。 | Evidence tracks are graded independently. Print verification is pending.
`),
    "zh-Hans": pairs(`
Entry: Published · Publication: Published · Featured: Pending · Evidence: 各项独立评级，纸本 Pending。 | 词条状态：已发布 · 发布状态：已发布 · 精选映射：待定 · 证据：分别评级，纸本待核。
Featured Mapping is optional. Pending 是有效研究状态，不是页面错误。 | 精选映射可留空。待定是有效的研究状态。
Featured 是编辑选择，不是证据等级。 | 精选表示编辑选择，证据等级独立记录。
Stage / Cultural Mappings｜阶段与文化分层 | 阶段与文化分层
Featured lexical mapping · 特色词义映射 | 特色词义映射
Standard translation · 通用翻译： | 通用译义：
Reader note · 读者说明： | 读者说明：
原有评级、评分、反例及逐项来源见本页各折叠研究章节；本批按已批准 Freeze 校准；旧主张不代表当前证据等级。 | 原有评级、评分、反例及逐项来源见本页各折叠研究章节。本批以已批准的冻结资料为准，旧主张保留历史身份。
auditory noun and verb family | 听觉义名词及动词词族
borrowing from S-A1: Noun sonus and related verb sonāre remain distinct; AF noun/verb forms feed ME soun/sounen. | 借自 S-A1：名词 sonus 与相关动词 sonāre 分列；盎格鲁法语名词与动词形式分别传入中古英语 soun／sounen。
Existing comparison has research value; no new candidate search. | 既有比较有研究价值；未搜索新候选。
sense_continuation from S-A2: Auditory family continuation; noun and verb separately compared. | 延续自 S-A2：延续听觉词族；名词和动词分别比较。
Independent Old English gesund lineage to modern English | 独立的古英语 gesund 至现代英语词史
English 14th–15th-century evidence; earlier French origin unresolved | 英语 14–15 世纪书证；更早的法语来源未定
Medieval water-family control, separate from auditory family | 中世纪水域词族对照，与听觉词族分开
Standard Translation: | 通用译义：
Featured Mapping: | 精选映射：
Research / Evidence | 研究与证据
Auditory: Latin sonus / sonāre family → AF/ME forms → sound. Independent identities: healthy sound ← OE gesund; depth-probing sound ← French sonder. No ancestry edges between these homographs. | 听觉词史：拉丁语 sonus／sonāre 词族 → 盎格鲁法语／中古英语形式 → sound。独立词汇身份：健康义 sound 源于古英语 gesund；测深义 sound 源于法语 sonder。三个同形词之间未建立祖源连线。
Stage candidate: | 阶段候选：
Historical Relation: Not claimed | 历史关系：未主张
Mainland: Pending: specific editions/entries not obtained; no page invented | 大陆纸本待核：尚未取得具体版次和条目；未补写页码
Chinese Mapping: | 中文映射：
Chinese layer: | 汉语层：
Source unit: | 来源单位：
Source refs: | 参考来源：
Modern Mandarin | 现代普通话
See bounded segment analysis: | 见限定音段分析：
chinese_sense: mediated — direct online lexicographic entry within listed basic/detailed section; ancient quotations mediated unless explicitly stated; Mainland-first scope retained, not a direct print audit. | 汉语义项：间接证据 — 使用在线词典中所列基本或详细条目；古籍引文如无特别注明均属转引。沿用大陆纸本优先范围，纸本未直接核验。
chinese_sense: pending — Pending: specific editions/entries not obtained; no page invented | 汉语义项：待核 — 尚未取得具体版次或条目；未补写页码。
comparison_inference: lead — Editorial comparison; previous qualitative levels and unvalidated component scores remain in original Research fields. | 比较推论：线索 — 编辑比较；原定性等级和未经验证的分项分数留在原研究字段。
`),
  },
};
