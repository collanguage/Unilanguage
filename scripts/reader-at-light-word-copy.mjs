const pairs = text => text.trim().split("\n").map(row => row.split(" | "));

function selectParallelProse(html, zh) {
  return html.replace(/(<h[2-4]>)([^<>]+) <span(?: class="heading-translation")?>([^<>]+)<\/span>(<\/h[2-4]>)/g,
    (_, open, chinese, english, close) => open + (zh ? chinese : english.trim().replace(/^· /, "")) + close)
    .replace(/(<(?:p|figcaption|div)\b[^>]*>)([^<>]*|<strong>[^<>]+<\/strong>(?:<br\s*\/?>)?[^<>]*)(<\/(?:p|figcaption|div)>)/g,
      (node, open, content, close) => {
        const heading = content.match(/^<strong>[^<>]+<\/strong>(?:<br\s*\/?>)?/)?.[0] || "";
        const body = content.slice(heading.length);
        const sentences = body.split(" · ");
        if (sentences.length !== 2 || !/\p{Script=Han}/u.test(sentences[1]) ||
            !/[.!?]\s*$/.test(sentences[0]) || !/[。！？]\s*$/.test(sentences[1])) return node;
        return open + heading + (zh ? sentences[1] : sentences[0]) + close;
      });
}

const sharedChinese = pairs(`
Language Book · Literary with independent lexical / hypothesis layers | 语言书 · 文学、词义与假说分层
Author’s Literary / Semantic Creation | 作者的文学／语义创作
Literary freedom ≠ historical evidence. | 文学创作与历史证据分开评估。
Evidence boundaries / 证据边界 | 证据边界
Research / Evidence / Counterinterpretation | 研究、证据与反向解释
Full record / reversible provenance | 完整记录／可追溯出处
Context and sense determine the translation. | 译法取决于义项和语境。
Candidate · Historical Relation: Not claimed | 候选 · 未主张历史关系
Literary · Historical Relation: Not claimed | 文学 · 未主张历史关系
Interpretive · Historical Relation: Not claimed | 解释性 · 未主张历史关系
Original prose, including cultural and spiritual assertions, remains author interpretation rather than independently verified factual evidence. | 原散文中的文化和宗教表述属于作者解读，未作为经独立核验的事实证据。
`);

const lightHistory = "English light (brightness) ← Middle English light ← Old English lēoht/līht, inherited Germanic; deeper reconstructed *leuk- family. French lumière ← Christian Latin luminaria (plural of luminare), related to lumen. Latin lux is a related family member, NOT an intermediate ancestor of lumière. Chinese 籁 has its own instrument/sound senses.";
const lightHistoryZh = "英语 light 的光亮义经中古英语 light 上溯到古英语 lēoht／līht，继承自日耳曼语，更深层属于拟构的 *leuk- 词族。法语 lumière 来自基督教拉丁语 luminaria（luminare 的复数），与 lumen 有关。拉丁语 lux 属于相关词族，未作为 lumière 的中间祖形。汉语“籁”独立具有乐器及声音义。";

