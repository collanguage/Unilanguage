import {readFileSync} from 'node:fs';
import {findLegacyResearchOverlap} from './legacy-research-overlap.mjs';
const archivedDrafts=JSON.parse(readFileSync(new URL('../data/legacy-research.v1.json',import.meta.url),'utf8')).entries;

// This supplementary source is deliberately independent of the frozen Language Book,
// production candidate, experiment, and old-site archive datasets.
const sources = {
  faire: ['TLFi · faire (etymology)', 'https://www.cnrtl.fr/etymologie/faire'],
  arriver: ['TLFi · arriver (etymology)', 'https://www.cnrtl.fr/etymologie/arriver'],
  connaitre: ['TLFi · connaître (definition and etymology)', 'https://www.cnrtl.fr/definition/conna%C3%AEtre'],
  reconnaissance: ['TLFi · reconnaissance', 'https://www.cnrtl.fr/definition/reconnaissance'],
  montrer: ['TLFi · montrer (etymology)', 'https://www.cnrtl.fr/etymologie/montrer'],
  moniteur: ['TLFi · moniteur (etymology)', 'https://www.cnrtl.fr/etymologie/moniteur'],
  eviter: ['TLFi · éviter / évitable', 'https://www.cnrtl.fr/definition/%C3%A9viter'],
  foulee: ['TLFi · foulée', 'https://www.cnrtl.fr/definition/foul%C3%A9e'],
  succomber: ['TLFi · succomber', 'https://www.cnrtl.fr/definition/succomber'],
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
export const languageBook4Files = ['legacy-language-book-4.html','language-book-4-analysis.html'];
export const languageBook4Notes = readFileSync(new URL('../data/language-book-4-notes.tsv',import.meta.url),'utf8')
  .split(/\r?\n/).filter(line => line && !line.startsWith('#')).map((line, index) => {
    const pieces = line.split('|');
    if (pieces.length !== 10) throw Error('Language Book 4 source row ' + (index + 1) + ' has wrong field count');
    const [head, related, en, zh, note, analysisEn, analysisZh, track, refs, existing] = pieces;
    if (![head, related, en, zh, note, analysisEn, analysisZh].every(Boolean) || !category[track] || !alpha.includes(letter(head)))
      throw Error('Invalid Language Book 4 source row ' + (index + 1));
    const keys = refs ? refs.split(',') : [];
    if (keys.some(key => !sources[key]) || (existing && !/^[a-z0-9-]+$/.test(existing))) throw Error('Invalid source reference');
    return {id:'lb4-' + id(head), head, related, en, zh, note, analysisEn, analysisZh, track, refs:keys, existing, letter:letter(head)};
  }).sort((a,b) => plain(a.head).localeCompare(plain(b.head),'en'));
if (new Set(languageBook4Notes.map(row=>row.id)).size !== languageBook4Notes.length) throw Error('Duplicate Language Book 4 ID');

const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const copy = (en, zh, fr) => '<span data-reader-text><span lang="en">'+esc(en)+'</span><span class="reader-separator" aria-hidden="true"> · </span><span lang="zh-Hans">'+esc(zh)+'</span>'+(fr?'<span class="reader-separator" aria-hidden="true"> · </span><span lang="fr">'+esc(fr)+'</span>':'')+'</span>';
const p = (en, zh) => '<p lang="en" data-reader-copy>'+esc(en)+'</p><p lang="zh-Hans" data-reader-copy>'+esc(zh)+'</p>';
const link = (path,en,zh,fr) => '<a href="'+esc(path)+'">'+copy(en,zh,fr)+'</a>';
const sourceName = 'Jinkai Liu · 刘金凯';
const sourceBoundary = ['Source: Language Book 4 notes supplied by Jinkai Liu on 2026-12-16. Editorial condensations preserve research associations and uncertain spellings; repeated passages were consolidated. Long mixed-source spiritual commentary and non-lexical personal remarks are not republished. This is a supplemental working volume, not a migration of the historical site.',
  '来源：刘金凯于 2026-12-16 提供的《语言书4》笔记。编辑整理保留研究联想与待核拼写，合并重复；长段混合来源宗教解说及非词汇个人随笔不转载。本卷是增补工作卷，并非旧站来源记录迁移。'];
const evidenceBoundary = ['All cross-language mappings remain unreviewed, historical common origin is not claimed, and no experiment or independent Chinese dictionary verification has been completed. A few French lexical points have traceable TLFi references; all other glosses and analyses are provisional. Neither the status nor counts of formal entries, archive records, and experiments are changed.',
  '全部跨语映射尚未审核，不主张历史同源；未完成独立中文辞书核验或实验。少量法语词义/词源点已附 TLFi 可追溯来源，其他释义与分析均为待核初稿。本卷不改变正式词条、历史存档或实验的状态与计数。'];
export function renderLanguageBook4(name) {
  const legacy = name === languageBook4Files[0];
  if (!languageBook4Files.includes(name)) throw Error('Unknown Language Book 4 view');
  const other = languageBook4Files[legacy ? 1 : 0];
  const rows = languageBook4Notes;
  const letters = [...alpha].filter(l=>rows.some(r=>r.letter===l));
  const title = legacy ? copy('Language Book 4 · Concise reading','语言书4 · 简洁阅读','Livre des langues 4 · Lecture concise') :
    copy('Language Book 4 · Research analysis','语言书4 · 词汇与语义研究分析','Livre des langues 4 · Analyse des recherches');
  const card = r => {
    const target = other + '#' + r.id;
    const match = search([r.head,r.related,r.en,r.zh,r.note,r.analysisEn,r.analysisZh].join(' ') + ' ' + plain(r.head) + ' ' + plain(r.related));
    const archiveLinks=archivedDrafts.filter(e=>findLegacyResearchOverlap(e.word,[r]).length).map(e=>'<p>'+link('book.html#legacy-research-'+e.word,'Related archived original research: '+e.word,'相关旧站原文研究：'+e.word)+' · '+copy('Same association, not independent evidence','同一关联，不作独立证据')+'</p>').join('');
    const identity = '<h3 id="'+r.id+'" tabindex="-1">'+esc(r.head)+'</h3><p class="legacy-credit">'+esc(sourceName)+' · '+copy('Unreviewed research note','未审核研究笔记','Note non vérifiée')+'</p>';
    const titleLine = '<p>'+copy(r.en,r.zh)+'</p>';
    const related = '<p class="small">'+copy('Recorded related forms / search aliases','关联词形 / 检索别名','Formes associées')+'：<span data-reader-original-copy>'+esc(r.related)+'</span></p>';
    const note = '<p class="legacy-short" lang="zh-Hans" data-reader-original-copy>'+esc(r.note)+'</p>';
    const evid = r.refs.length ? '<p>'+copy('Specific French lexical point checked (2026-12-16)','特定法语词义/词源已核查（2026-12-16）')+' · '+r.refs.map(key=>'<a href="'+esc(sources[key][1])+'">'+esc(sources[key][0])+'</a>').join(' · ')+'</p>' : '<p class="small">'+copy('Dictionary/etymology review pending','辞书/词源待核','Sources à vérifier')+'</p>';
    const existing = r.existing ? '<p>'+link('words/'+r.existing+'.html','Related existing Language Book entry (separate evidence)','相关既有语言书词条（证据独立）','Entrée existante distincte')+'</p>' : '';
    return '<article class="legacy-card" data-legacy-search="'+esc(match)+'">'+identity+titleLine+archiveLinks+
      (legacy ? note+related+'<p>'+link(target,'Read separate analysis','查看独立语言书分析','Voir l’analyse')+'</p>' :
      '<p class="boundary">'+copy(...category[r.track])+' · '+copy('Candidate / draft; historical relation not claimed','候选/初稿；不主张历史同源')+'</p>'+related+
       '<h4>'+copy('Mapping justification / limitation','映射依据与限制','Justification et limites')+'</h4>'+p(r.analysisEn,r.analysisZh)+evid+
       '<details><summary>'+copy('Author’s condensed note (original language)','刘金凯原稿整理摘要（原语种）','Note condensée de l’auteur')+'</summary>'+note+'</details><p>'+link(target,'Back to concise reading','返回对应简洁阅读','Retour à la lecture concise')+'</p>'+existing)+'</article>';
  };
  return '<article class="legacy-vocabulary" data-legacy-vocabulary><header><p>'+link('legacy-vocabulary.html','Jinkai Liu’s vocabulary archive','刘金凯旧版简洁阅读','Archives de Jinkai Liu')+' · '+link('book.html','Language Book Explorer','语言书浏览器','Explorateur')+'</p><h1>'+title+'</h1><p>'+esc(sourceName)+' · '+copy(rows.length+' indexed research groups',rows.length+' 组研究记录')+'</p>'+
    p(...sourceBoundary)+p(...evidenceBoundary)+'<p>'+link(other,legacy?'Open the separate research analysis':'Open the concise author reading',legacy?'打开独立语言书分析':'打开刘金凯简洁阅读')+'</p>'+
    '<p>'+copy('Grouped by the normalized primary form; related forms and original spellings are searchable. Empty letters are not populated artificially.','按规范主词形 A–Z 分组；可检索关联词及原稿拼写。空字母不人为补词。')+'</p></header>'+
    '<form class="legacy-search" role="search"><label for="legacy-query">'+copy('Search English, French or Chinese','搜索英语、法语或中文','Rechercher')+'</label><input type="search" id="legacy-query" autocomplete="off" aria-controls="legacy-groups"><button type="reset">'+copy('Clear','清除','Effacer')+'</button></form>'+
    '<p data-legacy-empty hidden role="status">'+copy('No matching notes.','没有匹配的笔记。','Aucun résultat.')+'</p>'+
    '<nav class="legacy-alphabet" aria-label="A–Z">'+[...alpha].map(l=>letters.includes(l)?'<a data-legacy-letter="'+l+'" href="#legacy-'+l+'">'+l+'</a>':'<span aria-disabled="true">'+l+'</span>').join('')+'</nav>'+
    '<div id="legacy-groups">'+letters.map(l=>'<section class="legacy-group" data-legacy-group="'+l+'"><h2 id="legacy-'+l+'" tabindex="-1">'+l+'</h2>'+rows.filter(r=>r.letter===l).map(card).join('')+'</section>').join('')+'</div>'+
    '<section><p>'+link('protocol/protocol.mapping-framework.html','Discovery / Creation / Transformation','发现 / 创造 / 转换')+' · '+link('hypothesis-lab.html','Hypothesis Lab','假说实验室')+' · '+link('translation-protocol.html','UTP Lab','翻译评测实验室')+'</p></section></article>';
}
export function integrateLanguageBook4(name, html) {
  if (!languageBook4Files.includes(name)) return html;
  if (!html.includes('<!-- language book 4 -->')) throw Error('Language Book 4 template missing marker');
  return html.replace('<!-- language book 4 -->',()=>renderLanguageBook4(name));
}
