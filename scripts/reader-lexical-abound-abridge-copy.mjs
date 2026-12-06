import { phrasePairs as pairs, lexicalCopy } from "./reader-lexical-copy-tools.mjs";

export const overviewEn = pairs(`
原作者观察保留在Research；本轮没有新增文学文本。 | The original author observation is preserved in Research. This review adds no literary text.
语义节点不等于严格时间阶梯；具体分支见Research。 | Semantic nodes do not form a strict chronological ladder. Consult Research for individual branches.
按词性、义项和构式选择；不以候选替代通用译义。 | Select by part of speech, sense and construction. Candidates do not replace the standard translation.
欢迎具体词条和反例；纸本原条、古音及未证演变继续Pending。 | Specific dictionary entries and counterexamples are welcome. Original printed entries, historical pronunciation and unverified developments remain pending.
历史阶段、完整候选、控制与冻结决定 | Historical stages, complete candidates, controls and freeze decisions
古汉语义项；首见年代未冻结；读音为现代普通话 | historical Chinese sense; earliest attestation not frozen; modern Mandarin pronunciation
现代普通话（本轮2026年检索），不倒推古音 | modern Mandarin as consulted in 2026, without inferring historical sound
古典拉丁语；首见未核 | Classical Latin; first attestation pending
古典拉丁语；具体首见未核 | Classical Latin; exact first attestation pending
原作者观察与迁移前档案（不代表当前结论） | Original author observation and pre-migration archive, separate from current findings
完整原记录保存在legacy_migration与Research字段 | The complete original record is stored in legacy_migration and Research.
英语词史与中文限定义项分开支持；纸本原条未取得者Pending。下列来源沿用已批准研究，不是迁移新增核验。 | English word history and scoped Chinese senses are supported independently. Original print entries not obtained remain pending. References follow approved research, with no new verification from migration.
`);

export const overviewZh = pairs(`
① Literary / Author Layer | ① 文学／作者层
② Basic Meaning | ② 基本词义
③ Multilingual Mapping | ③ 多语言映射
④ Historical Etymology | ④ 历史词源
⑤ Unilanguage Mapping / Level | ⑤ 通语映射及等级
⑥ Mapping Justification | ⑥ 映射论证
⑦ Protocol References | ⑦ 协议依据
⑧ Translation Protocol | ⑧ 翻译协议
⑨ Examples | ⑨ 例句
⑩ Community | ⑩ 社区共创
Meaning first; consonant groups generate candidates, not evidence scores. | 先核词义。辅音组用于生成候选，证据评分独立。
Semantic research value ≠ phonetic match. | 语义研究价值与语音近似分别记录。
Related meaning nodes, not mechanically chronological: | 相关义项节点，并非机械的年代序列：
Historical pronunciation not frozen; not_evaluated. Modern reference only: | 历史读音未冻结，未评估；下列仅为现代参照：
Low / weak, modern reference only: | 低／弱，仅现代参照：
Historical character sense | 历史字义
Entry: Reviewed · Publication: Published · Featured: Pending · Evidence: 各项独立评级，纸本 Pending。 | 词条已审核 · 已发布 · 精选待定 · 证据独立评级，纸本待核。
2026-09-20 approved research; Chinese print edition/page Pending; digital transcription is mediated evidence. | 2026-09-20 已批准研究；汉语纸本版本及页码待核；数字转录属于间接证据。
`);

