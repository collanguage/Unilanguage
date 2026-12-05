import { phrasePairs as pairs, lexicalCopy, lexicalParallel } from "./reader-lexical-copy-tools.mjs";

export const aberrantCopy = lexicalCopy("ABERRANT", {
  parallel(html, zh) {
    return lexicalParallel(html, zh).replace(/(<(?:p|blockquote)\b[^>]*>)(错讹的时候，[^<>]+)<\/(p|blockquote)>\s*<(?:p|blockquote)\b[^>]*>(In a moment of error,[^<>]+)<\/(?:p|blockquote)>/,
      (_, open, chinese, tag, en) => open.replace(/ lang="[^"]+"/, "") + (zh ? chinese : en) + "</" + tag + ">");
  },
  parts: {
    en: pairs(`
/əˈberənt/，亦 /ˈæbərənt/， | /əˈberənt/, also /ˈæbərənt/,
汉典现行条目；用于讹的错误、谬误及讹误相关现代义；不支持跨语言同源；accessed 2026-09-08. 汉典为大陆数字辞书平台，不冒充纸本辞书或所转录古籍的校勘本；古籍书证若未直接核对具体整理本，只按平台转录层级使用。 | Current Zdic entry, for the modern error and textual corruption senses of 讹, with no evidence of cross-language cognacy. Accessed 2026-09-08. Zdic is a Mainland digital dictionary platform. Historical attestations without directly reviewed editions are used only as mediated transcriptions.
大陆数字辞书平台；限基本／详细解释、拼音；不使用嵌入其他辞书栏目或古籍引文 | Mainland digital dictionary platform; basic and detailed definitions and Pinyin only; embedded dictionary sections and classical quotations excluded
沿用词族 ERR / ERROR 的错误义 → 讹（C / Low），声音只检验现代英语 err。它是词族比较分支，不是 aberrant 必经祖先；讹不是整个形容词的标准翻译。 | Retain the error sense of the ERR / ERROR family → 讹, C with Low confidence. The phonetic comparison uses modern English err only. This family comparison branch is not a required ancestor of aberrant, and 讹 does not translate the whole adjective.
（错误义；非整词翻译） | (error sense, without whole-word equivalence)
现有游／迷仅作语义对照；没有选定音义候选。保留 Pending，不强行配字。 | Existing 游 and 迷 remain semantic controls. No sound–meaning candidate was selected. Retain Pending without forcing character selection.
偏取偏离常规义，作为现代语义候选；不代替所有反常语境。 | 偏 is a modern semantic candidate in the sense of deviation from a norm. It does not cover every use of aberrant.
中文保留原句；英文为轻度校准文学译文。天鹅／家鹅、讹音、爱与美艺属于文学意象，不作为词源或音系证据。 | The Chinese sentence is the original, and the English is a lightly edited literary translation. Swan or goose, mistaken calls, love and art are literary images with no etymological or phonological evidence role.
主要为形容词：偏离通常类型、常态或被接受的行为标准。标准翻译保留“反常的／偏离常规的”；生物学语境可用“异常的”。 | is chiefly an adjective: departing from a usual type, normal state or accepted standard of behavior. Standard translations retain 反常的 or 偏离常规的, with 异常的 possible in biological contexts.
旧稿 aberrant n. 错误应校准。Merriam-Webster 也收名词 aberrant，指异常者／异常之物；这不等于普通名词 error。 | The earlier note’s aberrant n. “error” requires correction. Merriam-Webster also lists noun aberrant for an abnormal person or thing, separate from the ordinary noun error.
词形、实际读音与角色；汉语 Mapping 不主张同源 | Forms, actual pronunciations and roles. The Chinese mapping does not claim cognacy.
English IPA 按 Oxford；/er/ 中 e 为词典音标，不能当拼音 e。French erreur 为次级比较，采用宽式 /ɛ.ʁœʁ/；TLFi 历史转写 [εʀœ:ʀ] 的符号／时长约定不等于普遍现代实现。 | English IPA follows Oxford. The e of /er/ is a dictionary symbol and not Pinyin e. French erreur is a secondary comparison with broad /ɛ.ʁœʁ/. TLFi’s historical transcription [εʀœ:ʀ] uses symbol and duration conventions that do not describe every modern realization.
英语借自拉丁现在分词形式；ab- 表离开／从，errāre 有游走、漂移及犯错等义。b 属于 ab-，不是为了英语 a/err 相接而插入的辅音。 | English borrowed the Latin present participle. ab- indicates away or from, and errāre includes wandering, straying and making errors. b belongs to ab-, without an inserted consonant between English a and err.
的形容词化现在分词 | , the adjectival present participle
TLFi 在现有资料中记法语形容词 1842 年，aberrer 1532 年；不支持“French aberrant 从 English 来”的旧猜测。 | The consulted TLFi material records the French adjective in 1842 and aberrer in 1532. It does not support the earlier proposal that French aberrant came from English.
English err 经中古英语 erren、盎格鲁法语及拉丁语；French erreur 承拉丁 error / erroris。它们是同一词族的分支，不能画成一条 English → French → Latin 的真实借入顺序，也不构成多个独立汉语映射证据。 | English err comes via Middle English erren, Anglo-French and Latin. French erreur continues Latin error / erroris. These are branches of one family, without an English → French → Latin borrowing chain or multiple independent Chinese mapping observations.
是语义组织：拉丁语中游走与比喻错误义已并存，不宣称有精确年代的逐义替代，也不推导汉语同源。 | is semantic organization. Latin wandering and figurative error already coexist, without claims of precisely dated replacement by sense or Chinese cognacy.
有实质形式／意义／语义操作变化才分阶段；每阶段独立证据、状态与置信度，不要求每经过一种语言就配一个汉字。 | Separate stages only for substantial changes of form, meaning or semantic operation. Each has independent evidence, status and confidence. Passing through a language does not require matching a Chinese character.
取偏斜／偏离的语义概括 | captures the selected sense of leaning or deviation
“偏”选取偏离中间／路径的语义，不能单字替换所有 aberrant 译句。“游”可指流动、游走；“迷”可指迷路、辨别不清，但分别不覆盖所有 wander/stray 语境。 | 偏 selects deviation from a center or path and cannot replace every translation of aberrant. 游 can describe moving or wandering, and 迷 can describe losing one’s way or failing to distinguish. Neither covers every wander or stray context.
errāre 近似古典参考 [ɛrˈraː.rɛ]：三音节、长 ā、双写 rr 的长颤音；游 yóu 与迷 mí 的现代音没有相应长 r，迷另有 /m/ 起首，均不满足音义并重。此音标是依据 Roman pronunciation 作的编辑推断，不是古代录音或古汉语重构。 | Approximate Classical reference errāre [ɛrˈraː.rɛ] has three syllables, long ā and a long trill for rr. The modern readings yóu and mí lack a matching long r, and mí starts with /m/. Neither satisfies both sound and meaning criteria. The IPA is an editorial inference from Roman pronunciation, without ancient recordings or Old Chinese reconstruction.
“讹”的古代变化／移动义仅见平台中介材料，此次没有直接核对整理本，不能拿它填补 errāre 阶段。 | The historical change or movement senses of 讹 are mediated by a platform. A critical edition was not directly inspected, so these senses cannot fill the errāre stage.
均可分析为零声母／元音起首；无声母很常见，不是辅音规律对应的正证。 | can both be analyzed as vowel-initial, without an onset. This common property is not positive evidence of regular consonant correspondence.
英式 /ɜː/ 为长央元音；美式 /er/ 为前元音加 /r/，另有卷舌 /ɝ/。普通话 /ɤ/ 为后不圆唇元音；字母 e 相似不等于元音相同。 | British /ɜː/ is a long central vowel. American /er/ consists of a front vowel and /r/, with rhotic /ɝ/ also occurring. Mandarin /ɤ/ is a back unrounded vowel. Similar spelling with e does not imply identical vowels.
非 rhotic 英式 err 在停顿前无词尾 /r/，元音前可连读 /r/；rhotic 口音保留 /r/ 或卷舌色彩；普通话 é 均无。 | Non-rhotic British err lacks final /r/ before a pause, with linking /r/ possible before a vowel. Rhotic accents retain /r/ or r-coloring. Mandarin é has neither.
err、é 均单音节；error /ˈerə(r), ˈerər/ 为两音节；erreur /ɛ.ʁœʁ/ 为两音节，含小舌音及圆唇 /œ/。两者均非 é 的同音词；完整 aberrant 为三音节。 | err and é are monosyllables. error /ˈerə(r), ˈerər/ has two syllables, as does erreur /ɛ.ʁœʁ/, which contains uvular consonants and rounded /œ/. Neither is homophonous with é, and aberrant has three syllables.
普通话 é 带阳平 /ɤ˧˥/；英语重音、法语短语韵律不对应普通话词汇声调。 | Mandarin é has rising second tone /ɤ˧˥/. English stress and French phrase prosody do not correspond to Mandarin lexical tone.
读音来源；英美标签代表参考口音，不代表两国所有说话者。 | Pronunciation sources. British and American labels indicate reference accents, not all speakers in either country.
ERR ↔ 讹 的限定评分，不是完整 ABERRANT | scoped score for ERR ↔ 讹, separate from whole-word ABERRANT
零声母和单音节有部分相似；元音、rhoticity、声调不同 | partial similarity in zero onset and monosyllabic form; vowel, rhoticity and tone differ
错误／讹误语义有交集；err 动作与讹的名词／语素用法不完全等价 | the senses of error overlap; the verb err and noun or morpheme uses of 讹 do not fully coincide
偏离路径与偏离正确性可解释；非独立历史证据 | deviation from a path and departure from correctness are interpretable, without independent historical-evidence status
文字讹误语境较合适；不能替换所有 error，更不能替换 aberrant；无盲测 | a better fit in contexts of textual corruption; cannot replace all uses of error, much less aberrant; no blind testing
总分 53/100；音系 10/30，语义 22/30。音系分项：零声母 1/10、元音 4/8、rhotic／韵尾 2/5、单音节 3/4、声调 0/3。未验证的编辑量表，不是声学测量、准确率或同源概率；C 按框架为 Experimental（可检验、待更多数据与对照），不是已完成实验；此处为 Phonetic-Semantic Candidate，整体 Low／Weak。error、erreur 不继承 err 的声音分数。 | Total 53/100, phonology 10/30 and semantics 22/30. Phonology components: zero onset 1/10, vowel 4/8, rhoticity or coda 2/5, monosyllabicity 3/4 and tone 0/3. The editorial rubric is unvalidated and gives neither acoustic measurements, accuracy nor cognacy probabilities. Level C means experimental in the framework, testable and awaiting data and controls, without a completed experiment. This is a Low/Weak phonetic-semantic candidate. error and erreur do not inherit the err sound score.
汉典“讹”基本解释及详细解释支持差错与谣言等分立义项；讹误特指文字、记载差错，讹传涉及错误的传递，讹音取不正确的音。谣言不等于所有错误，讹诈也不是普通 err。这里只选 ERROR／CORRUPTION 用法，不泛化全部义项。 | Zdic’s basic and detailed entries for 讹 distinguish error from rumor and other senses. 讹误 refers especially to errors in text or records, 讹传 to passing on an error, and 讹音 to an incorrect pronunciation. Rumor is narrower than error, and 讹诈 does not ordinarily mean err. This comparison selects ERROR/CORRUPTION only.
汉典按大陆数字辞书平台记录，仅使用基本／详细解释及拼音音标栏目；不冒充纸本权威辞书，不使用嵌入其他辞书栏目作为当前证据。《现代汉语词典》《新华字典》《汉语大字典》《汉语大词典》《辞源》的具体版本、条目仍 pending；未编造页码、最早书证或古音。 | Zdic is recorded as a Mainland digital dictionary platform. Only basic and detailed definitions and Pinyin and IPA fields are used. It is not a print dictionary, and embedded sections from other dictionaries do not serve as current evidence. Specific editions and entries in 《现代汉语词典》, 《新华字典》, 《汉语大字典》, 《汉语大词典》 and 《辞源》 are pending. No page numbers, first attestations or ancient sound values are supplied without evidence.
“不寻常”不必是错误；aberrant 类型也可能只是罕见，“讹”不适合作通用翻译。 | Unusual need not mean erroneous. An aberrant type may simply be rare, so 讹 is unsuitable as a general translation.
err 为动作，讹的选定义常见于名词／复合词；不逐句互换。 | err is an action, while the selected sense of 讹 is common in nouns and compounds, preventing direct interchange across sentences.
零声母十分普遍；英语元音、rhoticity、普通话声调不一致。 | Zero onset is common. English vowels and rhoticity and Mandarin tone do not align.
错误可直接译“错误”；与声音无关的语义对照须保留。 | The sense error can translate directly as 错误. Keep semantic controls unrelated in sound.
拉丁、法语、英语同族只能计一次；无盲法实验或规律音变链。 | A shared Latin, French and English family counts once. No blinded experiment or regular sound-change chain has been established.
先盲评语义，再比较录音；分开英式非 rhotic 与 rhotic 口音，加入无关零声母单音节和“错误”语义对照，控制同词族重复计数。语言实验尚未进行；软件回归不算语言实验。 | Rate meanings blindly before comparing recordings. Separate non-rhotic British and rhotic accents, include unrelated onsetless monosyllables and 错误 semantic controls, and prevent repeated family counting. The linguistic experiment is unrun. Software regression is separate.
以下为编辑例句，不作为历史书证。 | The following examples are editorial, without a historical-attestation role.
“讹误”可与文本错误对应；“异常生长”不能机械译为“讹”。 | 讹误 can correspond to errors in text. “Abnormal growth” cannot be translated mechanically using 讹.
欢迎提供明确版本的大陆辞书条目、音系反例及阶段候选。作者原始发现和错误假说保留如下，已校准的正式结论见上文。 | Contributions may supply Mainland dictionary entries with exact editions, phonological counterexamples and stage candidates. The author’s original discovery and rejected hypothesis are kept below. See the calibrated assessment above for current conclusions.
英语：aberrant n. 错误；a.b.err.ant；这里也许是 err 前面与元音 a 相连需要加一个辅音。err n. 错误。法语：aberrant a. 荒谬；a.b.err.ant；这个词从英语而来；aberrant (masculine)，aberrante (feminine)；erreur n. 错误。汉语：讹【e】n. 谣言，错误。备注：这里 aberrant，是 err 前面与元音 a 相连需要加一个辅音。诗文：错讹的时候，是一种如天鹅般美丽还是家鹅的讹音？不，那爱充满美艺。When it is aberrant, is it a kind of beautiful like a swan or a mispronunciation of a goose? No, that love is full of beauty and art. | Original author hypothesis, translated: English aberrant n., error, divided a.b.err.ant; perhaps a consonant was needed where err joins the vowel a. err n., error. French aberrant adj., absurd, parsed a.b.err.ant and proposed to come from English; aberrant masculine, aberrante feminine; erreur n., error. Chinese 讹 [e] n., rumor, error. Note: in aberrant a consonant is proposed between err and the vowel a. Literary line: In a moment of error, is it beauty like a swan’s, or a goose’s mistaken call? No, that love is full of beauty and art. The original note’s English rendering remains in the archive.
原记录来源，非本次新增核验 | source of the original record; no new verification in this review
本次核验 | checked in this review
历时阶段映射原则：仅在形式、意义或语义操作有实质变化时分阶段映射，不是每经过一种语言就配一个汉字；每阶段独立 evidence/status/confidence。汉语跨语言 Historical Relation 仍为 Not claimed。 | Diachronic mapping distinguishes stages only when form, meaning or semantic operation changes materially. A Chinese character is not required for every language. Evidence, status and confidence are independent per stage. Cross-language Historical Relation with Chinese remains Not claimed.
流动／游走 suits wandering | movement or roaming fits wandering
迷路／辨别不清 suits losing the way | losing one’s way or failing to distinguish fits being lost
偏取偏离常规义；不是所有反常语境的逐字译词。 | 偏 selects deviation from a norm but is not a literal translation for every abnormal context.
讹主要对应 err/error 词族的错误义阶段，不是 aberrant 的完整标准翻译。 | 讹 chiefly corresponds to the error sense of the err/error family. The standard translation of whole-word aberrant is separate.
声音比较采用现代 err，不能视为拉丁古音。 | Sound comparison uses modern err and does not represent ancient Latin pronunciation.
游走／迷途义的音义映射待定。 | Sound–meaning mapping for wandering or losing one’s way remains pending.
`),
    "zh-Hans": pairs(`
English aberrant ← Latin aberrant- / aberrāns (present participle of aberrāre = ab- + errāre). French aberrant ← adjectivized participle of aberrer ← Latin aberrāre. English err ← Middle English erren ← Anglo-French and Latin errāre; error / erreur share the Latin error family. These are branches, not English → French → Latin in a single borrowing chain. | 英语 aberrant ← 拉丁语 aberrant-／aberrāns（aberrāre 的现在分词，ab-＋errāre）。法语 aberrant ← aberrer 的形容词化分词 ← 拉丁语 aberrāre。英语 err ← 中古英语 erren ← 盎格鲁法语及拉丁语 errāre。error／erreur 同属拉丁语 error 词族。这些分支并非单线英语 → 法语 → 拉丁语借入。
author-provided in conversation; original ideas and literary text preserved | 由作者在对话中提供；保留原始思想与文学文本
TLFi erreur entry via plural lookup; cached lexical text checked; current endpoint intermittently redirects to empty portal | 通过复数检索取得 TLFi erreur 条目并核对缓存释义；当前入口有时重定向到空门户
author-published legacy website; source merged without overwriting the independently reviewed record | 作者早期网站；合并来源时保留独立评审记录
流动／游走 suits wandering, but /iou/ has no Latin geminate-r match; roaming need not be error. | 流动／游走符合漫游义，但 /iou/ 不对应拉丁语长 r；漫游也不必然是错误。
迷路／辨别不清 suits losing the way, not every roaming sense; initial /m/ and /i/ do not match Latin onsetless /ɛr-/. | 迷路／辨别不清符合迷途义，与泛指漫游不同；词首 /m/、元音 /i/ 与拉丁语零声母 /ɛr-/ 不对应。
Featured 讹 é compares the ERR / ERROR family error sense, using modern English err for the sound test. It is not a translation of the whole adjective aberrant or a reconstruction of Latin pronunciation. | 精选讹 é 比较 ERR／ERROR 词族的错误义，并以现代英语 err 作声音比较。形容词 aberrant 的整词译义与拉丁语历史音重构另行处理。
Both are phonologically vowel-initial. Absence of an onset is common and not positive evidence of a consonant correspondence. | 两者在音系上均以元音起首。零声母很常见，不支持有规则的辅音对应。
BrE /ɜː/ is a long central vowel; AmE /er/ has a front vowel and /r/, or /ɝ/ has rhotic colouring. Mandarin /ɤ/ is back and unrounded; spelling e does not equate these vowels. | 英式 /ɜː/ 为长央元音；美式 /er/ 为前元音加 /r/，或卷舌 /ɝ/。普通话 /ɤ/ 为后不圆唇元音；拼写 e 不表示相同元音。
Non-rhotic BrE err has no final /r/ before a pause, but may link /r/ before a vowel; rhotic accents retain /r/ or r-colouring. Mandarin é has neither. | 非卷舌英式 err 在停顿前没有词尾 /r/，元音前可连读 /r/；卷舌口音保留 /r/ 或卷舌色彩。普通话 é 均无。
err and é are monosyllabic. error is two syllables /ˈerə(r), ˈerər/; erreur /ɛ.ʁœʁ/ is two syllables with uvular rhotics and a rounded /œ/. Neither is a homophone of é; whole aberrant has three syllables. | err 与 é 均为单音节。error /ˈerə(r), ˈerər/ 为双音节；erreur /ɛ.ʁœʁ/ 也是双音节，含小舌音与圆唇 /œ/。二者均与 é 不同音，aberrant 整词为三个音节。
Mandarin é has lexical rising tone /ɤ˧˥/; English stress and French phrase prosody do not match Mandarin tone. | 普通话 é 为阳平升调 /ɤ˧˥/；英语重音与法语短语韵律不对应普通话词汇声调。
Historical-unit Phonetic-Semantic Candidate | 历史成分音义候选
wander / roam / stray; also figurative error in Latin | 游走／漫游／偏离；拉丁语也有比喻错误义
departing from normal / usual | 偏离正常或通常情况
Latin; narrower dates not recorded in existing research | 拉丁语；既有研究未记录更精细的年代
Modern reference; exact documentation date not inferred | 现代参照；不推断确切书证日期
BrE non-rhotic /ɜː/ (linking /r/); AmE /er/, also /ɝ/; accent-dependent | 英式非卷舌 /ɜː/（可连读 /r/）；美式 /er/，也有 /ɝ/；依口音而异
approximate Classical reference; not recorded ancient speech | 近似古典发音参照，未使用古代录音
WANDER / STRAY → DEVIATE FROM A PATH → ERROR / DEPARTURE FROM A NORM (semantic organization; meanings coexist, no dated replacement sequence claimed) | 游走／迷途 → 偏离路径 → 错误／偏离常规（语义组织；各义共存，未声称依次替代）
Modern Mandarin candidates only; not ancient Chinese reconstructions. No forced character selection. | 仅现代普通话候选，未采用古汉语重构。没有强行选字。
Family comparison branch; error and French erreur are related comparanda, not aliases sharing err pronunciation. | 词族比较分支。error 与法语 erreur 为相关比较对象，未共享 err 的读音。
English err via Middle English/Anglo-French and Latin errāre; selected modern branch, not an ancestor of aberrant. | 英语 err 经中古英语／盎格鲁法语及拉丁语 errāre；所选现代分支，并非 aberrant 的祖形。
Independent aberrāre/aberrant- branch; no edge from English err/error. | aberrāre／aberrant- 为独立分支，没有自英语 err／error 连接的派生边。
intermediate morphology retained in Research. English err is a sibling comparison, not a required stage. | 中间形态保留在研究层。英语 err 属平行分支，不是必要阶段。
Existing feature comparison retained; no acoustic measurement. | 保留既有特征比较，未进行声学测量。
err ↔ 讹 is an accent-dependent partial resemblance, not homophony. | err ↔ 讹 只在某些口音下部分近似，非同音。
Existing Modern Semantic Mapping; source sound not graded in this migration. | 保留既有现代语义映射，本次迁移未给来源语音评级。
`),
  },
});
