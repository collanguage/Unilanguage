// Localize the reading editions while retaining the original archived entry.
const pairs = text => text.trim().split("\n").map(line => line.split(" | "));

const sourceScope = {
  en: "Lewis &amp; Short, Merriam-Webster and CNRTL document the Latin, English and French word histories. The Latin WHOLE structure and the sense of turning do not establish cosmic motion. Han Dian provides dictionary senses, character analyses and quotations through later dictionaries. In the cited Huainanzi passage, 宙 refers to time and 宇 to spatial directions. That wording is from an online transcription. It does not establish the first use or origin of the compound. The TURN comparison with 斡 is a candidate. Historical sound fit remains unevaluated, and neither the WO cluster nor Latin–Chinese cognacy is established. Exact print editions and pages remain pending.",
  zh: "《刘易斯与肖特拉丁语词典》、韦氏词典和 CNRTL 提供拉丁语、英语与法语词史。拉丁语的整体结构和转动义不能证明宇宙运动。汉典提供字词义项、字形分析与后世辞书转引。《淮南子·齐俗训》该段中的“宙”指时间，“宇”指空间方位。所引为线上转录，不能据此确定复合词的最早用例或起源。斡与 TURN 的比较仍属候选，历史语音吻合度未评估，WO 词群关系及拉丁语与汉语的同源关系均未确立。具体纸本版次与页码仍待核。",
};

function updateReaderSources(html, zh) {
  const huainanzi = "https://zh.wikisource.org/wiki/%E6%B7%AE%E5%8D%97%E5%AD%90/%E9%BD%8A%E4%BF%97%E8%A8%93";
  const title = zh ? "维基文库：《淮南子·齐俗训》（线上转录）" : "Wikisource: Huainanzi, Qisu Xun (online transcription)";
  return html
    .replace(/<a href="https:\/\/ctext\.org\/dictionary\.pl\?char=(?:%E6%96%A1|%E6%B8%A6)&amp;if=en">[^<]+<\/a>; /g, "")
    .replace(/href="https:\/\/ctext\.org\/text\.pl\?if=gb&amp;node=3206">[^<]+<\/a>/,
      'href="' + huainanzi + '">' + title + "</a>")
    .replace('<ol class="source-list">', '<p data-universe-source-scope>' + sourceScope[zh ? "zh" : "en"] +
      '</p><ol class="source-list">');
}

