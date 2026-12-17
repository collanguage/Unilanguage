import {readFileSync} from 'node:fs';

// This supplementary source is deliberately independent of the frozen Language Book,
// production candidate, experiment, and old-site archive datasets.
const sources = {
  ceder: ['TLFi · céder (etymology)', 'https://www.cnrtl.fr/etymologie/c%C3%A9der'],
  composer: ['TLFi · composer (etymology)', 'https://www.cnrtl.fr/definition/COMPOSER'],
  diagnostic: ['TLFi · diagnostic (etymology)', 'https://www.cnrtl.fr/etymologie/diagnostic'],
  diagnostique: ['TLFi · diagnostique (etymology)', 'https://www.cnrtl.fr/etymologie/diagnostique'],
  effectuer: ['TLFi · effectuer (etymology)', 'https://www.cnrtl.fr/etymologie/effectuer'],
  ignition: ['TLFi · ignition (etymology)', 'https://www.cnrtl.fr/etymologie/ignition'],
  parfaire: ['TLFi · parfaire (etymology)', 'https://www.cnrtl.fr/etymologie/parfaire'],
  potable: ['TLFi · potable (etymology)', 'https://www.cnrtl.fr/etymologie/potable'],
  procureur: ['TLFi · procureur (etymology)', 'https://www.cnrtl.fr/etymologie/procureur'],
  signe: ['TLFi · signe (etymology)', 'https://www.cnrtl.fr/etymologie/signe'],
  spectacle: ['TLFi · spectacle (etymology)', 'https://www.cnrtl.fr/etymologie/spectacle'],
  voir: ['TLFi · voir (etymology)', 'https://www.cnrtl.fr/etymologie/voir'],
};
const category = {
  P: ['Phonetic–semantic candidate · unrated', '语音—语义候选 · 未定级'],
  S: ['Semantic/cognitive candidate · provisional C', '语义/认知候选 · 暂拟 C'],
  M: ['Morphology and etymology review · unrated', '构词及词源核对 · 未定级'],
  Q: ['Lexical correction or contrast · unrated', '词义/拼写更正或反例 · 未定级'],
  G: ['Grammar comparison · unrated', '语法比较 · 未定级'],
  D: ['Creative/cultural association · provisional D', '创造/文化关联 · 暂拟 D'],
  T: ['Transformation proposal · provisional D', '转换提案 · 暂拟 D'],
};
const plain = text => text.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase();
const search = text => text.normalize('NFKC').toLocaleLowerCase();
const id = text => plain(text).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const letter = text => plain(text)[0].toUpperCase();
export const languageBook3Files = ['legacy-language-book-3.html','language-book-3-analysis.html'];
export const languageBook3Notes = readFileSync(new URL('../data/language-book-3-notes.tsv',import.meta.url),'utf8')
  .split(/\r?\n/).filter(line => line && !line.startsWith('#')).map((line, index) => {
    const pieces = line.split('|');
    if (pieces.length !== 11) throw Error('Language Book 3 source row ' + (index + 1) + ' has wrong field count');
    const [head, related, en, zh, note, analysisEn, analysisZh, track, refs, existing, creative] = pieces;
    if (![head, related, en, zh, note, analysisEn, analysisZh].every(Boolean) || !category[track] || !alpha.includes(letter(head)))
      throw Error('Invalid Language Book 3 source row ' + (index + 1));
    const keys = refs ? refs.split(',') : [];
    if ((creative && track !== 'D') || keys.some(key => !sources[key]) || (existing && !/^[a-z0-9-]+$/.test(existing))) throw Error('Invalid source reference');
    return {id:'lb3-' + id(head), head, related, en, zh, note, analysisEn, analysisZh, track, refs:keys, existing, creative, letter:letter(head)};
  }).sort((a,b) => plain(a.head).localeCompare(plain(b.head),'en'));
if (new Set(languageBook3Notes.map(row=>row.id)).size !== languageBook3Notes.length) throw Error('Duplicate Language Book 3 ID');