export const aboundCopy = lexicalCopy("ABOUND", {
  parts: {
    en: [...overviewEn, ...pairs(`
大量存在；富有／充满（in/with 构式） | exist in large numbers; be rich in or filled with (in/with constructions)
溢 yì对应abundāre的overflow义，丰 fēng对应abundance/plenty及现代大量义。满 mǎn仅留适用构式Research；溢→丰不是中文历史派生链，蹦不是词源依据。 | 溢 yì compares the overflow sense of abundāre; 丰 fēng compares abundance or plenty and the modern quantity sense. 满 mǎn remains in Research for applicable constructions. 溢 → 丰 is not a Chinese historical derivation, and 蹦 supplies no etymological evidence.
有数量多但没有容器溢出的情境 | large quantities can occur without a container overflowing
强：OVERFLOW；不能替代全部现代大量存在义 | Strong: OVERFLOW, without replacing the full modern abundance sense
不把简体丰的字形当豐义历史证明；丰富不必是经济繁荣 | the simplified graph 丰 does not prove the history of 豐; abundance need not mean economic prosperity
强：PLENTY；词性/构式须另配，通常非不及物动词 | Strong: PLENTY; part of speech and construction require separate alignment, and the form is usually not an intransitive verb
液体满而流出；充满、超出 | liquid flowing out when full; fill or exceed
中：full；容器满与数量多并非处处互换 | Medium: full; a full container and numerous items are not interchangeable in every context
弱局部：唇音/鼻音、末 /n/ 有局部特征；/m/≠/b/，无 /d/，元音不同 | Weak partial overlap in labial or nasal articulation and final /n/; /m/≠/b/, /d/ is absent and the vowels differ
大量分散存在不等于填满容器 | widespread abundance differs from filling a container
充盛（如充沛）；水势盛的用法待原条深核 | plentiful, as in 充沛; the abundant water-flow sense needs deeper source-entry verification
中：充足/盛多；不等于所有 abound 构式 | Medium: plentiful or sufficient, narrower than all abound constructions
弱：p=[pʰ] 与 /b/ 送气/清浊不同；/eɪ/≠/aʊ/，无 /nd/ | Weak: p=[pʰ] and /b/ differ in aspiration and voicing; /eɪ/≠/aʊ/ and /nd/ is absent
复合词充沛的适用范围不能无限扩大；水→抽象路径保持 Pending | do not generalize arbitrarily from the compound 充沛; the water-to-abstract pathway remains pending
强：大量存在的语义控制 | strong semantic control for existing in large numbers
弱：声母元音及韵尾不合 | Weak: onset, vowel and coda do not align
只表示多，不能独自覆盖 be well supplied with 的构式 | only denotes many, without independently covering be well supplied with
不匹配：繁荣只是旧作者联想 | Mismatch: prosperity was only the earlier author association
局部弱：b=[p] 对 /b/；/əŋ/≠/aʊnd/，声调非英语重音 | Weak local fit: b=[p] compared with /b/; /əŋ/≠/aʊnd/, and lexical tone differs from English stress
经济跳起不是 Latin overflow 证据；可存文学观察，不作映射依据 | the image of an economy jumping is not evidence for Latin overflow; preserve as a literary observation outside mapping evidence
局部唇塞音和低元音不足；/ɑŋ/≠/aʊnd/ | a local labial stop and low vowel are insufficient; /ɑŋ/≠/aʊnd/
组内音近义远控制；无历史语义桥 | in-group sound control with distant meaning; no historical semantic bridge
浪／波动、涌流 | wave or undulation; surge
充足、富有 | plentiful, be rich in
涌溢与丰富等义承继 | continuation of overflowing and abundance senses
大量存在；abound in/with 充满/富有 | exist in numbers; abound in/with means be full of or rich in
名词与派生动词，作为解释来源压缩一行 | noun and derived verb summarized together as source context
溢只比较涌流/溢出操作，不说溢=浪 | 溢 compares surging or overflowing, without equating it to a wave
物理与抽象义均已存在 | physical and abstract senses both occur
借入；不是现代英语才首次出现大量义 | borrowed; abundance did not first appear in Modern English
现代构式/义项冻结 | modern constructions and senses are frozen
丰；满、沛有限；多为控制 | 丰; 满 and 沛 are limited; 多 is a control
弱：无 /b/，无 /aʊnd/ 音段对应 | Weak: no counterpart for /b/ or the /aʊnd/ sequence
弱：f=[f]≠/b/；/əŋ/≠/aʊnd/，只属候选组 | Weak: f=[f]≠/b/, /əŋ/≠/aʊnd/; candidate-group membership only
abound，繁荣。蹦 beng。经济蹦起即繁荣。 | Original author note, translated: abound, prosper. 蹦 beng. An economy jumping up is prosperity.
`)],
    "zh-Hans": [...overviewZh, ...pairs(`
Featured is optional. 原Mapping Level Unrated保持；Featured编辑选择不提升证据。 | 精选可留空，原映射等级保持未评分。编辑选择不提升证据等级。
`)],
  },
});

