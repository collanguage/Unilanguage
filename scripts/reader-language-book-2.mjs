import {readFileSync} from 'node:fs';

// This supplementary source is deliberately independent of the frozen Language Book,
// production candidate, experiment, and old-site archive datasets.
const sources = {
  "finance": [
    "TLFi · finance",
    "https://www.cnrtl.fr/etymologie/finance"
  ],
  "fiable": [
    "TLFi · fiable",
    "https://www.cnrtl.fr/etymologie/fiable"
  ],
  "fiance": [
    "TLFi · fiance",
    "https://www.cnrtl.fr/etymologie/fiance"
  ],
  "fiancer": [
    "TLFi · fiancer",
    "https://www.cnrtl.fr/etymologie/fiancer"
  ],
  "appliquer": [
    "TLFi · appliquer",
    "https://www.cnrtl.fr/etymologie/appliquer"
  ],
  "impliquer": [
    "TLFi · impliquer",
    "https://www.cnrtl.fr/etymologie/impliquer"
  ],
  "vide": [
    "TLFi · vide",
    "https://www.cnrtl.fr/etymologie/vide"
  ],
  "eviter": [
    "TLFi · eviter",
    "https://www.cnrtl.fr/etymologie/%C3%A9viter"
  ],
  "signe": [
    "TLFi · signe",
    "https://www.cnrtl.fr/etymologie/signe"
  ],
  "valide": [
    "TLFi · valide",
    "https://www.cnrtl.fr/etymologie/valide"
  ],
  "evaluer": [
    "TLFi · evaluer",
    "https://www.cnrtl.fr/definition/%C3%A9valuant"
  ],
  "maintenir": [
    "TLFi · maintenir",
    "https://www.cnrtl.fr/definition/Maintenir"
  ],
  "maintenance": [
    "TLFi · maintenance",
    "https://www.cnrtl.fr/etymologie/Maintenance"
  ],
  "maintenant": [
    "TLFi · maintenant",
    "https://www.cnrtl.fr/etymologie/maintenant/adverbe"
  ],
  "journee": [
    "TLFi · journee",
    "https://www.cnrtl.fr/definition/journee"
  ],
  "parloir": [
    "TLFi · parloir",
    "https://www.cnrtl.fr/etymologie/parloir"
  ],
  "reseau": [
    "TLFi · réseau",
    "https://www.cnrtl.fr/etymologie/r%C3%A9seau"
  ],
  "seau": [
    "TLFi · seau",
    "https://www.cnrtl.fr/etymologie/seau"
  ],
  "pompier": [
    "TLFi · pompier",
    "https://www.cnrtl.fr/etymologie/pompier"
  ],
  "poignard": [
    "TLFi · poignard",
    "https://www.cnrtl.fr/etymologie/poignard"
  ],
  "depuis": [
    "TLFi · depuis",
    "https://www.cnrtl.fr/etymologie/depuis"
  ],
  "puissance": [
    "TLFi · puissance",
    "https://www.cnrtl.fr/etymologie/puissance"
  ],
  "milliard": [
    "TLFi · milliard",
    "https://www.cnrtl.fr/etymologie/milliard"
  ],
  "lors": [
    "TLFi · lors",
    "https://www.cnrtl.fr/etymologie/lors"
  ],
  "instant": [
    "TLFi · instant",
    "https://www.cnrtl.fr/etymologie/instant"
  ],
  "deputer": [
    "TLFi · députer",
    "https://www.cnrtl.fr/etymologie/d%C3%A9puter"
  ],
  "capter": [
    "TLFi · capter",
    "https://www.cnrtl.fr/etymologie/capter"
  ],
  "clair": [
    "TLFi · clair",
    "https://www.cnrtl.fr/etymologie/clair"
  ],
  "compagnie": [
    "TLFi · compagnie",
    "https://www.cnrtl.fr/etymologie/compagnie"
  ],
  "abordable": [
    "TLFi · abordable",
    "https://www.cnrtl.fr/etymologie/abordable"
  ],
  "jeu": [
    "TLFi · jeu",
    "https://www.cnrtl.fr/etymologie/jeu"
  ]
};
const category = {
  P: ['Phonetic–semantic candidate · unrated', '语音—语义候选 · 未定级'],
  S: ['Semantic/cognitive candidate · provisional C', '语义/认知候选 · 暂拟 C'],
  M: ['Morphology and etymology review · unrated', '构词及词源核对 · 未定级'],
  Q: ['Lexical correction or contrast · unrated', '词义/拼写更正或反例 · 未定级'],
  G: ['Grammar comparison · unrated', '语法比较 · 未定级'],
  C: ['Creative/cultural association · provisional D', '创造/文化关联 · 暂拟 D'],
  T: ['Transformation proposal · provisional D', '转换提案 · 暂拟 D'],
};
const plain = text => text.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase();
const search = text => text.normalize('NFKC').toLocaleLowerCase();
const id = text => plain(text).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const letter = text => plain(text)[0].toUpperCase();
export const languageBook2Files = ['legacy-language-book-2.html','language-book-2-analysis.html'];
export const languageBook2Notes = readFileSync(new URL('../data/language-book-2-notes.tsv',import.meta.url),'utf8')
  .split(/\r?\n/).filter(line => line && !line.startsWith('#')).map((line, index) => {
    const pieces = line.split('|');
    if (pieces.length !== 10) throw Error('Language Book 2 source row ' + (index + 1) + ' has wrong field count');
    const [head, related, en, zh, note, analysisEn, analysisZh, track, refs, existing] = pieces;
    if (![head, related, en, zh, note, analysisEn, analysisZh].every(Boolean) || !category[track] || !alpha.includes(letter(head)))
      throw Error('Invalid Language Book 2 source row ' + (index + 1));
    const keys = refs ? refs.split(',') : [];
    if (keys.some(key => !sources[key]) || (existing && !/^[a-z0-9-]+$/.test(existing))) throw Error('Invalid source reference');
    return {id:'lb2-' + id(head), head, related, en, zh, note, analysisEn, analysisZh, track, refs:keys, existing, letter:letter(head)};
  }).sort((a,b) => plain(a.head).localeCompare(plain(b.head),'en'));
