import { phrasePairs, lexicalParallel, lexicalCopy } from "./reader-lexical-copy-tools.mjs";

const featured = "背仅比较历史空间／back成分；蒙仅为突发失措子义候选。";
const featuredEn = "背 is limited to the historical spatial/back component. 蒙 is a candidate only for the narrower sense of sudden disorientation.";

export const abackCopy = lexicalCopy("ABACK", {
  parallel: lexicalParallel,
  en: phrasePairs(`
文明在你背后 · Civilization Behind You | Civilization Behind You
这条英语内部语义链有历史材料支持；最后的 | Evidence from English supports this internal semantic sequence. The final construction,
是现代最常见用法。中文“背”与法语 | is the most common modern use. Chinese 背 and French
是比较和翻译层，不能混入英语词源链。 | belong to comparison and translation, separate from the English etymology.
作者提出：为了现代结构阅读，可以把 | The author suggests that when analyzing the modern structure,
看成不承载独立词义，把注意力集中到 | can be treated as carrying no independent lexical meaning, with attention on
标准词史并不把这里的 | Standard accounts do not treat
解释成否定前缀或原本“无意义”的字母；它是较早 | as a negative prefix or as a historically meaningless letter. It is a reduced form of the earlier
“在／向”的弱化形式。现代分析与历史来源必须分开。 | meaning at or toward. The modern analysis and the historical derivation are separate.
与“背”都可以指身体背部或后方。 | and 背 can both refer to the back of the body or the area behind something.
是 /bæk/；普通话“背”bèi 可记作 /peɪ˥˩/。开头辅音与韵母都不完全相同。 | is /bæk/. Mandarin 背 bèi can be transcribed /peɪ˥˩/. Their initial consonants and rhymes differ.
的名称 /eɪ/ 与“背”bèi 的韵母听感较近，但 | has the letter name /eɪ/, roughly similar to the rhyme of 背 bèi, whereas
中字母 a 实际读 /æ/。字母名称不能替代词内发音。 | contains the vowel /æ/. A letter name cannot replace the sound in the word.
没有规律音变、借词路径或文献链证明英语 | No regular sound correspondence, borrowing path or documentary chain establishes that English
文明、火种、大地、果实与阳光属于文学意象。“文明在背后”可以激活 BACK / BEHIND 的空间隐喻，但不构成词源或同源证据。中文依据 Jinkai Liu 原稿轻度整理；英文为文学译文。 | Civilization, a spark, earth, fruit and sunlight are literary images. “Civilization stands behind you” can evoke the spatial metaphor of BACK or BEHIND. It does not establish etymology or cognacy. The Chinese lightly edits Jinkai Liu’s original manuscript, and the English is the literary translation.
吃惊地；猝不及防地 | with surprise; caught off guard
背；背部；后面 | back of the body; rear
背部；背后 | back of the body; behind
背；背部 | back of the body
吃惊地；猝不及防地（主要用于 | with surprise or caught off guard, chiefly in
“背”bèi 先作为简洁的特色候选展示；它突出作者提出的 | 背 bèi is displayed as a concise Featured candidate in this archived version. It highlights the author’s comparisons of
比较。现代通用翻译仍是“吃惊地／猝不及防地”，不主张英汉同源。 | . The modern general translation is still “with surprise” or “caught off guard.” English–Chinese cognacy is not asserted.
`),
  "zh-Hans": phrasePairs(`
文明在你背后 · Civilization Behind You | 文明在你背后
Author’s Chinese Text | 作者中文原文
Modern use is chiefly in | 现代用法主要见于
An English word with a documented Old English history. | 这是有古英语文献记录的英语词。
Featured Chinese sound–meaning candidate; not an etymological claim. | 旧版所列汉语音义候选，未作为词源主张。
Standard French word for the back. | 法语表示背部的通用词。
a + back → at / on the back → backward → taken aback → SURPRISE | a＋back → 在背后／在后方 → 向后 → taken aback → 惊讶
Old English on bæc → Middle English abak → aback | 古英语 on bæc → 中古英语 abak → aback
Candidate · Low confidence · Historical relation not claimed | 候选 · 低置信度 · 未提出历史关系
Strong overlap | 高度重合
Partial resemblance | 部分近似
OE on bæc → ME aback → nautical taken aback → figurative taken aback. bæc is a component, not another whole-word stage. | 古英语 on bæc → 中古英语 aback → 航海用语 taken aback → 比喻义 taken aback。bæc 属于构词成分。
bæc is a BACK component, not a modern surprise meaning; historical sound not frozen. Modern back /bæk/ comparison remains in Discovery archive. | bæc 是“背／后”成分，不等于现代惊讶义；历史音未冻结。现代 back /bæk/ 的比较保留于发现层存档。
sense_continuation from A1: Directional use in a sailing context; not necessarily the boat reversing course. | 延续自 A1：航海语境中的方向用法，并不必然表示船只反向航行。
sense_continuation from A2: Sailing setback to psychological surprise; no strict antonym reversal. | 延续自 A2：由航行受阻到心理惊讶，未建立严格反义反转关系。
`),
  parts: {
    en: [[featured, featuredEn], ...phrasePairs(`
Pending是有效研究结果，不是页面错误。 | Pending is a valid research outcome.
不取 bēi 背负义；不把字母 a 的名称当 aback 发音；OC另见专项 | excludes bēi “carry on the back”; the name of a is not its sound in aback; see the separate Old Chinese assessment
排除méng覆盖、měng蒙古与欺骗/瞎猜；不推成永久无知或必定昏迷 | excludes méng “cover,” měng in Mongolian, tricking and guessing; does not imply enduring ignorance or unconsciousness
现代普通话；本轮2026参考，不声称初见年代 | modern Mandarin; 2026 reference, with no first-attestation claim
对 back 名词；partial 对 aback 方向副词；对 A3 mismatch | for noun back; partially fits directional aback; mismatches A3
/bæk/ 对 [pei˥˩]；b/[p]清浊不同，æ/ei不同，-k缺失；整词还多ə- | /bæk/ versus [pei˥˩]: b and [p] differ in voicing, æ differs from ei, and -k is absent; the whole word also has ə-
后方／后面，背的方位构式 | the rear or behind; a locative construction with 背
位置；运动需向背后等构式 | position; motion requires constructions such as 向背后
两音节对aback两音节不构成逐音节对应；hòu无相应音段 | two syllables do not yield syllable-by-syllable alignment with aback; hòu has no corresponding segment
不等于突然吃惊；不是新的独立音义成功 | distinct from sudden surprise and not an additional independent sound–meaning success
古义版本Pending | editions for the historical sense pending
对向后运动；对帆状态仅partial | fits backward motion; only partial for the state of the sails
组外；t不能因d-t-n-l而与b自动对应 | outside the group; d-t-n-l is not grounds for aligning t with b
不是所有aback情境都真的移动；现代taken aback不必后退 | aback does not always imply movement; modern taken aback does not require stepping back
退却义历史层首证Pending | first historical attestation of the retreat sense pending
组外；q不临时塞入g-k-h；末尾-k不能改作声母命中 | outside the group; q is not added to g-k-h ad hoc, nor does final -k count as an onset match
区分退却动词与现代转折副词却；不证明英语惊讶义来自汉语 | distinguish the retreat verb from the modern adversative adverb 却; this does not derive the English surprise sense from Chinese
古文返回义的具体版本Pending | edition for the historical return sense pending
反：翻转、相反；返：回归原处；古反可表返 | 反: turn over or opposite; 返: return to the original place; historical 反 can denote return
反向有用；回归原点不是aback必含义 | reversal is useful for comparison; aback does not necessarily imply returning to the starting point
f/b 发音方式不同，an/æk韵尾不同，无ə-；古音not_evaluated | f and b differ in manner, an and æk differ in rhyme, and ə- is absent; historical pronunciation not evaluated
反、返不是所有义项可互换；返航不是taken aback的航海义 | 反 and 返 are not interchangeable in all senses; returning by boat is distinct from the nautical sense of taken aback
先秦传世书证经在线转引；读音为现代 | transmitted pre-Qin attestation via secondary online sources; pronunciation is modern
现代[pei]；不把OC north行借给败逃义加分 | modern [pei]; evidence for Old Chinese north does not raise the score for turning in flight
北方义mismatch；bèi违背义另条不混；不能把转身、北方、败逃混为一义 | north mismatches; disobey with bèi is separate; turning, north and fleeing a defeat are distinct senses
惊讶可伴恐惧但不蕴含恐惧 | surprise can accompany fear without entailing it
pʰ/b有送气清浊差，a/æ近似有限，缺-k和ə- | pʰ and b differ in aspiration and voicing; a and æ show limited similarity; -k and ə- are absent
被意外善意惊到可taken aback但不怕；不作为通用惊讶映射 | unexpected kindness can leave someone taken aback without fearing it; not a general translation for surprise
现代口语；2019大陆语言专栏明确讨论 | modern colloquial speech, explicitly discussed in a Mainland language column in 2019
突然糊涂、惶惑、一时反应不过来 | suddenly confused or bewildered and temporarily unable to react
适合被突发消息弄蒙；强于单纯怕但非所有surprise | fits being stunned by unexpected news; stronger than mere fear while still narrower than surprise
m与b不同方式，eng/æk不同韵尾；了为构式不参与配音 | m and b differ in manner, eng and æk differ in rhyme, and 了 is part of a construction outside the sound comparison
状态无知不等于突发惊讶 | a state of ignorance differs from sudden surprise
与蒙声韵相近但声调/字义不能互借 | similar in onset and rhyme to 蒙, but tone and sense do not transfer
本轮采用杜永道对蒙了/懵懂的区分；不以网络混写升级；非断言所有当代用法非法 | this review uses Du Yongdao’s distinction between 蒙了 and 懵懂; conflated online spellings do not raise the rating or invalidate all other current uses
汉书等书证经在线转引 | Hanshu and other attestations via secondary online sources
零声母/ɤ/与/bæk/不同；不能把è配ə而丢掉back | zero onset and /ɤ/ differ from /bæk/; aligning è with ə cannot omit back
语体较书面；古字形含咢不证明与back同源 | comparatively literary register; historical written 咢 does not establish cognacy with back
同为唇塞起首的局部近似；ai≠æ，无-k；不优于背的声音 | partial resemblance through a labial-stop onset; ai≠æ and -k is absent; no stronger phonetic fit than 背
不能用吓得脸白这种后果补成惊讶义；颜色不是back | going pale from fright is a possible outcome, not evidence of a surprise sense; the color is unrelated to back
与背/白类似局部声近；现代无-k；本轮不挑古音凑似 | partial sound proximity comparable to 背 or 白; no modern -k; historical sounds are not cherry-picked here
数字义无关；声母命中不能使其入选 | the numeral sense is unrelated; an onset match cannot justify selection
`)],
    "zh-Hans": phrasePairs(`
OE c.450–1100 → ME c.1100–1500; dictionary first-attestation boundaries differ | 古英语约 450–1100 年 → 中古英语约 1100–1500 年；词典划定的最早书证范围有异
Old / Middle English | 古英语／中古英语
Figurative construction recorded 1792; modern reference | 比喻用法在 1792 年有记录；采用现代参照
behind / backward | 在后方／向后
surprised / startled; momentarily disconcerted | 吃惊／受惊；一时失措
wind on the forward face of the sails; progress arrested | 风吹到帆的前面；航行受阻
Nautical construction recorded 1754 in the consulted dictionary, not absolute earliest | 所查词典记载航海用法见于 1754 年；不定为绝对首见
Historical-stage pronunciation not frozen: not_evaluated. Modern-reference analysis retained separately in Discovery archive: | 历史阶段读音尚未冻结，故未评估；现代参照分析单独保存在发现层存档中：
English nautical usage | 英语航海用法
`),
  },
});