export const universeCopy = {
  title: ["UNIVERSE reading edition", "UNIVERSE 词条阅读版"],
  parallel(html, zh) {
    return updateReaderSources(html, zh).replace(/>([^<>]+)</g, (node, text) => {
      const pair = parallelLabels.get(text.trim());
      return pair ? ">" + pair[zh ? 1 : 0] + "<" : node;
    }).replace(/<blockquote>The universe is a poem written by existence itself\.<\/blockquote>\s*<blockquote lang="zh-Hans">宇宙，是存在自己写成的一首诗。<\/blockquote>/,
      zh ? '<blockquote lang="zh-Hans">宇宙，是存在自己写成的一首诗。</blockquote>' : '<blockquote lang="en">The universe is a poem written by existence itself.</blockquote>')
      .replace(/<p>The observable universe is studied through astronomy and cosmology\.<\/p>\s*<p lang="zh-Hans">可观测宇宙通过天文学与宇宙学加以研究。<\/p>/,
        zh ? "<p>可观测宇宙通过天文学与宇宙学加以研究。</p>" : "<p>The observable universe is studied through astronomy and cosmology.</p>")
      .replace(/<blockquote lang="zh-Hans">也许古人已经认识到宇宙具有旋转或螺旋式运动，并将这种认知保留在([\s\S]+?)一类语言结构之中。<\/blockquote>/,
        (original, form) => zh ? original : '<blockquote lang="en">Perhaps people in antiquity had already recognized rotary or spiral motion in the universe and preserved this idea in linguistic structures such as ' + form + '.</blockquote>')
      .replace(/<blockquote>Language may preserve traces([^<]+)<\/blockquote>\s*<blockquote lang="zh-Hans">([^<]+)<\/blockquote>/,
        (_, english, chinese) => "<blockquote>" + (zh ? chinese : "Language may preserve traces" + english) + "</blockquote>")
      .replace(/<p>Across languages and cultures, do expressions for cosmic totality recruit([\s\S]+?)more often than matched non-cosmic concepts\?<\/p>\s*<p lang="zh-Hans">[^<]+<\/p>/,
        (_, list) => zh ? "<p>不同语言和文化在表达宇宙整体时，是否比匹配的非宇宙概念更频繁调用<strong>一／转／循环／包围／空间／时间</strong>？</p>" :
          "<p>Across languages and cultures, do expressions for cosmic totality recruit" + list + "more often than matched non-cosmic concepts?</p>")
      .replace(/aria-label="([^"]+)"/g, (original, label) => zh && labels[label] ? 'aria-label="' + labels[label] + '"' : original);
  },
  en: pairs(`
Research / Evidence｜研究与证据 | Research and evidence
Diachronic Stage Mappings｜重要阶段 | Diachronic stage mappings
当前模型、证据与 Pending | Current model, evidence and pending checks
迁移前摘要：已被当前分层结论取代，非当前 Featured | Pre-migration summary superseded by the current layered assessment
完整结构化研究记录 | Complete structured research record
可靠边界 | Limits of the established evidence
可发表的历史链是： | The publishable historical chain is:
历史词源已确立 | Historical etymology established
《说文》：“運也”；后世有动、旋等义。 | The Shuowen defines it as 運也. Later senses include movement and rotation.
“斡，轉也”可核验；与 Latin 无同源主张。 | The gloss “斡，轉也” can be checked. No Latin cognacy is claimed.
“渦辨回川”，注“旋流也”。 | The recorded phrase “渦辨回川” is glossed as “旋流也” (swirling current).
“宇宙”通常译为 | The usual English translation of 宇宙 is
；强调秩序化整体时可据语境选择 | . Where the context emphasizes an ordered whole, a possible translation is
。一／转／斡／涡等是 Mapping 候选，不是默认译词。 | . 一, 转, 斡 and 涡 are mapping candidates and are not default translations.
在词史中贡献整体义；这不等于声称宇宙物质曾按字面“转成一个”。 | historically contributes the whole or totality sense. The sentence does not claim that cosmic matter literally turned into one.
巢穴、凹陷、弄弯可引出曲线／包围；未确立历史 ROTATION 义。 | Nest, depression and bending can suggest curvature or enclosure. A historical ROTATION sense remains unestablished.
词义是蜗牛；螺旋来自壳形，不是“旋转”的词汇义。 | The lexical meaning is snail. The spiral is a property of the shell.
有环绕、周遍、完备等可证义；不属现代 WO 音簇。 | Attested senses include going around, pervasiveness and completeness. It is outside the modern WO sound cluster.
表示闭合、聚合，接近“合为整体”的结果，不是 TURN。 | Its closure and aggregation senses approach the result of joining into a whole, separate from TURN.
对应完整／全部的结果，不是旋转操作。 | It corresponds to the result of completeness or totality, separate from the turning operation.
直接对应 UNI／unus 的语义原语；这里只主张语义对应。 | It directly matches the semantic primitive of UNI / unus. The claim is limited to meaning.
词条可以发表，假说必须标级，文学可以自由展开，证据必须独立核验。 | Entries may be published, hypotheses must be graded, literature may develop freely, and evidence must be independently verified.
`),
  "zh-Hans": pairs(`
Language Book · Author: Jinkai Liu | 语言书 · 作者：Jinkai Liu
Diachronic Stage Mappings｜重要阶段 | 历时阶段映射
Research / Evidence｜研究与证据 | 研究与证据
Historical Etymology | 历史词源
WO Cluster Hypothesis | WO 音簇假说
Geometry / Cognition | 几何／认知
Chinese Construction | 汉语构词
Literary · Not historical evidence | 文学创作 · 不作历史证据
Standard translation | 通用译义
The whole of space, time, matter and energy; also a complete conceptual world. | 空间、时间、物质与能量的整体，也可指一个完整的概念世界。
Language Book Mapping | 语言书映射
Root → operation → candidate network | 词根 → 操作 → 候选网络
It asks how the meaning is built; it does not replace the standard translation. | 考察意义如何构成，通用译义仍独立保留。
Latin form | 拉丁语形式
historically documented | 有历史文献记录
Decomposition | 构词分解
Operations | 操作
ONE + TURNED | 一＋转
not modern “poetry verse” | 与现代“诗行”义有别
Result | 结果
WHOLE | 整体
all together / entire | 聚在一起／全部
Direct structure | 直接结构
semantic mapping | 语义映射
Motion / geometry | 运动／几何
different evidence grades | 证据等级各异
Totality results | 整体结果
no unique primary selected | 未选唯一首要项
Translation ≠ Mapping： | 译义与映射分开记录：
“宇宙” remains the standard translation. The second chain is an experimental semantic-operation map; it is not a historical derivation. | “宇宙”仍为通用译义。第二条链是实验性的语义操作图，历史派生关系未获确立。
Documented Latin structure | 有文献记录的拉丁语结构
means “all together, whole, entire” and is analyzed as | 表示“全在一起、整体、全部”，可分析为
plus | 加上
, the participial form of | ，后者是下列动词的分词形式：
: “turned into one; combined into one whole.” English | ，合起来指“转成一体、结合成一个整体”。英语
continues Latin | 延续拉丁语
; French | 。法语
belongs to the same Latin history. | 属于同一拉丁语词史。
Established · High confidence | 已确立 · 高置信度
What about modern | 如何理解现代
? · 现代 verse 呢？ | ？
English | 英语
“a poetic line” belongs to the wider historical family through Latin | 的“诗行”义通过下列拉丁语形式归入更广泛的词族：
“line/row,” itself related to turning. That later poetic sense is not the operative modern meaning in the decomposition of | ，义为“行／列”，本身与转动有关。较晚的诗歌义不用于分析
Each candidate is rated by its own lexical, historical, phonetic or visual evidence. | 每个候选按其词汇、历史、语音或视觉证据单独评分。
TURN · ROTATION | 转向 · 旋转
Direct semantic candidate | 直接语义候选
Strong semantic candidate | 强语义候选
VORTEX · ROTATION | 涡旋 · 旋转
Geometry candidate | 几何候选
CURL · ENCLOSURE | 卷曲 · 包围
Cognitive / Visual Candidate | 认知／视觉候选
SPIRAL-FORM · CURL | 螺旋形 · 卷曲
AROUND · CYCLE · COMPLETE | 环绕 · 循环 · 完整
Semantic result candidate | 语义结果候选
JOIN · WHOLE | 汇合 · 整体
Whole / Totality candidate | 整体／总和候选
COMPLETE · WHOLE | 完整 · 整体
ONE | 一
Direct structural candidate | 直接结构候选
Established · High | 已确立 · 高
Latin formation and the individually cited Chinese lexical meanings. | 拉丁语构词及分别引证的汉语字义。
Candidate / Untested · Low | 候选／未检验 · 低
斡 wò、涡 wō、窝 wō、蜗 wō share nearby modern Mandarin forms, but neither common Chinese origin nor Latin relation is claimed. | 斡 wò、涡 wō、窝 wō、蜗 wō 的现代普通话形式接近。研究未主张它们在汉语中同源，也未主张与拉丁语有历史关系。
Geometry / Cognitive Mapping | 几何／认知映射
Interpretive · Medium | 解释性 · 中
Abstract → Motion → Geometry → Symbol: TURN → ROTATION → VORTEX / CURL / ENCLOSURE. | 抽象 → 运动 → 几何 → 符号：转向 → 旋转 → 涡旋／卷曲／包围。
Chinese Traditional Construction | 汉语传统构词
Historically supported | 有历史支持
宇 + 宙 → SPACE + TIME → COSMOS, independent of the Latin mapping. 《淮南子》：“往古來今謂之宙，四方上下謂之宇。” | 宇＋宙 → 空间＋时间 → 宇宙。此比较与拉丁语映射独立。《淮南子》：“往古來今謂之宙，四方上下謂之宇。”
This v1.0 record preserves modern readings. It does not guess Old or Middle Chinese reconstructions; named historical phonological systems may be added in a separately sourced revision. | v1.0 记录保留现代读音。上古音和中古音拟音须有依据，可在另有来源的修订中补入具名拟音体系。
Speculative / Testable | 推测性／可检验
Hypothesis Status | 假说状态
Historical Evidence | 历史证据
Unestablished | 尚未确立
Scientific Claim | 科学主张
Not established by etymology | 词源无法确立
Untested · Low confidence | 未检验 · 低置信度
Required controls: language-family dependence, borrowing, source age, semantic coder agreement, and a pre-registered baseline. | 必要对照包括语系依赖、借用、来源年代、语义编码者一致性和预先登记的基线。
English → Chinese | 英语 → 汉语
normally translates as | 通常译为
. Root-level operations are editorial analysis and should not replace the ordinary translation. | 。词根级操作属于编辑分析，不应替代通用译法。
Corrections are welcome for reference editions, historical readings tied to named reconstructions, negative examples for the WO cluster, and cross-linguistic controls for Cosmic Motion Encoding. | 欢迎补正参考版本、提供具名体系的历史拟音、WO 音簇的反例及宇宙运动编码的跨语言对照。
Language Book | 语言书
Man · Human | MAN · 人
Status | 状态
Entry: Published · Mapping: Supported structural comparison · Historical cross-language relation: Not claimed | 词条：已发布 · 映射：结构对比获支持 · 跨语言历史关系：未主张
Latin universus / universum → English universe; uni- + versus ← vertere are components, not separate dated ancestors. | 拉丁语 universus／universum → 英语 universe。uni- 和源自 vertere 的 versus 是构词成分，不是独立断代祖形。
WHOLE / UNITY; independent comparison with SPACE + TIME | 整体／统一；与空间＋时间的比较独立
Existing comparison has research value; no new candidate search. | 既有比较有研究价值；未进行新候选搜索。
borrowing from LATIN-WHOLE: English word derives from Latin whole/entirety; intermediates summarized. Modern verse is not an ancestor. | 借自 LATIN-WHOLE：英语词源自拉丁语的整体义，此处简述中间阶段。现代 verse 不是祖形。
Historical source pronunciation Pending. Spelling/group membership is not an evaluated sound match. | 源词历史发音待核。拼写与分组归属不能代替音近评估。
Not separately evaluated in existing research; no new rating. | 既有研究未单独评估；无新增评级。
Modern standard translation, separate from both TURN candidate and structural comparison. | 现代通用译义，与“转动”候选及结构比较分开。
Strong TURN / ROTATION semantic candidate; no Latin–Chinese cognacy is claimed. | “转动／旋转”语义的强候选；未主张拉丁语和汉语同源。
The ordinary lexical translation remains separate from the research mapping. | 日常词汇译法和研究映射分开。
`),
  parts: {
    en: pairs(`
迁移前研究档案：旧 Featured、合并评分及假说不代表当前结论；请以页首和当前模型为准。 | Pre-migration research archive. The header and current model provide the current assessment. Earlier Featured choices, aggregate scores and hypotheses are historical.
Featured 斡 wò 只绑定 TURN 历史成分；Semantic Fit direct，Phonetic Fit not evaluated。宇+宙为独立 Structural-Semantic Mapping。 | Featured 斡 wò applies only to the historical TURN component. Semantic Fit is direct and Phonetic Fit is not evaluated. 宇 + 宙 is a separate Structural-Semantic Mapping.
Featured 是编辑选择，不是证据等级。Historical Relation: Not claimed。 | Featured records an editorial selection. Historical Relation: Not claimed.
斡 wò 只比较 vertere / versus 的 TURN 历史成分；不是 universe 整词译法。语义支持不等于声音已核。 | 斡 wò is compared only with the historical TURN component of vertere / versus. The semantic support is independent of phonetic verification and the full-word translation.
Structural-Semantic Mapping：whole/unity 与指定古籍语境的空间—时间结构比较；不是逐字同构，不是唯一造词过程或所有古代用法。 | Structural-Semantic Mapping: compare whole/unity with space–time in the cited classical context, without asserting word-for-word equivalence, a unique formation or applicability to all historical uses.
原有评级、评分、反例及逐项来源见本页各折叠研究章节；本批按已批准 Freeze 校准；旧主张不代表当前证据等级。 | Original ratings, scores, counterexamples and itemized sources are in this page’s archived research sections. This batch was calibrated to the approved freeze. Earlier claims retain their historical status.
历史核心是 TURN／TURNED；它不能自动推出“宇宙在旋转”的物理结论。 | has TURN / TURNED as its historical core. That does not establish that the universe physically rotates.
。这里的 | . In this context,
— 《说文》与字书义项。 | — Shuowen and dictionary senses.
— 《广雅》“斡，轉也”。 | — Guangya, “斡，轉也”.
— “回川／旋流”。 | — “回川／旋流” (swirling current).
— 巢穴、凹陷、弄弯；rotation 不作历史义。 | — Nest, depression and bending. Rotation is not assigned as a historical sense.
— 蜗牛与蜗壳形态材料。 | — Snail and material about shell form.
— 环绕、普遍、完备等义。 | — Senses include encircling, pervasiveness and completeness.
— 闭合、聚集。 | — Closing and gathering.
— 完整、全部、保全。 | — Completeness, totality and preservation.
`),
    "zh-Hans": pairs(`
Historical-unit Phonetic-Semantic Candidate | 历史成分音义候选
Candidate; semantic and phonetic evidence independently graded | 候选；语义证据和语音证据独立评级
Standard Translation: | 通用译义：
Featured Mapping: | 精选映射：
Featured source unit: | 精选来源单位：
(TURN component of universus) | （universus 的“转动”成分）
Stage candidate: | 阶段候选：
Historical Relation: Not claimed | 历史关系：未主张
Semantic Fit: direct (High) | 语义吻合度：直接（高）
Semantic Fit: partial (Medium) | 语义吻合度：部分（中）
Phonetic Fit: not_evaluated (Unknown) | 语音吻合度：未评估（未知）
Semantic: partial | 语义：部分
Featured 斡 wò 只绑定 TURN 历史成分；Semantic Fit direct，Phonetic Fit not evaluated。宇+宙为独立 Structural-Semantic Mapping。 | 精选候选斡（wò）仅对应“转动”历史成分。语义直接吻合，语音未评估。宇＋宙属于独立的结构语义映射。
Structural-Semantic Mapping：whole/unity 与指定古籍语境的空间—时间结构比较；不是逐字同构，不是唯一造词过程或所有古代用法。 | 结构语义映射：比较“整体／统一”与指定古籍语境中的“空间—时间”结构。此处不主张逐字同构、唯一构词过程或概括所有古代用法。
Featured 是编辑选择，不是证据等级。 | 精选表示编辑选择，证据等级独立记录。
historically contributes a whole/totality concept; this sentence makes no claim that cosmic matter literally “turned into one.” | 在词史中贡献整体义。此句未主张宇宙物质曾按字面“转成一个”。
— English transmission and word history. | — 英语传播与词史。
— Latin structure and French transmission. | — 拉丁语结构及法语传播。
— whole/entire, one, and turn. | — 整体／全部、一、转。
“row/line,” derived from turning. | “行／列”，由转动义发展而来。
Phonetic: not_evaluated | 语音：未评估
Chinese Mapping: Candidates recorded | 中文映射：已记录候选
Chinese layer: | 汉语层：
Source unit: | 来源单位：
Source refs: | 参考来源：
candidate / shortlisted | 候选／入围
Classical Latin; first attestation not frozen | 古典拉丁语；最早书证尚未冻结
Modern English reference | 现代英语参照
Modern English | 现代英语
Modern Mandarin reference; historical attestations remain in Research | 现代普通话参照；历史书证仍见研究层
Modern Mandarin | 现代普通话
Historical character sense | 历史字义
Historical Chinese sense; cited Huainanzi context; exact edition Pending | 历史汉语义；引《淮南子》语境；确切版本待核
WHOLE / entirety; universum nominalization | 整体／全部；universum 名词化
the universe / totality | 宇宙／整体
whole/unity structure | 整体／统一结构
semantic_only | 仅语义
morpheme | 语素
onset: | 声母：
vowel: | 元音：
coda_other_consonants: | 韵尾及其他辅音：
syllables: | 音节：
prosody: | 韵律：
Historical source pronunciation Pending. Spelling/group membership is not an evaluated sound match. | 源词历史发音待核。拼写与分组归属不能代替音近评估。
Not separately evaluated in existing research; no new rating. | 既有研究未单独评估；无新增评级。
chinese_sense: mediated — Existing entry’s scoped dictionary/platform evidence; original print edition audit unchanged. Migration is not new verification. | 汉语义项：间接证据 — 沿用既有词条限定范围内的词典／平台证据；原纸本审核状态不变。迁移没有新增核验。
comparison_inference: lead — Editorial comparison; previous qualitative levels and unvalidated component scores remain in original Research fields. | 比较推论：线索 — 编辑比较；原定性等级及未经验证的分项分数留在原研究层。
chinese_sense: pending — Mainland print dictionary specific edition/entry Pending; no page or quotation asserted. | 汉语义项：待核 — 大陆纸本词典版次及条目待核，未断言页码或引文。
Modern standard translation, separate from both TURN candidate and structural comparison. | 现代通用译义，与“转动”候选及结构比较分开。
Migration baseline: | 迁移基线：
Entry v2.0 · Dataset 1.2.5 | 词条 v2.0 · 数据集 1.2.5
`),
  },
};