const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const copy = (en, zh, fr) => '<span data-reader-text><span lang="en">'+esc(en)+'</span><span class="reader-separator" aria-hidden="true"> · </span><span lang="zh-Hans">'+esc(zh)+'</span>'+(fr?'<span class="reader-separator" aria-hidden="true"> · </span><span lang="fr">'+esc(fr)+'</span>':'')+'</span>';
const p = (en, zh) => '<p lang="en" data-reader-copy>'+esc(en)+'</p><p lang="zh-Hans" data-reader-copy>'+esc(zh)+'</p>';
const link = (path,en,zh,fr) => '<a href="'+esc(path)+'">'+copy(en,zh,fr)+'</a>';
const sourceName = 'Jinkai Liu · 刘金凯';
const sourceBoundary = ['Source: Language Book 3 notes supplied by Jinkai Liu on 2026-12-17. Editorial condensations preserve research associations and uncertain spellings; repeated passages were consolidated. Long mixed-source spiritual commentary and non-lexical personal remarks are not republished. This is a supplemental working volume, not a migration of the historical site.',
  '来源：刘金凯于 2026-12-17 提供的《语言书3》笔记。编辑整理保留研究联想与待核拼写，合并重复；长段混合来源宗教解说及非词汇个人随笔不转载。本卷是增补工作卷，并非旧站来源记录迁移。'];
const evidenceBoundary = ['All cross-language mappings remain unreviewed, historical common origin is not claimed, and no experiment or independent Chinese dictionary verification has been completed. Selected French lexical points have traceable TLFi references (only for the named French headwords, not all aliases); all other glosses and analyses are provisional. Neither the status nor counts of formal entries, archive records, and experiments are changed.',
  '全部跨语映射尚未审核，不主张历史同源；未完成独立中文辞书核验或实验。部分法语词义/词源点已附 TLFi 可追溯来源（仅支持所列法语词条的特定说明，不覆盖全部关联词），其他释义与分析均为待核初稿。本卷不改变正式词条、历史存档或实验的状态与计数。'];