if (new Set(languageBook2Notes.map(row=>row.id)).size !== languageBook2Notes.length) throw Error('Duplicate Language Book 2 ID');

const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const copy = (en, zh, fr) => '<span data-reader-text><span lang="en">'+esc(en)+'</span><span class="reader-separator" aria-hidden="true"> · </span><span lang="zh-Hans">'+esc(zh)+'</span>'+(fr?'<span class="reader-separator" aria-hidden="true"> · </span><span lang="fr">'+esc(fr)+'</span>':'')+'</span>';
const p = (en, zh) => '<p lang="en" data-reader-copy>'+esc(en)+'</p><p lang="zh-Hans" data-reader-copy>'+esc(zh)+'</p>';
const link = (path,en,zh,fr) => '<a href="'+esc(path)+'">'+copy(en,zh,fr)+'</a>';
const sourceName = 'Jinkai Liu · 刘金凯';
const sourceBoundary = ["Source: Jinkai Liu, Language Book 2 notes supplied on 2026-12-17. This public indexed condensation preserves author associations and unresolved spellings, while consolidating repeats. The original conversation and a separate private source transcription remain the sources; long mixed-source astrology and Bagua commentary are not republished. This is a supplement, not a historical migration.","来源：刘金凯于 2026-12-17 提供的《语言书2》笔记。公开索引为整理摘要，保留作者联想与待核拼写，合并重复。原始对话及单独私存的原稿转录为原文来源；不转载混合来源的占星及八卦长段。本卷属增补而非历史迁移。"];
const evidenceBoundary = ["All cross-language mappings are unreviewed and historical common origin is not claimed. Provisional C/D are research tracks, not proof. Individual French lexical points have TLFi references; remaining glosses and etymologies are pending independent verification. No Chinese dictionary or experimental verification is claimed. Formal entries, archive records, other volumes and experiment counts are unchanged.","跨语映射全部未审核，不主张历史同源。暂拟 C/D 仅为研究类别，不等于证明。部分法语词义/词源点附 TLFi 来源；其他释义及词源待独立核验。未声称完成中文辞书核验或实验。正式词条、历史存档、其他语言书和实验计数不变。"];
const models = [
  ['set-to-set','Set-to-set semantic mapping / 集合对集合语义映射',
  'Origin: Jinkai Liu, Language Book 2. Compare a set of historically or morphologically related English/French forms (apply, imply, comply, ply) with a separately constructed Mandarin phonetic set (来、赖、徘徊、待). Annotate sense, pronunciation, language, direction and relationship for each element. Compare shared schemas such as attachment or orientation, not common ancestry. A set need not have a one-to-one mapping. Counterexamples: liable is not a ply form; 来 and 赖 do not have identical modern meanings. Proposed test: pre-register semantic labels, compare blinded annotations with frequency-matched random sets and report agreement and effect size. Status: Experimental proposal, unreviewed, provisional C; no test performed.',
  '来源：刘金凯《语言书2》。左侧建立英法有词源或构词关系的集合（apply、imply、comply、ply），右侧独立构建汉语近音集合（来、赖、徘徊、待）。逐词标注词义、读音、语种、方向和关系，比较依附与方向等共通图式，不主张共同祖先。不要求一一对应。反例：liable 不属 ply 词形；来、赖的现代词义不同。拟预注册语义标签，以词频匹配随机集作对照，盲标后报告一致性及效应量。状态：实验提案、未审核、暂拟 C；未执行实验。',
  'apply'],
  ['observer-relative','Observer-relative semantic hypothesis / 观察者相对语义假说',
  'Origin: Jinkai Liu, Language Book 2. Model motion as (entity, reference point, direction, time). Approaching the reference point is coming; leaving it is going. The author uses 来 and 赖 for before/after passing the observer, but 赖 does not mean go in standard modern Mandarin. Compare come/go, bring/take, receive/send, and separately reception/access versus blockage. Counterexample: come can refer to the addressee, not the speaker. Proposed test: change reference point in matched scenes and compare independent English, French and Mandarin labels; include counterexamples. Status: speculative original model, unreviewed, provisional C; no experiment.',
  '来源：刘金凯《语言书2》。将运动表示为（实体、参照点、方向、时间）。接近参照点为来，离开为去。作者用来、赖表示经过观察者之前/之后，但现代标准汉语的赖并不等于去。可比较 come/go、bring/take、receive/send，另比较 reception/access 与阻塞。反例：come 的参照点可以是听者而非说话者。拟在配对场景中变换参照点，独立比较英法汉标注并保留反例。状态：原创推测模型、未审核、暂拟 C；未执行实验。',
  'apply'],
  ['semantic-cube','Semantic Cube Model / 语义立方体模型',
  'Origin: Jinkai Liu, Language Book 2. Separate three provisional dimensions: operation (hold/maintain), grammatical or state realization (maintenance), and time (maintenant). The French history of maintenir, maintenance and maintenant provides a documented case of hand-held imagery and semantic change; it does not prove a cube or three independent axes. Counterexample: many families lack a temporal member; polysemy may span axes. Proposed test: define coding rules and annotate different verified families blindly, compare fit with a simple graph and revise axes if needed. Status: speculative model, unreviewed, provisional C; no experiment.',
  '来源：刘金凯《语言书2》。暂拟三维：操作（持握/维持）、语法或状态表达（maintenance）、时间（maintenant）。法语 maintenir、maintenance、maintenant 的历史提供持握意象和语义演变的具体案例，但不证明立方体或三轴独立。反例：许多词族没有时间成员，多义词可能跨轴。拟定义编码规则，盲标不同已核词族，与简单语义图比较拟合并修订轴。状态：推测模型、未审核、暂拟 C；未执行实验。',
  'maintain'],
  ['bagua','Bagua and symbolic transformation / 八卦与符号转换',
  'Optional cultural classification only: Qian ☰ creation, Kun ☷ reception, Zhen ☳ motion, Xun ☴ entry, Kan ☵ flow, Li ☲ light, Gen ☶ boundary, Dui ☱ communication. These are proposed semantic labels inspired by traditional imagery, not historical word categories. Three-phase four-wire engineering, U/A visual reversal and home/家 imagery remain creative or technical comparisons. No electrical wiring recommendation, medical claim or astrological forecast is made.',
  '可选文化分类：乾☰创造、坤☷接纳、震☳运动、巽☴进入、坎☵流动、离☲光、艮☶边界、兑☱交流。标签受传统类象启发，并非历史词汇类别。三相四线制、U/A 字形转换、home/家为工程或创造比较。不提供接线建议、医学主张或占星预测。',
  'symbol']
];
const modelSection = () => '<section class="legacy-group"><h2>'+copy('Research models (not Protocol rules)','研究模型（非正式协议规则）')+'</h2>'+models.map(([id,title,en,zh,head])=>'<article class="legacy-card"><h3 id="'+id+'">'+esc(title)+'</h3>'+p(en,zh)+'<p>'+link('#lb2-'+head,'Related research note','相关研究记录')+'</p></article>').join('')+'</section>';

