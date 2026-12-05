import { phrasePairs as pairs, lexicalCopy, lexicalParallel } from "./reader-lexical-copy-tools.mjs";

const nounAssessment = "现代腹部义与肚 dù 有明确交集；声音仅词中 /d/ 与普通话 [t] 局部近似。Low；不是 dom 词根比较。";
const adjectiveAssessment = "肚 dù 仅对应 abdomin- 身体部位基础；整词 abdominal 标准译为腹部的。现代整词声音单独观察，Low；不推作拉丁古音。";
const commonZh = pairs(`
English medial /d/ vs Mandarin unaspirated voiceless [t]; neither whole-word homophony nor shared consonant skeleton. | 英语词中 /d/ 对普通话清不送气 [t]；既非整词同音，也无相同辅音骨架。
Featured phonetic-semantic candidate · 特色音义候选 · Candidate · Low confidence | 精选音义候选 · 候选 · 低置信度
Latin; narrower dates not recorded in existing research | 拉丁语；既有研究未记录更精细的日期
Modern reference; English first use | 现代参照；英语最早用例
body abdomen / belly | 身体的腹部／肚子
belly / paunch | 肚子／大肚子
relating to the abdomen (adjective) | 与腹部有关（形容词）
whole_form | 整词形式
morpheme | 语素
`);

export const abdomenCopy = lexicalCopy("ABDOMEN", {
  parallel: lexicalParallel,
  en: pairs(`
“肚子”用于日常表达；“腹部”用于正式或解剖语境。 | 肚子 is used in everyday speech, and 腹部 in formal or anatomical contexts.
英语与法语 abdomen 承接拉丁语 | English and French abdomen continue Latin
英语与法语 | English and French
承接拉丁语 | continues Latin
是派生形式。 | are derived forms.
（正式／解剖） | (formal/anatomical)
（日常） | (everyday)
孩子的肚子上罩着一方小肚兜。 | A little dudou covered the child’s belly.
拉丁词的更深来源仍不确定，因此不把它历史地切分为 | The deeper source of the Latin word is uncertain, so this is not historically segmented as
后半段是被创造的文学—认知链：它服务于文学与语义探索，不取代通用翻译，也不改写已知词史。 | The latter part is an authored literary and cognitive chain. It serves literary and semantic exploration while leaving the ordinary translation and documented word history intact.
第二音节的 /d/ 与“肚”dù 只有局部近似；其余音段与声调不对应。 | The /d/ in the second syllable and the onset of 肚 dù show only a partial resemblance. The remaining segments and tone do not align.
没有证据证明英语、法语形式与“肚”同源。 | No evidence establishes that the English and French forms are cognate with 肚.
的圆顶可形成形状联想，但不是词源关系。 | can evoke a domed shape as an association. This carries no etymological claim.
“手下”“翻手为云，覆手为雨”可与支配概念并置观察。 | Expressions such as 手下 “subordinates” and 翻手为云，覆手为雨 “one turn of the hand makes clouds, another makes rain” can be considered alongside the concept of control.
，不能把三个不同词族合并成一个词根。 | . The three distinct families cannot be merged into a single root.
作者原始思路：肚子也许可以被想象成身体内部的一片“领地”；英语和法语的领地、主人与支配词汇，又可与汉语的手—权力意象并置观察。 | The author’s original idea imagines the belly as a territory within the body. English and French terms for territory, master and control can be considered alongside Chinese imagery linking the hand with power.
先显示单字候选，再显示现代通用解释；阅读顺序不改变证据等级。 | The single-character candidate appears before the modern general gloss. Display order leaves the evidence grade unchanged.
— 现代人体部位义；古籍内容仅按平台转录层级使用。 | — Modern body-part sense. Classical texts are used only as transcribed by the platform.
的跨语言材料、反例与盲评设计。 | cross-language material, counterexamples and a blind evaluation design.
“肚”先作为简洁、直观的汉语候选展示；它与 | 肚 is shown first as a concise, intuitive Chinese candidate. Its comparison with
的声音比较是低置信的现代联想，不代表同源。通用解释仍是“腹部／肚子”。 | is a low-confidence modern sound association with no claim of cognacy. The general translation is still 腹部 or 肚子.
`),
  "zh-Hans": pairs(`
Meaning is strong; sound resemblance is partial; historical relation is not claimed. | 语义联系强，语音部分近似，未主张历史关系。
BODY / ABDOMEN / BELLY → 肚 → ROUND / CONVEX → BODY CONTAINER → DOMAIN | 身体／腹部／肚子 → 肚 → 圆／凸 → 身体容器 → 领地
Jinkai Liu: author-provided research note and literary manuscript, preserved in the dataset. | Jinkai Liu：作者提供的研究笔记与文学手稿，保存在数据集中。
`),
  parts: {
    en: [[nounAssessment, "The modern abdominal area clearly overlaps with 肚 dù. Sound similarity is Low, limited to medial /d/ and Mandarin [t]. No dom root comparison is involved."], ...pairs(`
腹部／腹；日常人体语境：肚子 | abdomen or belly; 肚子 in ordinary descriptions of the body
肚兜、孩童、月亮、太阳与“领地”均属文学意象，不构成词义、词源或语音证据。中文依据 Jinkai Liu 原稿整理；英文为编辑译文。 | The belly cloth, child, moon, sun and territory are literary images and do not constitute lexical, etymological or phonetic evidence. The Chinese is edited from Jinkai Liu’s manuscript, and the English is an editorial translation.
`)],
    "zh-Hans": [...commonZh, ...pairs(`
borrowing from LATIN-ABDOMEN: English borrowing from Middle French and Latin; deeper Latin origin uncertain. | 借自 LATIN-ABDOMEN：英语经中古法语和拉丁语借入；更早的拉丁语来源不确定。
abdomen (sound restricted to medial /d/) | abdomen（声音比较限词中 /d/）
`)],
  },
});