const labels = {
  "Universe semantic paths": "UNIVERSE 语义路径",
  "Universe root-level semantic chain": "UNIVERSE 词根级语义链",
  "Experimental Chinese structural chain": "实验性汉语结构链",
};

const parallelLabels = new Map(pairs(`
Research / Evidence · 研究与证据 | Research and evidence | 研究与证据
Research navigation · 研究导航 | Research navigation | 研究导航
Four independent layers · 四层分离 | Four independent layers | 四层分离
Literary Introduction · 文学引言 | Literary introduction | 文学引言
Original proposition · 原创命题：Jinkai Liu / Collanguage / Unilanguage. | Original proposition: Jinkai Liu / Collanguage / Unilanguage. | 原创命题：Jinkai Liu／Collanguage／Unilanguage。
Research archive · Basic Meaning · 基本意义 | Research archive · Basic meaning | 研究存档 · 基本意义
Lexical baseline · 词义底座 | Lexical baseline | 词义底座
Structural comparison · 结构比较 | Structural comparison | 结构比较
Research archive · Root-Level Semantic Chain · 词根级语义链 | Research archive · Root-level semantic chain | 研究存档 · 词根级语义链
Research archive · Historical Etymology · 历史词源 | Research archive · Historical etymology | 研究存档 · 历史词源
Research archive · Semantic Cluster: TURN / ROTATION · 语义簇 | Research archive · TURN / ROTATION semantic cluster | 研究存档 · 转动／旋转语义簇
Mapping decision · 映射决定 | Mapping decision | 映射决定
No unique primary character · 不强选唯一汉字 | No unique primary character | 不强选唯一汉字
Research archive · Mapping Justification & Evidence · 映射论证与证据 | Research archive · Mapping justification and evidence | 研究存档 · 映射论证与证据
Historical sound policy · 历史音政策： | Historical sound policy: | 历史音政策：
Research archive · Cognitive Trace & Testable Hypotheses · 认知痕迹与待检验假说 | Research archive · Cognitive trace and testable hypotheses | 研究存档 · 认知痕迹与待检验假说
Cognitive Trace Hypothesis · 语言认知痕迹假说 | Cognitive trace hypothesis | 语言认知痕迹假说
Author Hypothesis · 作者原始假说 | Author’s original hypothesis | 作者原始假说
Cosmic Motion Encoding Hypothesis · 宇宙运动编码假说 | Cosmic motion encoding hypothesis | 宇宙运动编码假说
Mapping Framework · 映射框架 → | Mapping framework → | 映射框架 →
Open dataset record · 打开数据词条 → | Open dataset record → | 打开数据词条 →
Research archive · Translation Guidance · 翻译指导 | Research archive · Translation guidance | 研究存档 · 翻译指导
Examples · 例句 | Examples | 例句
Research archive · References & Community Review · 参考与社区评审 | Research archive · References and community review | 研究存档 · 参考与社区评审
Editorial principle · 编辑原则： | Editorial principle: | 编辑原则：
Previous · 上一页 | Previous | 上一页
Sky · 天空 | Sky | 天空
Index · 索引 | Index | 索引
Next · 下一页 | Next | 下一页
Research archive · Entry Metadata · 词条元数据 | Research archive · Entry metadata | 研究存档 · 词条元数据
Author · 作者 | Author | 作者
Language Book · Existing record upgraded · 现有词条升级 | Language Book · Existing record upgraded | 语言书 · 现有词条升级
Root-Level Semantic Mapper v1.0 · 词根级语义映射样板 | Root-level Semantic Mapper v1.0 | 词根级语义映射样板 v1.0
Featured Structural Mapping · 特色结构映射 | Featured structural mapping | 特色结构映射
Standard Translation · 通用翻译 | Standard translation | 通用译义
Reader note · 读者说明： | Reader note: | 读者说明：
Language may preserve cognitive traces, but etymology alone cannot establish the physical structure of the universe. · 语言可以保存认知痕迹，但不能仅由词源反推出宇宙物理结构。 | Language may preserve cognitive traces, but etymology alone cannot establish the physical structure of the universe. | 语言可以保存认知痕迹，但不能仅由词源反推出宇宙物理结构。
`).map(([source, en, zh]) => [source, [en, zh]]));