export const abridgeCopy = lexicalCopy("ABRIDGE", {
  parts: {
    en: [...overviewEn, ...pairs(`
缩短；删节（文本）；限制（范围/权利语境） | shorten; abridge a text; restrict in scope or rights contexts
约 yuē仅取省减/简要义，省 shěng仅取减少/省略义。瘪 biě仅保留跨词条认知比较，不作为本词Featured。ABRIDGE与ABBREVIATE共享brevis/abbreviāre来源，但评分独立；bridge不是本词词根。 | 约 yuē is limited to reduction or concision and 省 shěng to reducing or omitting. 瘪 biě remains a cross-entry cognitive comparison outside Featured. ABRIDGE and ABBREVIATE share a brevis/abbreviāre source but are scored independently; bridge is not a root of this word.
删节而保留核心；缩短时间/范围；限制 | shorten a text while retaining the core, shorten time or scope, or restrict
排除 xǐng 反省；省略有时损失意义 | excludes xǐng reflect; omission can lose meaning
强：省减/省略；不单独保证忠实原意 | Strong: reduce or omit; that operation alone does not preserve original meaning
不采用 yāo 称量或约定义；概括不一定删去原文 | excludes yāo weigh and the agreement sense; summarizing does not necessarily remove original text
强：简约/省减；保留主旨仍须具体语境 | Strong: concision and reduction; preserving the main idea depends on context
弱：yuē 与 abridge 无稳定音段对应 | Weak: no stable segment alignment between yuē and abridge
弱：sh 与 /br/ 不同，韵尾也不合 | Weak: sh and /br/ differ, as do the codas
有限：体积/形态缩减是认知桥，不是文本删节义 | Limited: a reduction in size or form is a cognitive bridge, separate from text abridgment
有限局部：b=[p] 对现代 abridge 的 /b/；缺 /r/，/iɛ/ 不同于 /ɪ/，无 /dʒ/；Latin brev- 历史音未评分 | Limited partial fit: b=[p] versus modern abridge /b/; /r/ is absent, /iɛ/ differs from /ɪ/ and /dʒ/ is absent. Latin brev- historical sound has no rating.
不能复制 ABBREVIATE 的评分；瘪不必由压缩造成；不能反推古音 | ABBREVIATE scores do not transfer; deflation need not result from compression and does not establish historical sound
中：REDUCE 匹配；文本缩写非该义默认对象 | Medium: fits REDUCE; abridging text is not the default object
弱：只部分唇音接近；元音、/r/、尾音不合 | Weak: partial labial similarity only; vowel, /r/ and coda do not align
冻结 bó 减损，非 báo 厚薄或 bò 薄荷；不得用薄书外观证明删节 | freezes bó in the sense of reduce, excluding báo thin and bò in 薄荷; a thin book is not evidence of abridging
强语义控制：删节操作；删本身不保证保留主旨 | strong semantic control: deleting text; deletion alone does not preserve the main idea
单独删除可能破坏原义 | deletion alone may damage the original meaning
局部弱：/p/、高元音不足以对应 /brɪdʒ/ 全段 | Weak partial fit: /p/ and a high vowel cannot align the full /brɪdʒ/ sequence
旧 bridge→臂 拆分不是 abridge 词史；bridge 不能进入该链 | the historical word account does not support the prior bridge→臂 segmentation; bridge is outside this chain
不匹配：工具不是缩短操作 | Mismatch: a tool is distinct from an operation of shortening
局部相似程度不逊于臂，但声调不同、仍缺 /r,dʒ/ | local resemblance is no weaker than 臂, but tone differs and /r,dʒ/ remain absent
写作相关只是题材联想；检验只靠 b+i 的误配 | a connection with writing is topical only; tests false matches based solely on b+i
SHORT，形容词 | SHORT, adjective
使变短、减缩 | make shorter, reduce
减缩；早期英语亦有剥夺义 | reduce; early English also had the deprivation sense
词族构词基础，不是独立的英语时代 | morphological base of the family, outside independent English periods
拉丁语至晚期拉丁语；约公元前1世纪—公元6世纪为宽泛语层，非首见日期 | Latin to Late Latin; roughly first century BCE to sixth century CE as a broad layer, not a first-attestation date
形容词到使成动词；ad- 构词 | adjective to causative verb with ad- formation
约、省；瘪为有限认知比较；薄 bó 为减损比较 | 约 and 省; 瘪 is a limited cognitive comparison and 薄 bó compares reduction
另一词典记形 | form recorded in another dictionary
中世纪；英语首见14世纪 | medieval; first attested in English in the 14th century
借入/承继；不强制两种法语拼形构成先后链 | borrowing or continuation; the two French spellings do not imply a mandatory sequence
现代多义分支，不伪造其精确先后 | modern branches of meaning, without an invented chronology
约、省；删为控制 | 约 and 省; 删 is a control
`)],
    "zh-Hans": [...overviewZh, ...pairs(`
Featured is optional. 原Mapping Level C保持；Featured编辑选择不提升证据。 | 精选可留空，原映射等级保持 C。编辑选择不提升证据等级。
`)],
  },
});