export const abdominalCopy = lexicalCopy("ABDOMINAL", {
  en: pairs(`
“肚子，是我们的领地吗？”——Jinkai Liu 的关联文学命题。 | “Is our belly our territory?” — a related literary proposition by Jinkai Liu.
完整原稿保留于 | The complete original is preserved in the literary section of
的文学层 | .
名词 abdomen → 腹部，见 | The noun abdomen translates as 腹部. See the
独立名词条目 | separate noun entry
。本条研究形容词“腹部的”；文学不作历史证据。 | . This entry studies the adjective “abdominal.” The literature is separate from historical evidence.
腹部的；与腹部有关的。修饰名词，如 abdominal muscles（腹肌）。abdomen 是“腹部”这个名词，两者各有词条。 | Abdominal means relating to the abdomen. It modifies nouns, as in abdominal muscles (腹肌). Abdomen is the noun for 腹部 and has a separate entry.
次要用法：复数名词 abdominals 可指腹肌；不改变本条主形容词义。 | Secondary use: the plural noun abdominals can denote abdominal muscles. The primary adjective sense remains distinct.
英语：拉丁语 abdōmen 的词干 abdōmin- + -al。法语：abdomen + -al，abdominale 为阴性形式。 | English: Latin abdōmin-, the stem of abdōmen, plus -al. French: abdomen plus -al, with feminine abdominale.
abdomen 的更深来源仍不确定，不将 dom 视为与 dome／domain 共享的已证词根。词族关联也不能证明与汉语“肚”同源。 | The deeper origin of abdomen remains uncertain. A dom root shared with dome or domain is unestablished. Membership in a word family also provides no evidence of cognacy with 肚.
部位名词 → 与该部位有关的形容词。标准译文使用“腹部的”；单字“肚”仅表示词族候选的身体部位核心。 | Body-part noun → adjective relating to that body part. The standard translation is 腹部的. 肚 represents only the body-part core of the family-level candidate.
拆分词条不增加独立映射证据，也不自动提升等级。 | Separating the entries adds no independent mapping evidence and does not raise the grade.
abdominal 为四音节，重音在 /dɒm/（英）或 /dɑː/（美）；肚 dù 为单音节 [tu˥˩]。英语 /d/ 与普通话 [t] 同为冠音塞音，但清浊不同；/ɒ/ 或 /ɑː/ 不等于 /u/；/b m n l/、额外音节与普通话声调均无完整对应。只属局部相似，不是同音。 | Abdominal has four syllables, with stress on /dɒm/ in British English or /dɑː/ in American English. 肚 dù is one syllable, [tu˥˩]. English /d/ and Mandarin [t] are both coronal stops but differ in voicing. /ɒ/ and /ɑː/ differ from /u/. /b m n l/, the extra syllables and Mandarin tone have no full correspondence. The similarity is partial, without homophony.
语义上共享腹部概念，但 adjective（腹部的）与 body-part noun（肚）存在词性差别。映射不能替代标准翻译。 | They share the concept of the abdomen. The adjective 腹部的 and body-part noun 肚 belong to different parts of speech. The mapping cannot substitute for the standard translation.
本条与 abdomen 按同词族去重；没有新增实验或历史汉语证明。 | This entry and abdomen count as one family. No new experiments or historical Chinese attestations are added.
abdomen → 腹部（名词）；abdominal → 腹部的（形容词）。 | abdomen → 腹部, noun; abdominal → 腹部的, adjective.
组合表达按汉语习惯翻译：abdominal muscles → 腹肌；abdominal pain → 腹痛。单字“肚”不直接代替形容词。 | Translate compounds idiomatically: abdominal muscles → 腹肌; abdominal pain → 腹痛. 肚 does not replace the adjective directly.
编辑例句，非历史书证： | Editorial example, separate from historical attestation:
腹壁显示在这张示意图上。 | The abdominal wall is shown in this diagram.
— 词干、后缀与次要名词用法。 | — Stem, suffix and secondary nominal usage.
— 沿用名词条目的大陆数字辞书证据；不冒充纸本辞书。 | — Mainland digital dictionary evidence inherited from the noun entry, with print verification pending.
《现代汉语词典》《新华字典》的具体条目仍待核验；不补写未取得的页码。欢迎提供词性适配和语音比较的反例。作者文学与完整既有来源见 | Specific entries in 《现代汉语词典》 and 《新华字典》 are pending, and unavailable page numbers are not supplied. Counterexamples concerning grammatical fit or pronunciation are welcome. For the author’s literature and full existing sources, see
abdominal 是形容词。“肚”是经 abdomen 词族延伸的候选，并非“腹部的”的标准译词；无历史同源主张。 | Abdominal is an adjective. 肚 is a candidate extended through the abdomen family. The standard adjective translation is 腹部的. Historical cognacy is not claimed.
`),
  "zh-Hans": pairs(`
Entry: Reviewed · Mapping: Candidate · Confidence: Low · Level: Unrated · Historical Relation: Not claimed · Experiment: Not tested | 词条：已审核 · 映射：候选 · 置信度：低 · 等级：未评分 · 历史关系：未主张 · 实验：未检验
`),
  parts: {
    en: [[adjectiveAssessment, "肚 dù maps only the body-part base abdomin-. The standard translation of the adjective abdominal is 腹部的. The modern whole-word phonetic observation is separate and Low, with no inference about ancient Latin sound."], ...pairs(`
关系形容词的现代标准译义；单字肚不能替代。 | Modern standard translation of the relational adjective. The single character 肚 cannot replace it.
`)],
    "zh-Hans": [...commonZh, ...pairs(`
derivation from LATIN-ABDOMEN: Latin abdōmin- + -al morphological basis; exclusive borrowing route not asserted. | 派生自 LATIN-ABDOMEN：构形基础为拉丁语 abdōmin- 加 -al，未主张唯一借入路径。
abdomin- in modern abdominal; body-part base | 现代 abdominal 中的 abdomin-；表示身体部位的基础语素
Semantic translation only; no sound comparison. | 仅为语义翻译，未进行声音比较。
`)],
  },
});
