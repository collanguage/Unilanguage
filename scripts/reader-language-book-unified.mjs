import {renderArchiveMapping} from './reader-author-mapping.mjs';
import {languageBook1Notes,renderLanguageBook1} from './reader-language-book-1.mjs';
import {languageBook2Notes,renderLanguageBook2} from './reader-language-book-2.mjs';
import {languageBook3Vocabulary,renderLanguageBook3Vocabulary} from './reader-language-book-3-vocabulary.mjs';
import {languageBook4Notes,renderLanguageBook4} from './reader-language-book-4.mjs';

import {archiveRecords,archivePages,archiveManifest} from './reader-legacy-archive.mjs';

const page='legacy-language-book.html';
const marker='<!-- unified language book -->';
const alpha='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const plain=s=>s.normalize('NFKD').replace(/\p{M}/gu,'').replace(/œ/gi,'oe').replace(/æ/gi,'ae').toLowerCase();
export const headwordKey=s=>s.normalize('NFC').trim().replace(/\s+/gu,' ').toLowerCase();
const sortKey=s=>plain(s).replace(/^[\s-]+/u,'');
const letterFor=s=>/^[a-z]/.test(sortKey(s))?sortKey(s)[0].toUpperCase():'#';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const copy=(en,zh,fr)=>'<span data-reader-text><span lang="en">'+esc(en)+'</span><span class="reader-separator" aria-hidden="true"> · </span><span lang="zh-Hans">'+esc(zh)+'</span><span class="reader-separator" aria-hidden="true"> · </span><span lang="fr">'+esc(fr)+'</span></span>';
const link=(href,en,zh,fr)=>'<a href="'+esc(href)+'">'+copy(en,zh,fr)+'</a>';

