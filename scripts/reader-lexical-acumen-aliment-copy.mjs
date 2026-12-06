import { phrasePairs as pairs, lexicalCopy } from "./reader-lexical-copy-tools.mjs";
import { overviewEn as sharedEn, overviewZh as sharedZh } from "./reader-lexical-abound-abridge-copy.mjs";

export const acumenCopy = lexicalCopy("ACUMEN", {
  parts: {
    en: [...sharedEn, ...pairs(`
敏锐的判断力／洞察力 | sharp judgment or insight
锐 ruì是Structural-Semantic Candidate：Latin acūmen兼有物理尖锐与心智敏锐义，锐也用于锋利与精明/敏锐。Phonetic Fit = Low（现代参照）；历史音not_evaluated。 | 锐 ruì is a structural-semantic candidate. Latin acūmen has both physical sharpness and mental acuity senses, and 锐 is also used for sharpness and mental acuity. Modern phonetic fit is Low, and historical sound was not evaluated.
中文演变顺序仍Pending，不主张相同词义史或历史同源。 |  Chinese chronology remains pending. The comparison claims neither the same semantic history nor cognacy.
强：物理锋利及心智敏锐的结构对应 | Strong: a structural parallel between physical sharpness and mental acuity
义项并存不等于双方同一路径或同年代演变 | coexistence of senses does not establish the same development or dates in both languages
强：尖端→才智的比喻结构；聪颖不全等于实际判断力 | Strong: metaphor from a sharp point to intelligence; cleverness does not always equal practical judgment
中文演变顺序及首见书证尚未冻结；不能把现代音充古音 | Chinese chronology and earliest attestation have not been frozen; modern sound cannot stand for historical sound
中强：智力相近；不专指审断力 | Medium to strong: intellectual ability overlaps without specifying discernment
弱：h 常实现 [x]，与 /k/ 发音方式不同；元音及尾部不合 | Weak: h often realizes [x], differing in manner from /k/, with unmatched vowel and ending
不是规则音变；不以组命中增加评分 | no regular sound change; group membership does not raise the score
中强：两义对应值得比较；速度快不保证判断准确 | Medium to strong: worth comparing both senses; speed does not ensure accurate judgment
有限局部：k=[kʰ] 与英语 /k/ 有软腭塞音共同点；/uaɪ/≠/juː/，缺 /mən/；重音变体也不能消除差异 | Limited local fit: k=[kʰ] and English /k/ are velar stops; /uaɪ/≠/juː/ and /mən/ is absent. Stress variants do not eliminate the differences.
不是 acu- 的历史音译；不可把 pleasure/FAST 全部映成 acumen | no historical transcription of acu-; pleasure and FAST do not generally map to acumen
强：物理尖锐控制；不自动指心智敏锐 | Strong: physical sharpness control; mental acuity is not automatic
局部弱：j=[tɕ] 与 /k/ 不同，ü=[y]≠/juː/；后续 /mən/ 缺失 | Weak partial fit: j=[tɕ] differs from /k/, ü=[y]≠/juː/ and later /mən/ is absent
acū- + -men 不等于 a/cum/en；集中注意力只是另加的认知桥 | acū- + -men differs from a/cum/en; focusing attention is an additional cognitive bridge only
局部 /k,u/ 相似却语义错配；仍缺全词其他音节 | some resemblance of /k,u/ with a semantic mismatch and the other syllables missing
不换成网络 cool 义营造聪明联想 | do not substitute the internet sense of cool to create an association with intelligence
尖端、锐利之物 | point or sharp object
敏锐的心智 | mental acuity
洞察/审断能力 | insight and discernment
物理义与比喻义的精确先后未核 | exact order of physical and figurative senses unverified
古典拉丁语，已含心智义 | Classical Latin, already including a mental sense
同一拉丁形式的比喻义，AC1/AC2 是 sense nodes | figurative meaning of the same Latin form; AC1/AC2 are sense nodes
锐、颖、快；慧保留 | 锐, 颖 and 快; retain 慧
精确先后与转义机制未冻结。 | Exact chronology and mechanism of semantic transfer remain unfrozen.
直接借入拉丁语；不是英语先物理后心智 | directly borrowed from Latin; no English-only sequence from physical to mental
锐、快等；Featured Pending | 锐, 快 and others; Featured pending
弱：无 /k/，韵母韵尾不同 | Weak: no /k/, and vowel and coda differ
弱：j=[tɕ] 与 /k/ 不同；尾部不合 | Weak: j=[tɕ] differs from /k/ and the ending does not match
弱：ruì 不对应 /ækjəmən/ 或 /əkjuːmən/ | Weak: ruì does not correspond to /ækjəmən/ or /əkjuːmən/
`)],
    "zh-Hans": [...sharedZh, ...pairs(`
Featured source unit: Latin acūmen physical/mental senses (AC1/AC2) | 精选来源单位：拉丁语 acūmen 的物理／心智义（AC1／AC2）
Structural-Semantic Candidate · Candidate · Phonetic Fit = Low (modern reference); historical sound not_evaluated | 结构语义候选 · 候选 · 现代语音参照吻合度低；历史音未评估
Modern English acumen vs ruì: Low; different onset, vowels and syllable count. Historical pronunciation not_evaluated. | 现代英语 acumen 与 ruì 的吻合度低，声母、元音和音节数不同。历史音未评估。
Related physical and mental senses of the same Latin form; not a dated chronology. | 同一拉丁词形的物理与心智相关义，没有已断代的历时顺序。
physical and mental senses (AC1/AC2); structural comparison only | 物理和心智义（AC1／AC2）；仅作结构比较
`)],
  },
});