export const lightCopy = {
  title: ["LIGHT reading edition", "LIGHT 词条阅读版"],
  parallel: selectParallelProse,
  en: pairs(`
① Literary Introduction / Author Observation（作者原始观察） | ① Literary introduction and author observation
② Basic Meaning（基本词义） | ② Basic meaning
③ Multilingual Mapping（多语言对应） | ③ Multilingual mapping
④ Etymology（词源） | ④ Etymology
⑤ Multidimensional Mapping（多维映射） | ⑤ Multidimensional mapping
⑥ Mapping Justification（映射论证） | ⑥ Mapping justification
Literary Mapping · 文学映射 | Literary mapping
Published Bilingual Literary Work · 正式发表双语文学作品 | Published bilingual literary work
Chinese original with English literary translation · 中文原作与英文文学译文 | Chinese original with English literary translation
English Literary Translation · 英文译文 | English literary translation
原稿随附音乐链接： | Music link supplied with the manuscript:
。该链接作为创作背景保留，不作为研究证据。 | . Retained as creative context, without a research-evidence role.
词语记 | Notes on words
Publication note · 发表说明： | Publication note:
Entry Status · 词条状态: Published · 已发表. Mapping Status · 映射状态: Candidate · 候选. Literary Status · 文学状态: Published · 已发表. | Entry status: Published. Mapping status: Candidate. Literary status: Published.
以下为 Jinkai Liu 的文学作品《如光天籁》，按网页阅读分节，保留中文原文的文学、宗教与哲学表达，并配以英文文学译文。中文为原作，英文为本双语页面译文。作品本身为 Published；它不构成 light→籁 的历史词源证据或实验验证。 · The Chinese text is the original work; the English text is its literary translation for this bilingual edition. Publication does not turn the work into historical-etymological or experimental evidence. | Jinkai Liu’s published literary work Music of Heaven, Like Light is divided into web reading sections. Its Chinese original, including literary, religious and philosophical expressions, is preserved in the archive. This English rendering is the literary translation. Publication provides no historical evidence or experimental verification for light → 籁.
`),
  "zh-Hans": [...sharedChinese, ...pairs(`
① Literary Introduction / Author Observation（作者原始观察） | ① 文学导入／作者原始观察
② Basic Meaning（基本词义） | ② 基本词义
③ Multilingual Mapping（多语言对应） | ③ 多语言对应
④ Etymology（词源） | ④ 词源
⑤ Multidimensional Mapping（多维映射） | ⑤ 多维映射
⑥ Mapping Justification（映射论证） | ⑥ 映射论证
⑦ Protocol References（协议依据） | ⑦ 协议依据
⑧ Translation Protocol（UTP） | ⑧ 翻译协议（UTP）
⑨ Examples（例句） | ⑨ 例句
⑩ Community（社区共创） | ⑩ 社区共创
Read the complete Chinese original and English literary translation → | 阅读完整中文原作与英文文学译文 →
Author’s Literary / Semantic Creation. Literary freedom ≠ historical evidence. | 作者的文学／语义创作。文学创作与历史证据分开评估。
Historical / lexical branches | 历史／词汇分支
Standard Meaning / Identity | 通用词义／词汇身份
LEXICAL | 词义
HYPOTHESIS | 假说
LITERARY | 文学
These are explicitly scoped branches and comparisons. Transformation arrows below are not historical chronology. | 各分支及比较均有明确适用范围。下文转换箭头表示分析关系，不代表历史时间顺序。
Evidence Status: Candidate · B (entry mapping only). Featured selection is editorial, not an evidence grade. Pending is a valid research result. | 证据状态：候选 · B（仅限词条映射）。精选属于编辑决定，证据等级独立记录。待定是有效的研究结果。
English light → 光 guāng is the brightness sense. French lumière is a separate Romance form; lux is related, not a link inserted into its derivation. | 英语 light → 光 guāng 对应光亮义。法语 lumière 属于独立的罗曼语词形，lux 与其相关，但不置于它的派生链中。
light /laɪt/ ↔ 籁 lài: limited segmental resemblance, English final /t/ and Mandarin tone differ; brightness and sound differ. lumière /ly.mjɛʁ/ ↔ 籁 is weaker. L→光 remains Untested / Pending; poetry is motivation, not a result. | light /laɪt/ ↔ 籁 lài：音段相似有限，英语韵尾 /t/ 与普通话声调不能对应，光亮和声音义也有区别。lumière /ly.mjɛʁ/ ↔ 籁 的近似更弱。L→光仍未检验／待定；诗歌是研究动机。
《如光天籁》 by Jinkai Liu remains Author’s Literary / Semantic Creation. LIGHT ↔ SOUND / MUSIC is free artistic interpretation, not historical or experimental evidence. | Jinkai Liu 的《如光天籁》属于作者文学／语义创作。光 ↔ 声音／音乐属于艺术联想，与历史及实验证据分别记录。
Final Tier D Batch 2: Literary with independent lexical / hypothesis layers; Ready to migrate with Pending layer. | 最终 D 层第 2 批：文学、词汇及假说分层。可迁移，待核证据仍待核。
Featured Mapping: Pending. Semantic research value is independent of phonetic resemblance. Mainland print evidence remains Pending. | 精选映射：待定。语义研究价值与语音相似度独立。大陆纸本证据仍待核。
Transformation Mapping ≠ diachronic chronology. Protocol relation ≠ lexical etymology. Literary freedom ≠ historical evidence. Historical Relation: Not claimed. | 转换映射、历时顺序、协议关系、词汇词源和文学创作均分开记录。未主张历史关系。
Meaning and structural fit are independent of phonetic resemblance. No Featured winner is selected. Mainland print evidence remains Pending. | 词义、结构吻合度与语音相似度分开评估。尚未选定精选项，大陆纸本证据待核。
籁 denotes instrument/sound, not the normal Chinese word for visible light. | “籁”表示乐器或声音。可见光的通用汉语词为“光”。
Literary Mapping · 文学映射 | 文学映射
Published Bilingual Literary Work · 正式发表双语文学作品 | 正式发表双语文学作品
Chinese original with English literary translation · 中文原作与英文文学译文 | 中文原作
Publication note · 发表说明： | 发表说明：
Entry Status · 词条状态: Published · 已发表. Mapping Status · 映射状态: Candidate · 候选. Literary Status · 文学状态: Published · 已发表. | 词条状态：已发表。映射状态：候选。文学状态：已发表。
以下为 Jinkai Liu 的文学作品《如光天籁》，按网页阅读分节，保留中文原文的文学、宗教与哲学表达，并配以英文文学译文。中文为原作，英文为本双语页面译文。作品本身为 Published；它不构成 light→籁 的历史词源证据或实验验证。 · The Chinese text is the original work; the English text is its literary translation for this bilingual edition. Publication does not turn the work into historical-etymological or experimental evidence. | 以下为 Jinkai Liu 已发表的《如光天籁》中文原作，按网页阅读分节，保留原作的文学、宗教和哲学表达。作品的发表不构成 light→籁 的历史词源证据或实验验证。
中文原文 · Chinese Original | 中文原文
Editorial illustration, not an early attestation. | 编辑示例，不作早期书证。
Contribute precise dictionary entries, independent evidence or counterexamples. Pending is a valid research result. | 欢迎提供精确的词典条目、独立证据或反例。待定是有效的研究结果。
`), [lightHistory, lightHistoryZh]],
  parts: {
    en: pairs(`
光 / 光亮（brightness noun；不含“重量轻”同形词） | 光 / 光亮 (brightness noun; excludes the low-weight homograph)
`),
    "zh-Hans": [[lightHistory, lightHistoryZh], ...pairs(`
光 / 光亮（brightness noun；不含“重量轻”同形词） | 光／光亮（光亮义名词；不含“重量轻”同形词）
Modern semantic comparison; Historical Relation: Not claimed. | 现代语义比较；未主张历史关系。
Old / Middle / Modern English · Old English before 1100; later inherited forms: brightness / illumination. | 古英语／中古英语／现代英语 · 古英语早于 1100 年，后续为继承词形：光亮／照明。
Christian Latin / French · Late Antiquity / French attested 11th century: light; separate Romance lineage. | 基督教拉丁语／法语 · 古代晚期／法语 11 世纪有书证：光；独立的罗曼语词史。
Chinese · Historical instrument sense; present-day sound usage: instrument / sound; independent comparison. | 汉语 · 历史乐器义与现代声音用法：乐器／声音；独立比较。
Translate the selected sense first: | 优先按所选义项翻译：
A literary or structural comparison never replaces the ordinary meaning automatically. | 文学及结构比较不自动替代通用词义。
basic/detailed senses only | 限基本及详细义项
focused dictionary verification | 专项词典核查
`)],
  },
};