// Reuse the existing public concise cards; no private source, new claim or data migration.
// Fail closed if a source renderer stops providing one card for each public record.
const volumes=[
 [1,languageBook1Notes,renderLanguageBook1('legacy-language-book-1.html')],
 [2,languageBook2Notes,renderLanguageBook2('legacy-language-book-2.html')],
 [3,languageBook3Vocabulary,renderLanguageBook3Vocabulary()],
 [4,languageBook4Notes,renderLanguageBook4('legacy-language-book-4.html')]
];
export const unifiedRows=volumes.flatMap(([volume,rows,html])=>{
 const cards=[...html.matchAll(/<article class="legacy-card" data-legacy-search="[\s\S]*?<\/article>/g)].map(m=>m[0]);
 const byId=new Map(cards.map(card=>[card.match(/<h3 id="([^"]+)"/)?.[1],card]));
 if(cards.length!==rows.length || byId.size!==rows.length) throw Error('Incomplete public cards for volume '+volume);
 return rows.map(row=>{
  const original=byId.get(row.id);
  const letter=letterFor(row.head);
  if(!original || !alpha.includes(letter)) throw Error('Unindexed public record '+row.id);
  const source=link('legacy-language-book-'+volume+'.html#'+row.id,'Source: Language Book '+volume,'来源：语言书'+volume,'Source : volume '+volume);
  const analysis=volume===3?'':'<details><summary>'+copy('Editorial analysis','编辑分析','Analyse éditoriale')+'</summary><p lang="en" data-reader-copy>'+esc(row.analysisEn)+'</p><p lang="zh-Hans" data-reader-copy>'+esc(row.analysisZh)+'</p></details>';
  const status=volume===3?' · '+copy('Dictionary review pending','辞书核验待完成','Vérification lexicographique à faire'):'';
  return {volume,id:row.id,head:row.head,letter,card:original.replace('</article>',analysis+'<p class="small">'+source+status+'</p></article>')};
 });
}).sort((a,b)=>plain(a.head).localeCompare(plain(b.head),'en')||a.head.normalize('NFC').toLowerCase().localeCompare(b.head.normalize('NFC').toLowerCase(),'en')||a.volume-b.volume);
if(new Set(unifiedRows.map(r=>r.id)).size!==unifiedRows.length) throw Error('Duplicate public source identity');

// Archive and supplement records remain separate sources. Only the reading headword is merged.
const archiveTargets=new Map(archivePages.flatMap(p=>p.entries.map(e=>[e.id,p.name+'#legacy-entry-'+e.id])));
export const historicalRows=archiveRecords.map(e=>{
 const target=archiveTargets.get(e.id);
 if(!target)throw Error('Missing archive destination '+e.id);
 const id='legacy-entry-'+e.id;
 const status=e.decision==='quotation-held'?copy('Third-party text withheld','外部转载正文暂不复制','Texte tiers non reproduit'):
  e.pending.length?copy('Original pending / empty','原稿待核或正文为空','Original en attente ou vide'):
  e.decision==='author-excerpt'?copy('Author excerpt · unverified','作者摘录 · 未经验证','Extrait de l’auteur · non vérifié'):
  copy('Early author note · unverified','作者早期探索 · 未经验证','Note ancienne · non vérifiée');
 const card='<div class="legacy-source" id="'+esc(id)+'"><p class="legacy-credit">'+copy('Historical archive','历史原稿','Archive historique')+' · '+status+'</p>'+
  renderArchiveMapping(e)+
  '<p>'+link(target,'Read original note and research limits','查看原文及研究说明','Lire la note et ses limites')+
  (e.research_page?' · '+link(e.research_page,'Separate research entry and evidence','独立研究词条与证据','Entrée de recherche et preuves'):'')+'</p></div>';
 return {volume:0,id,head:e.word,letter:letterFor(e.word),search:esc([e.word,e.original_title,e.original_text].join(' ').normalize('NFKC').toLocaleLowerCase()),card,target};
});
const sources=[...historicalRows,...unifiedRows.map(row=>{
 const match=row.card.match(/^<article class="legacy-card" data-legacy-search="([^"]*)"><h3 id="([^"]+)"[^>]*>[\s\S]*?<\/h3>([\s\S]*)<\/article>$/);
 if(!match||match[2]!==row.id)throw Error('Cannot consolidate source '+row.id);
 return {...row,search:match[1],card:'<div class="legacy-source" id="'+esc(row.id)+'">'+match[3]+'</div>'};
})];
if(new Set(sources.map(r=>r.id)).size!==sources.length)throw Error('Duplicate merged source identity');
const grouped=new Map();
for(const source of sources){
 const key=headwordKey(source.head);
 if(!key)throw Error('Empty headword '+source.id);
 if(!grouped.has(key))grouped.set(key,{key,head:source.head,letter:letterFor(key),sources:[]});
 grouped.get(key).sources.push(source);
}
export const mergedGroups=[...grouped.values()].sort((a,b)=>sortKey(a.key).localeCompare(sortKey(b.key),'en')||a.key.localeCompare(b.key,'en'));
export const mergedStats={sources:sources.length,historical:historicalRows.length,supplement:unifiedRows.length,headwords:mergedGroups.length,repeated:mergedGroups.filter(g=>g.sources.length>1).length};
const renderGroup=g=>'<article class="legacy-card" data-legacy-search="'+g.sources.map(r=>r.search).join(' ')+'"><h3 id="word-'+Buffer.from(g.key).toString('hex')+'" tabindex="-1">'+esc(g.head)+'</h3>'+
 (g.sources.length>1?'<p class="small">'+copy(g.sources.length+' source records',g.sources.length+' 条来源记录',g.sources.length+' notices sources')+'</p>':'')+
 g.sources.map((r,i)=> (i?'<hr>':'')+r.card).join('')+'</article>';

export function renderUnifiedLanguageBook(){
 const letters=[...alpha,'#'].filter(l=>mergedGroups.some(r=>r.letter===l));
 const volumeLinks=volumes.map(([n])=>'<p>'+link('legacy-language-book-'+n+'.html','Language Book '+n,'语言书'+n,'Volume '+n)+(n===3?'':' · '+link('language-book-'+n+'-analysis.html','Research analysis','研究分析','Analyse'))+'</p>').join('');
 const n=mergedStats;
 return '<article class="legacy-vocabulary" data-legacy-vocabulary><header><p>'+link('collanguage.html','Jinkai Liu’s Vocabulary','刘金凯词汇','Vocabulaire de Jinkai Liu')+' · '+link('book.html','Language Book Explorer','语言书浏览器','Explorateur')+'</p>'+
 '<h1>'+copy('Language Book · A–Z concise reading','语言书 · A–Z 简洁阅读','Livre des langues · Lecture A–Z')+'</h1>'+
 '<p>Jinkai Liu · 刘金凯 · '+copy(n.headwords+' headword groups · '+n.sources+' source records',n.headwords+' 个合并词头 · '+n.sources+' 条/组来源记录',n.headwords+' mots-vedettes · '+n.sources+' notices sources')+'</p>'+
 '<p>'+copy('Historical archive '+n.historical+' + volumes 1–4 '+n.supplement+'; '+n.repeated+' headwords have multiple sources.','历史原稿 '+n.historical+' + 语言书1–4 '+n.supplement+'；'+n.repeated+' 个词头含多个来源。','Archives '+n.historical+' + volumes 1–4 '+n.supplement+' ; '+n.repeated+' mots-vedettes à sources multiples.')+'</p>'+
 '<p class="boundary">'+copy('Exact normalized headwords are grouped; accents and different spellings are retained separately. Each source keeps its own explanation, research link and evidence status. The archive is unverified; '+archiveManifest.pending_reasons['empty-original-body']+' original bodies were empty and '+archiveManifest.pending_reasons['quotation-source-review']+' third-party texts remain withheld. This is not a count of independently reviewed entries.','相同规范词头合并；重音及不同拼写仍分开。各来源保留自己的解释、研究链接和证据状态。旧稿未经核验：'+archiveManifest.pending_reasons['empty-original-body']+' 条正文原本为空，'+archiveManifest.pending_reasons['quotation-source-review']+' 条外部转载暂不复制。这不是正式审核词条数量。','Les mots-vedettes identiques normalisés sont regroupés ; les accents et graphies distinctes restent séparés. Chaque source garde son explication et ses preuves. Archives non vérifiées : '+archiveManifest.pending_reasons['empty-original-body']+' textes vides et '+archiveManifest.pending_reasons['quotation-source-review']+' textes tiers exclus. Ce total ne compte pas les entrées validées.')+'</p>'+
 '<p>'+copy('Author proposals are displayed separately from ordinary meanings. Existing notes are condensations; unrecovered originals and automatic archive excerpts still require individual review.','共通语言对应与常规词义分列。既有笔记为整理摘要；未恢复原稿及自动提取的旧稿片段仍需逐条复核。','Les propositions sont distinctes des sens usuels. Les résumés et extraits restent à vérifier.')+'</p><details><summary>'+copy('Original volumes and research analysis','原分卷及研究分析','Volumes et analyses')+'</summary><p>'+link('legacy-vocabulary-index.html','Historical archive (original source index)','历史原稿（独立来源索引）','Archives historiques')+' · '+link('legacy-library.html','Historical articles','旧站文章','Articles historiques')+'</p>'+volumeLinks+'</details></header>'+
 '<form class="legacy-search" role="search"><label for="legacy-query">'+copy('Search English, French or Chinese','搜索英语、法语或中文','Rechercher en anglais, français ou chinois')+'</label><input type="search" id="legacy-query" autocomplete="off" aria-controls="legacy-groups"><button type="reset">'+copy('Clear','清除','Effacer')+'</button></form>'+
 '<p data-legacy-empty hidden role="status">'+copy('No matching records.','没有匹配的记录。','Aucun résultat.')+'</p>'+
 '<nav class="legacy-alphabet" aria-label="A–Z">'+[...alpha,...(letters.includes('#')?['#']:[])].map(l=>letters.includes(l)?'<a data-legacy-letter="'+l+'" href="#legacy-'+(l==='#'?'other':l)+'">'+l+'</a>':'<span aria-disabled="true">'+l+'</span>').join('')+'</nav>'+
 '<div id="legacy-groups">'+letters.map(l=>'<section class="legacy-group" data-legacy-group="'+l+'"><h2 id="legacy-'+(l==='#'?'other':l)+'" tabindex="-1">'+l+'</h2>'+mergedGroups.filter(r=>r.letter===l).map(renderGroup).join('')+'</section>').join('')+'</div></article>';
}
export function integrateUnifiedLanguageBook(name,html){
 if(name!==page)return html;
 if(!html.includes(marker))throw Error('Unified Language Book template missing marker');
 return html.replace(marker,()=>renderUnifiedLanguageBook());
}