export const alimentCopy = lexicalCopy("ALIMENT", {
  parts: {
    en: [...sharedEn, ...pairs(`
食物／营养物（名词，旧式）；滋养／供养（动词） | food or nourishment (noun, dated); nourish or sustain (verb)
养 yǎng对应NOURISH动词，饵 ěr仅比较古食物义，粮 liáng限食粮/部分给养；名词食物与动词滋养分支独立。liment不是词根，粮与全词并不同音。 | 养 yǎng compares the verb NOURISH and 饵 ěr compares the historical food sense only. 粮 liáng is limited to grain or some provisions. The FOOD noun and NOURISH verb are separate branches. liment is not a root and 粮 is not homophonous with the whole word.
晚期拉丁语至中古法语；英语动词15世纪起 | Late Latin through Middle French; English verb from the 15th century
noun/verb 不可混用；不用 yàng 历史另一读音拼接 | keep noun and verb separate; do not incorporate the distinct historical reading yàng
强：NOURISH/SUSTAIN 动词；不是名词 FOOD | Strong: verb NOURISH/SUSTAIN, separate from noun FOOD
排除把现代 bait 直接等同一般营养；广义食物的原书证待核 | exclude direct equation of modern bait with general nourishment; original attestations for broader food remain pending
强于只理解现代诱饵，但须标古义 | stronger than reading it solely as modern bait, with historical sense explicitly marked
谷物食粮；行旅或军用给养 | grain as food; travel or military supplies
中：FOOD/PROVISIONS 子域；不覆盖所有营养物 | Medium: a FOOD/PROVISIONS subdomain, excluding some nourishment
弱局部：现代 aliment 内部 /l/ 可比，粮韵母与末 /ŋ/ 不同；整词三音节不能叫同音 | Weak local fit: medial /l/ of modern aliment is comparable, but the rhyme and coda /ŋ/ of 粮 differ. The three-syllable word is not homophonous.
奶、蛋也可为 aliment；“粮”不能替代所有 nourishing substance | milk and eggs can be aliment, and 粮 cannot replace every nourishing substance sense
中：给养具体制度义；不是所有食物/滋养 | Medium: specific institutional provision, not food or nourishment generally
弱局部：词内 /l/ 可比，/n/ 与 aliment 中 /m/ 不同；不能删余音 | Weak local fit: medial /l/ is comparable and /n/ differs from /m/ in aliment; remaining sounds cannot be omitted
粮仓义排除；方言 lam5/lim3 只有聚合读音线索，未绑定给养义 | exclude granary; dialect lam5/lim3 are aggregated pronunciation leads not tied to the provision sense
古义糕食；亦泛指食物 | historical cakes or prepared food; also food generally
弱：无 aliment 的 /l,m,n,t/；不提出古音近似 | Weak: lacks /l,m,n,t/ of aliment; no historical resemblance is proposed
弱：无 /l/，韵尾不同；不作 whole-word 同音 | Weak: /l/ is absent and coda differs; no whole-word homophony
低：食物下位种类，不是给养一般义 | Low: a subtype of food, not general provisions
弱：/n/ 与词内 /l/ 不同；韵母和全词结构不合 | Weak: /n/ differs from medial /l/, and rhyme and whole-word structure do not align
物类过窄；命中分组不能弥补语义落差 | the category is too narrow; group membership cannot bridge the semantic gap
弱：无实际全词声音匹配 | Weak: no actual whole-word sound alignment
固定名词 shí；不挪用 sì 饲养读音 | fix the noun pronunciation shí; do not borrow sì from the feeding sense
与粮普通话同音，仍与 aliment 只有局部 /l/ 联系 | homophonous with 粮 in Mandarin, still only a partial /l/ link to aliment
同音不能决定语义；不采用 liàng 数量义 | homophony does not determine meaning; excludes liàng in the quantity sense
营养物/食物；英语可比喻精神滋养 | nourishment or food; English may figuratively mean spiritual nourishment
供给营养、维持 | supply nourishment or sustain
alere 词族 + -mentum 的名词派生 | noun derivation from the alere family with -mentum
饵古义；粮、廪为限定义比较 | historical 饵; 粮 and 廪 for scoped sense comparisons
中古法语；英语名词15世纪起 | Middle French; English noun from the 15th century
英语同时有法语及拉丁语借入依据，不能只画单一路线 | evidence exists for borrowing from French and Latin into English, without a single mandatory route
饵、粮；食为控制 | 饵 and 粮; 食 is a control
alimentum 的另一派生/借入分支，不是英语名词之后才出现 | a separate derivation or borrowing from alimentum, without implying that it arose after the English noun
养；廪的给粮义仅限制度语境 | 养; the grain provision sense of 廪 is limited to institutional contexts
`)],
    "zh-Hans": [...sharedZh, ...pairs(`
English endpoint pronunciation only, not Latin/French reconstruction. | 仅用现代英语终点读音，未以此重构拉丁语或法语读音。
NOURISH/SUPPORT; FOOD/SUSTENANCE | 滋养／供养；食物／生计给养
`)],
  },
});