export function renderLanguageBook3(name) {
  const legacy = name === languageBook3Files[0];
  if (!languageBook3Files.includes(name)) throw Error('Unknown Language Book 3 view');
  const other = languageBook3Files[legacy ? 1 : 0];
  const rows = languageBook3Notes;
  const letters = [...alpha].filter(l=>rows.some(r=>r.letter===l));
  const title = legacy ? copy('Language Book 3 · Concise reading','语言书3 · 简洁阅读','Livre des langues 3 · Lecture concise') :
    copy('Language Book 3 · Research analysis','语言书3 · 词汇与语义研究分析','Livre des langues 3 · Analyse des recherches');
  const card = r => {
    const target = other + '#' + r.id;
    const match = search([r.head,r.related,r.en,r.zh,r.note,r.analysisEn,r.analysisZh,r.creative].join(' ') + ' ' + plain(r.head) + ' ' + plain(r.related));
    const identity = '<h3 id="'+r.id+'" tabindex="-1">'+esc(r.head)+'</h3><p class="legacy-credit">'+esc(sourceName)+' · '+copy('Unreviewed research note','未审核研究笔记','Note non vérifiée')+'</p>';
    const titleLine = '<p>'+copy(r.en,r.zh)+'</p>';
    const creative = r.creative ? '<p class="boundary" data-lb3-creative>'+copy('Future creative Hanzi rendering by Jinkai Liu — not standard translation or etymology (provisional D)','刘金凯面向未来的创造性汉字转写 — 非现行译法或历史词源（暂拟 D）')+'：<strong lang="zh-Hans" data-reader-original-copy>'+esc(r.creative)+'</strong></p>' : '';
    const related = '<p class="small">'+copy('Related forms / search aliases (including recorded spellings and editorial equivalents)','关联词形 / 检索别名（含原稿拼写与编辑补充）','Formes associées')+'：<span data-reader-original-copy>'+esc(r.related)+'</span></p>';
    const note = '<p class="legacy-short" lang="zh-Hans" data-reader-original-copy>'+esc(r.note)+'</p>';
    const evid = r.refs.length ? '<p>'+copy('Specific French lexical point checked (2026-12-17)','特定法语词义/词源已核查（2026-12-17）')+' · '+r.refs.map(key=>'<a href="'+esc(sources[key][1])+'">'+esc(sources[key][0])+'</a>').join(' · ')+'</p>' : '<p class="small">'+copy('Dictionary/etymology review pending','辞书/词源待核','Sources à vérifier')+'</p>';
    const existing = r.existing ? '<p>'+link('words/'+r.existing+'.html','Related existing Language Book entry (separate evidence)','相关既有语言书词条（证据独立）','Entrée existante distincte')+'</p>' : '';
    return '<article class="legacy-card" data-legacy-search="'+esc(match)+'">'+identity+titleLine+creative+
      (legacy ? note+related+'<p>'+link(target,'Read separate analysis','查看独立语言书分析','Voir l’analyse')+'</p>' :
      '<p class="boundary">'+copy(...category[r.track])+' · '+copy('Candidate / draft; historical relation not claimed','候选/初稿；不主张历史同源')+'</p>'+related+
       '<h4>'+copy('Mapping justification / limitation','映射依据与限制','Justification et limites')+'</h4>'+p(r.analysisEn,r.analysisZh)+evid+
       '<details><summary>'+copy('Author’s condensed note (original language)','刘金凯原稿整理摘要（原语种）','Note condensée de l’auteur')+'</summary>'+note+'</details><p>'+link(target,'Back to concise reading','返回对应简洁阅读','Retour à la lecture concise')+'</p>'+existing)+'</article>';
  };
  return '<article class="legacy-vocabulary" data-legacy-vocabulary><header><p>'+link('legacy-vocabulary.html','Jinkai Liu’s vocabulary archive','刘金凯旧版简洁阅读','Archives de Jinkai Liu')+' · '+link('book.html','Language Book Explorer','语言书浏览器','Explorateur')+'</p><h1>'+title+'</h1><p>'+esc(sourceName)+' · '+copy(rows.length+' indexed research groups',rows.length+' 组研究记录')+'</p>'+
    p(...sourceBoundary)+p(...evidenceBoundary)+p('Future common-language writing: use Hanzi as an experimental way to re-express sound, meaning, morphology and cultural imagery across languages. Creative renderings preserve their author and remain separate from standard translation. No present-day language is replaced.','未来共通语言书写：用汉字实验性地重新表达不同语言的声音、词义、构词和文化意象。创造性转写保留作者身份并与现行翻译分离，不替代任何当代语言。')+'<p>'+link(other,legacy?'Open the separate research analysis':'Open the concise author reading',legacy?'打开独立语言书分析':'打开刘金凯简洁阅读')+'</p>'+
    '<p>'+copy('Grouped by the normalized primary form; related forms and original spellings are searchable. Empty letters are not populated artificially.','按规范主词形 A–Z 分组；可检索关联词及原稿拼写。空字母不人为补词。')+'</p><p>'+link('#lb3-consciousness','Consciousness and language','意识与语言')+' · '+link('#lb3-at','Time and space','时间与空间')+' · '+link('#lb3-yijing','Yijing classification','八卦分类')+' · '+link('#lb3-information','Information and coding','信息与编码')+' · '+link('#lb3-perform','Creative Hanzi examples','创造性汉字示例')+'</p></header>'+
    '<form class="legacy-search" role="search"><label for="legacy-query">'+copy('Search English, French or Chinese','搜索英语、法语或中文','Rechercher')+'</label><input type="search" id="legacy-query" autocomplete="off" aria-controls="legacy-groups"><button type="reset">'+copy('Clear','清除','Effacer')+'</button></form>'+
    '<p data-legacy-empty hidden role="status">'+copy('No matching notes.','没有匹配的笔记。','Aucun résultat.')+'</p>'+
    '<nav class="legacy-alphabet" aria-label="A–Z">'+[...alpha].map(l=>letters.includes(l)?'<a data-legacy-letter="'+l+'" href="#legacy-'+l+'">'+l+'</a>':'<span aria-disabled="true">'+l+'</span>').join('')+'</nav>'+
    '<div id="legacy-groups">'+letters.map(l=>'<section class="legacy-group" data-legacy-group="'+l+'"><h2 id="legacy-'+l+'" tabindex="-1">'+l+'</h2>'+rows.filter(r=>r.letter===l).map(card).join('')+'</section>').join('')+'</div>'+
    '<section><p>'+link('protocol/protocol.mapping-framework.html','Discovery / Creation / Transformation','发现 / 创造 / 转换')+' · '+link('hypothesis-lab.html','Hypothesis Lab','假说实验室')+' · '+link('translation-protocol.html','UTP Lab','翻译评测实验室')+'</p></section></article>';
}
export function integrateLanguageBook3(name, html) {
  if (!languageBook3Files.includes(name)) return html;
  if (!html.includes('<!-- language book 3 -->')) throw Error('Language Book 3 template missing marker');
  return html.replace('<!-- language book 3 -->',()=>renderLanguageBook3(name));
}