export const atCopy = {
  title: ["AT reading edition", "AT 词条阅读版"],
  imageLabels: new Map(pairs(`
Illustration of two young astronauts close together with a blue planet and stars behind them | 两位年轻宇航员靠在一起，身后是蓝色行星与星空
First page of an original handwritten musical score with notes, Chinese annotations, corrections and paper creases | 手写乐谱第一页，含音符、中文批注、修改及折痕
Second page of an original handwritten musical score headed by a Chinese title, with notes and extensive revisions | 手写乐谱第二页，有中文题名、音符及多处修订
Wide blue galaxy and dense star field against deep space | 深空中的蓝色银河与密集星群
`)),
  parallel(html, zh) {
    return selectParallelProse(html, zh)
      .replace(/(<div class="pair">)\s*<div lang="en">([\s\S]*?)<\/div>\s*<div lang="zh-Hans">([\s\S]*?)<\/div>\s*<\/div>/,
        (_, open, en, chinese) => open + "<div>" + (zh ? chinese : en) + "</div></div>")
      .replace(/(<div class="boundary">\s*<strong>Reading boundary · 阅读边界：<\/strong>)([\s\S]*?) · (<em>at<\/em>[\s\S]*?)(<\/div>)/,
        (_, open, en, chinese, close) => open + " " + (zh ? chinese : en.trim()) + close)
      .replace(/(<strong>Editorial Policy · 编辑原则<\/strong><br\s*\/?>)\s*([^<]+)<br\s*\/?>\s*<span lang="en">([^<]+)<\/span>/,
        (_, heading, chinese, en) => heading + (zh ? chinese.trim() : en))
      .replace(/<p class="literary-proposition" lang="zh-Hans">([\s\S]*?)<\/p>\s*<p class="literary-proposition" lang="en">([\s\S]*?)<\/p>/g,
        (_, chinese, english) => '<p class="literary-proposition">' + (zh ? chinese : english) + "</p>")
      .replace(/<p>爱一个人，首先意味着([^<]+)<\/p>\s*<p lang="en">([^<]+)<\/p>/,
        (_, chinese, english) => "<p>" + (zh ? "爱一个人，首先意味着" + chinese : english) + "</p>");
  },
  en: pairs(`
Reading boundary · 阅读边界： | Reading boundary:
Editorial Policy · 编辑原则 | Editorial policy
at、在的词义、语音与历史边界 | Lexical, phonetic and historical scope of at and 在
宇航视觉与两页原始手写曲谱 | Spaceflight visuals and two pages of the original handwritten score
可作介词性标记，也可表达“存在、处于”。如“在家、在这里、在此刻、我在”。“在”与 | 在 can serve as a prepositional marker or express existence or position, as in 在家, 在这里, 在此刻 and 我在. The grammatical distributions of 在 and
的语法分布并不完全相同。 | do not completely overlap.
“爱”在本页通过 | 爱 enters the work through
的减去声母而进入作品。这是一项有意创造的文学转换，不是“在”与“爱”的词源关系。 | by dropping the initial consonant. This is a deliberate literary transformation and is independent of the etymologies of 在 and 爱.
Unestablished; no claim of common origin · 未确立；不声称共同来源 | Unestablished. No claim of common origin.
Author-provided materials; creation source/date not recorded except manuscript identity · 作者提供；除原始手稿身份外，创作来源／年代未记录 | Materials supplied by the author. Creation source and dates are unrecorded apart from manuscript identity.
English preposition: location / time / state / relation; 在 / 于 / 向等随语境变化。 | English preposition expressing location, time, state or relation, with translations such as 在, 于 and 向 depending on context.
在 → 爱；爱就是在，爱在，世界就在。Author’s Literary/Semantic Creation, not historical evidence. | 在 → 爱: Love is presence. Where love is, the world is. Author’s literary and semantic creation, without a historical-evidence role.
文字成为歌词，歌词成为旋律；语言在这里不再只是意义，也是声音。The paper texture, erasures, annotations and revisions are retained as part of the work’s history. | Words become lyrics, and lyrics become melody. Here language is sound as well as meaning. The paper texture, erasures, annotations and revisions are retained as part of the history of the work.
Original musical manuscript · 原始手写曲谱，第 1 页。Author-provided scan; date not recorded. | Original handwritten score, page 1. Author-provided scan. Date unrecorded.
Original musical manuscript · 原始手写曲谱，第 2 页。Author-provided scan; date not recorded. | Original handwritten score, page 2. Author-provided scan. Date unrecorded.
Archive note · 档案说明：The images are presented without cleanup or transcription. A future typeset score, if produced, should be labelled separately as a transcription and must not replace these originals. · 图像未经清稿或重新制谱；未来如制作整理谱，应另行标注，不能替代原稿。 | Archive note: the images are presented without cleanup or transcription. Any future typeset score should be labeled separately as a transcription and must not replace these originals.
“在”有自身的汉字文献、构形与汉语语法史。本页只比较现代声音印象与部分语义结构，不以字形或现代读音倒推跨语系同源。 | 在 has its own history in Chinese writing, character form and grammar. This entry compares modern sound impressions and limited semantic structure. Neither character form nor modern pronunciation can establish cross-family cognacy here.
词条可以发表，假说必须标级，文学可以自由展开，证据必须独立核验。 | Entries may be published, hypotheses must be graded, literature can develop freely, and evidence must be evaluated independently.
`),
  "zh-Hans": [...sharedChinese, ...pairs(`
STRUCTURAL | 结构
LITERARY | 文学
at /æt/ · preposition | at /æt/ · 介词
LOCATION → PRESENCE | 位置 → 存在
Reference points · 核验入口 | 核验入口
Language Book · Public Entry 003 · 语言书公开词条 003 | 语言书公开词条 003
Love Is Presence · 爱在，世界就在 | 爱在，世界就在
Three reading paths · 三条阅读路径 | 三条阅读路径
Language / Evidence · 语言／证据 | 语言／证据
Literary Layer · 文学层 | 文学层
Archive · 档案 | 档案
English · 英语 | 英语
Chinese · 汉语 | 汉语
Semantic intersection · 语义交点 | 语义交点
French comparison · 法语参照 | 法语参照
Candidate observation · 候选观察 | 候选观察
Vowel observation · 元音观察 | 元音观察
Unmatched structure · 未对应结构 | 未对应结构
Semantic support · 语义支持 | 语义支持
Historical relation · 历史关系 | 历史关系
Evidence status · 证据状态： | 证据状态：
Track A · 轨道 A | 轨道 A
Track B · 轨道 B | 轨道 B
Track C · 轨道 C | 轨道 C
Entry · 词条 | 词条
Author · 作者 | 作者
Entry Status · 词条状态 | 词条状态
Mapping / Hypothesis · 映射／假说 | 映射／假说
Mapping / Hypothesis Status · 映射／假说状态 | 映射／假说状态
Evidence / Historical Relation · 证据／历史关系 | 证据／历史关系
Visual metadata · 视觉元数据 | 视觉元数据
Version / Date · 版本／日期 | 版本／日期
Experiment · 实验 | 实验
Not tested · 未测试 | 未测试
Published · 已发表 | 已发表
Candidate · 候选 | 候选
Unestablished · 未确立 | 未确立
Reading boundary · 阅读边界： | 阅读边界：
Editorial Policy · 编辑原则 | 编辑原则
Marks a point or position in space, time, activity or state: | 标记空间、时间、活动或状态中的点或位置：
. Its central function is relational location; it does not by itself mean “love.” | 。核心作用是标示相对位置，本身不表示“爱”。
Unestablished; no claim of common origin · 未确立；不声称共同来源 | 未确立；不声称共同来源
Author-provided materials; creation source/date not recorded except manuscript identity · 作者提供；除原始手稿身份外，创作来源／年代未记录 | 作者提供；除原始手稿身份外，创作来源及年代未记录
Original page archive / 历史研究版本 | 历史研究版本
Author’s Literary / Semantic Creation | 作者的文学／语义创作
Literary Proposition · 文学命题 | 文学命题
Original Manuscript · 原始手稿 | 原始手稿
Language and Semantic Analysis · 语言与语义分析 | 语言与语义分析
Mapping and Evidence Status · 映射与证据状态 | 映射与证据状态
Independent Historical Tracks · 独立历史轨道 | 独立历史轨道
Editorial Note and Community Review · 编辑说明与社区评审 | 编辑说明与社区评审
Language Book · Second-Pipeline Pilot · Jinkai Liu | 语言书 · 第二流程试点 · Jinkai Liu
English preposition: location / time / state / relation; 在 / 于 / 向等随语境变化。 | 英语介词，表示地点、时间、状态或关系，可依语境译为在、于、向等。
Featured Candidate: 在 zài · Limited Structural-Semantic Candidate | 精选候选：在 zài · 有限的结构语义候选
Evidence Status: Candidate · C (entry mapping only). Featured selection is editorial, not an evidence grade. Pending is a valid research result. | 证据状态：候选 · C（仅限词条映射）。精选为编辑选择，证据等级单独记录。待定是有效的研究结果。
at ↔ 在 zài: limited location/presence comparison; not unconditional lexical equivalence. | at ↔ 在 zài：限于位置／存在的比较，互译仍需看具体语境。
在 → 爱；爱就是在，爱在，世界就在。Author’s Literary/Semantic Creation, not historical evidence. | 在 → 爱；爱就是在，爱在，世界就在。属于作者文学／语义创作，不作历史证据。
Counterinterpretation: at is not always 在; progressive 在 is not at. Presence need not imply love, and love can persist through absence. | 反向解释：at 并不总译为“在”，进行体标记“在”也不译成 at。存在并不必然意味着爱，缺席时爱依然可能存在。
Pending: Mainland printed dictionary/grammar entries, historical details, old sound tests, manuscript dates and some media provenance. | 待核：大陆纸本词典与语法书条目、历史细节、旧音测试、手稿年代及部分媒体出处。
Historical Relation: Not claimed. Literary / cultural / transformation / experimental / proper-name layers are independently scoped; schema validity is not evidence validity. | 历史关系：未提出主张。文学、文化、转换、实验和专名各层分别限定范围。数据结构通过校验不等于证据成立。
AT → LOCATION → PRESENCE → 在 → 爱 → RELATION → WORLD | AT → 位置 → 存在 → 在 → 爱 → 关系 → 世界
文字成为歌词，歌词成为旋律；语言在这里不再只是意义，也是声音。The paper texture, erasures, annotations and revisions are retained as part of the work’s history. | 文字成为歌词，歌词成为旋律；语言在这里不再只是意义，也是声音。纸面纹理、擦改、批注和修订均作为作品历史的一部分保留。
Original musical manuscript · 原始手写曲谱，第 1 页。Author-provided scan; date not recorded. | 原始手写曲谱，第 1 页。作者提供的扫描件，未记录日期。
Original musical manuscript · 原始手写曲谱，第 2 页。Author-provided scan; date not recorded. | 原始手写曲谱，第 2 页。作者提供的扫描件，未记录日期。
Archive note · 档案说明：The images are presented without cleanup or transcription. A future typeset score, if produced, should be labelled separately as a transcription and must not replace these originals. · 图像未经清稿或重新制谱；未来如制作整理谱，应另行标注，不能替代原稿。 | 档案说明：图像未经清稿或重新制谱。未来如制作整理谱，应另行标注为转录，不能替代原稿。
Provenance only. Earlier wording is retained for comparison; the frozen classifications above govern the current entry. Historical interpretations below are not newly endorsed. | 以下仅作出处记录。保留较早措辞供比较；当前词条以上方冻结分类为准。此处未重新确认历史解读。
Mapping Level C — Phonetic-semantic candidate; Literary transformation Level D | 映射层级 C — 音义候选；文学转换层级 D
The English form continues an independently documented Germanic history, including Old English | 英语词形延续有独立文献记录的日耳曼语历史，包括古英语
. This page does not use that history to derive Chinese 在. | 。此处不以这段词史推导汉语“在”。
English pronunciation, function and historical note. | 英语发音、功能与词史说明。
independent Chinese character and historical-form research entry point. | 汉字与历史字形的独立研究入口。
`)],
  parts: {
    en: pairs(`
中文原作 · Chinese Original | Chinese original
English Literary Translation · 英文文学译文 | English literary translation
第一段 · Verse I | Verse I
第二段 · Verse II | Verse II
第三段 · Verse III | Verse III
`),
    "zh-Hans": pairs(`
English Literary Translation · 英文文学译文 | 英文文学译文
中文原作 · Chinese Original | 中文原作
中文原作，网页分段 · Chinese Original, arranged for the web | 中文原作，网页分段
第一段 · Verse I | 第一段
第二段 · Verse II | 第二段
第三段 · Verse III | 第三段
`),
  },
};