export function renderLanguageBook2(name) {
  const legacy = name === languageBook2Files[0];
  if (!languageBook2Files.includes(name)) throw Error('Unknown Language Book 2 view');
  const other = languageBook2Files[legacy ? 1 : 0];
  const rows = languageBook2Notes;
  const letters = [...alpha].filter(l=>rows.some(r=>r.letter===l));
  const title = legacy ? copy('Language Book 2 · Concise reading','语言书2 · 简洁阅读','Livre des langues 4 · Lecture concise') :
    copy('Language Book 2 · Research analysis','语言书2 · 词汇与语义研究分析','Livre des langues 4 · Analyse des recherches');
  const card = r => {
    const target = other + '#' + r.id;
    const match = search([r.head,r.related,r.en,r.zh,r.note,r.analysisEn,r.analysisZh].join(' ') + ' ' + plain(r.head) + ' ' + plain(r.related));
    const identity = '<h3 id="'+r.id+'" tabindex="-1">'+esc(r.head)+'</h3><p class="legacy-credit">'+esc(sourceName)+' · '+copy('Unreviewed research note','未审核研究笔记','Note non vérifiée')+'</p>';
    const titleLine = '<p>'+copy(r.en,r.zh)+'</p>';
    const related = '<p class="small">'+copy('Recorded related forms / search aliases','关联词形 / 检索别名','Formes associées')+'：<span data-reader-original-copy>'+esc(r.related)+'</span></p>';
    const note = '<p class="legacy-short" lang="zh-Hans" data-reader-original-copy>'+esc(r.note)+'</p>';
    const status = ['C','T'].includes(r.track) ? ['Poetic-Cultural / creative proposal','诗性—文化 / 创造提案'] : ['P','S'].includes(r.track) ? ['Speculative; not experimentally tested','推测；未实验验证'] : ['Pending independent review','待独立审核'];
    const evid = r.refs.length ? '<p>'+copy('Specific French lexical point checked (2026-12-17)','特定法语词义/词源已核查（2026-12-17）')+' · '+r.refs.map(key=>'<a href="'+esc(sources[key][1])+'">'+esc(sources[key][0])+'</a>').join(' · ')+'</p>' : '<p class="small">'+copy('Dictionary/etymology review pending','辞书/词源待核','Sources à vérifier')+'</p>';
    const existing = r.existing ? '<p>'+link('words/'+r.existing+'.html','Related existing Language Book entry (separate evidence)','相关既有语言书词条（证据独立）','Entrée existante distincte')+'</p>' : '';
    return '<article class="legacy-card" data-legacy-search="'+esc(match)+'">'+identity+titleLine+
      (legacy ? note+related+'<p>'+link(target,'Read separate analysis','查看独立语言书分析','Voir l’analyse')+'</p>' :
      '<p class="boundary">'+copy(...category[r.track])+' · '+copy(...status)+' · '+copy('Candidate / draft; historical relation not claimed','候选/初稿；不主张历史同源')+'</p>'+related+
       '<h4>'+copy('Mapping justification / limitation','映射依据与限制','Justification et limites')+'</h4>'+p(r.analysisEn,r.analysisZh)+evid+
       '<details><summary>'+copy('Author’s condensed note (original language)','刘金凯原稿整理摘要（原语种）','Note condensée de l’auteur')+'</summary>'+note+'</details><p>'+link(target,'Back to concise reading','返回对应简洁阅读','Retour à la lecture concise')+'</p>'+existing)+'</article>';
  };
  return '<article class="legacy-vocabulary" data-legacy-vocabulary><header><p>'+link('legacy-vocabulary.html','Jinkai Liu’s vocabulary archive','刘金凯旧版简洁阅读','Archives de Jinkai Liu')+' · '+link('book.html','Language Book Explorer','语言书浏览器','Explorateur')+'</p><h1>'+title+'</h1><p>'+esc(sourceName)+' · '+copy(rows.length+' indexed research groups',rows.length+' 组研究记录')+'</p>'+
    p(...sourceBoundary)+p(...evidenceBoundary)+'<p>'+link(other,legacy?'Open the separate research analysis':'Open the concise author reading',legacy?'打开独立语言书分析':'打开刘金凯简洁阅读')+'</p>'+
    '<p>'+copy('Grouped by the normalized primary form; related forms and original spellings are searchable. Empty letters are not populated artificially.','按规范主词形 A–Z 分组；可检索关联词及原稿拼写。空字母不人为补词。')+'</p></header>'+
    '<form class="legacy-search" role="search"><label for="legacy-query">'+copy('Search English, French or Chinese','搜索英语、法语或中文','Rechercher')+'</label><input type="search" id="legacy-query" autocomplete="off" aria-controls="legacy-groups"><button type="reset">'+copy('Clear','清除','Effacer')+'</button></form>'+
    '<p data-legacy-empty hidden role="status">'+copy('No matching notes.','没有匹配的笔记。','Aucun résultat.')+'</p>'+
    '<nav class="legacy-alphabet" aria-label="A–Z">'+[...alpha].map(l=>letters.includes(l)?'<a data-legacy-letter="'+l+'" href="#legacy-'+l+'">'+l+'</a>':'<span aria-disabled="true">'+l+'</span>').join('')+'</nav>'+
    '<div id="legacy-groups">'+letters.map(l=>'<section class="legacy-group" data-legacy-group="'+l+'"><h2 id="legacy-'+l+'" tabindex="-1">'+l+'</h2>'+rows.filter(r=>r.letter===l).map(card).join('')+'</section>').join('')+'</div>'+(!legacy ? modelSection() : '<p>'+link(other+'#set-to-set','Explore three research models and cultural classification','查看三个研究模型与文化分类')+'</p>')+
    '<section><p>'+link('protocol/protocol.mapping-framework.html','Discovery / Creation / Transformation','发现 / 创造 / 转换')+' · '+link('hypothesis-lab.html','Hypothesis Lab','假说实验室')+' · '+link('translation-protocol.html','UTP Lab','翻译评测实验室')+'</p></section></article>';
}
export function integrateLanguageBook2(name, html) {
  if (!languageBook2Files.includes(name)) return html;
  if (!html.includes('<!-- language book 2 -->')) throw Error('Language Book 2 template missing marker');
  return html.replace('<!-- language book 2 -->',()=>renderLanguageBook2(name));
}
