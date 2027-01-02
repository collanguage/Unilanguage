import {readFileSync} from 'node:fs';
import {historicalTibetanGloss,historicalYiEvidence} from './reader-script-locales.mjs';
import {volumeYiEvidence,renderVolumeYiEvidence} from './reader-yi-volume-glosses.mjs';
import {renderArchiveMapping,archiveLexicalCues,archiveRecoveredCues,book3GroupsFor,book1Original,recoveredBook3} from './reader-author-mapping.mjs';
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
const copy=(en,zh,fr)=>'<span data-reader-text'+(fr?' data-reader-has-fr':'')+'><span lang="en">'+esc(en)+'</span><span class="reader-separator" aria-hidden="true"> · </span><span lang="zh-Hans">'+esc(zh)+'</span>'+(fr?'<span lang="fr" data-reader-fr-copy>'+esc(fr)+'</span>':'')+'</span>';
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
  return {volume,id:row.id,head:row.head,letter,volumeYiEvidence:volumeYiEvidence(volume,row),summary:[row.en,row.zh,row.fr].filter(Boolean).join(' · '),summaryEn:row.en,summaryZh:row.zh,summaryFr:row.fr,proposal:volume===3?[...book3GroupsFor(row.head).map(g=>g.proposal),recoveredBook3[row.head]?.proposal].filter(Boolean).join('；'):[volume===1?book1Original[row.head]:row.note,volume===2&&row.head==='aboutissement'?'boutis ↔ 被子':'',row.related].filter(Boolean).join('；'),card:original.replace('</article>',analysis+'<p class="small">'+source+status+'</p></article>')};
 });
}).sort((a,b)=>plain(a.head).localeCompare(plain(b.head),'en')||a.head.normalize('NFC').toLowerCase().localeCompare(b.head.normalize('NFC').toLowerCase(),'en')||a.volume-b.volume);
if(new Set(unifiedRows.map(r=>r.id)).size!==unifiedRows.length) throw Error('Duplicate public source identity');

// Archive and supplement records remain separate sources. Only the reading headword is merged.
const historicalGlossMarkup=gloss=>gloss?'<p hidden data-reader-historical-bo class="small"><span lang="bo">ཚིག་དོན་གྱི་འགྱུར་ཟིན། (ཞིབ་བཤེར་མ་བྱས་པ།) · '+esc(gloss)+'</span></p>':'';
const historicalYiMarkup=evidence=>evidence?'<p hidden data-reader-historical-ii class="small"><span lang="zh-Hans">四川彝文词义（有来源，待母语者审校）</span> · <span lang="ii">'+esc(evidence.text)+'</span> · <a href="'+esc(evidence.source)+'" lang="zh-Hans">词形来源</a> <span lang="en">'+esc(evidence.key)+(evidence.sourceDetail?' — '+esc(evidence.sourceDetail):'')+'</span></p>':'';
const archiveTargets=new Map(archivePages.flatMap(p=>p.entries.map(e=>[e.id,p.name+'#legacy-entry-'+e.id])));
export const historicalRows=archiveRecords.map(e=>{
 const target=archiveTargets.get(e.id);
 if(!target)throw Error('Missing archive destination '+e.id);
 const id='legacy-entry-'+e.id;
 const status=e.decision==='quotation-held'?copy('Third-party text withheld','外部转载正文暂不复制','Texte tiers non reproduit'):
  e.pending.length?copy('Original pending / empty','原稿待核或正文为空','Original en attente ou vide'):
  e.decision==='author-excerpt'?copy('Author excerpt · unverified','作者摘录 · 未经验证','Extrait de l’auteur · non vérifié'):
  copy('Early author note · unverified','作者早期探索 · 未经验证','Note ancienne · non vérifiée');
 const historicalGloss=historicalTibetanGloss(e),yiEvidence=historicalYiEvidence(e),historicalYi=yiEvidence?.text ?? null;
 const card='<div class="legacy-source" id="'+esc(id)+'"><p class="legacy-credit">'+copy('Historical archive','历史原稿','Archive historique')+' · '+status+'</p>'+
  historicalGlossMarkup(historicalGloss)+historicalYiMarkup(yiEvidence)+renderArchiveMapping(e)+
  '<p>'+link(target,'Read original note and research limits','查看原文及研究说明','Lire la note et ses limites')+
  (e.research_page?' · '+link(e.research_page,'Separate research entry and evidence','独立研究词条与证据','Entrée de recherche et preuves'):'')+'</p></div>';
 // Search only the already displayed word, title and lexical cues, never the complete archive body.
 const proposal=[...archiveLexicalCues(e),...new Set(archiveRecoveredCues(e).map(c=>c.quote))].join('；');
 return {volume:0,id,head:e.word,summary:e.original_title,historicalGloss,historicalYi,historicalYiEvidence:yiEvidence,proposal,letter:letterFor(e.word),search:esc([e.word,e.original_title,proposal].join(' ').normalize('NFKC').toLocaleLowerCase()),card,target};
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
// Editorial navigation taxonomy; it is not a review of historical relations.
const languageIndex=JSON.parse(readFileSync(new URL('../data/language-book-headword-languages.json',import.meta.url),'utf8')).headwords;
export const headwordLanguages=key=>Object.hasOwn(languageIndex,key)?languageIndex[key]:[];
if(Object.keys(languageIndex).length!==mergedGroups.length||mergedGroups.some(g=>!Object.hasOwn(languageIndex,g.key)||!Array.isArray(languageIndex[g.key])||languageIndex[g.key].some(l=>!['en','fr'].includes(l))))throw Error('Language navigation index incomplete');
export const languageCounts={en:0,fr:0,both:0,other:0};
for(const g of mergedGroups){
 const ls=headwordLanguages(g.key);
 for(const l of ls)languageCounts[l]++;
 if(ls.length===2)languageCounts.both++;
 if(!ls.length)languageCounts.other++;
}
export const languageBadge=ls=>'<span class="vocabulary-language-badge">'+(ls.length===2?copy('EN + FR · English / French','EN + FR · 英法同形','EN + FR · anglais / français'):ls[0]==='en'?copy('EN · English','EN · 英语','EN · anglais'):ls[0]==='fr'?copy('FR · French','FR · 法语','FR · français'):copy('Other / pending','其他／语种待核','Autre / à vérifier'))+'</span>';
export const languageAttributes=ls=>' data-vocab-languages="'+(ls.join(' ')||'other')+'"';
export const languageFilter=()=>'<fieldset class="vocabulary-language-filter" data-vocab-filter><legend>'+copy('Vocabulary language','词汇语种','Langue du vocabulaire')+'</legend>'+[['all','All','全部','Tout'],['en','English only','英语单列','Anglais seul'],['fr','French only','法语单列','Français seul'],['both','Shared EN/FR spellings','英法同形','Homographes EN/FR'],['other','Other / pending','其他或待核','Autres / à vérifier']].map(([value,en,zh,fr])=>'<label><input type="radio" name="vocab-language" value="'+value+'"'+(value==='all'?' checked':'')+'> '+copy(en,zh,fr)+'</label>').join('')+'</fieldset>';

const groupAnchor=g=>'word-'+Buffer.from(g.key).toString('hex');
const catalogLink=g=>'legacy-language-book.html#'+groupAnchor(g);
export function renderVocabularyCardCatalog(){
 const letters=[...alpha,'#'].filter(l=>mergedGroups.some(g=>g.letter===l));
 const card=g=>'<article class="card word-card" data-vocabulary-card="'+esc(g.key)+'" data-legacy-search="'+esc([g.head,...g.sources.flatMap(r=>[r.summary,r.proposal])].join(' ').normalize('NFKC').toLowerCase())+'"'+languageAttributes(headwordLanguages(g.key))+'><h4>'+esc(g.head)+'</h4><p>'+languageBadge(headwordLanguages(g.key))+'</p>'+
 '<p class="small">'+copy('Archive / research notes · not independently reviewed','原稿／研究笔记 · 未独立审核','Archives / notes · non vérifiées')+'</p>'+
 '<ul>'+[...new Map(g.sources.filter(s=>s.summary).map(s=>[s.summary,s])).values()].map(s=>s.summaryEn&&s.summaryZh?'<li>'+copy(s.summaryEn,s.summaryZh,s.summaryFr)+'</li>':'<li data-reader-original-copy>'+esc(s.summary)+'</li>').join('')+'</ul>'+
 [...new Set(g.sources.map(s=>s.historicalGloss).filter(Boolean))].map(historicalGlossMarkup).join('')+
 [...new Map(g.sources.map(s=>s.historicalYiEvidence).filter(Boolean).map(e=>[JSON.stringify([e.key,e.source,e.sourceDetail]),e])).values()].map(historicalYiMarkup).join('')+
 g.sources.map(s=>renderVolumeYiEvidence(s.volumeYiEvidence)).join('')+
 (g.sources.some(s=>s.proposal)?'<details><summary>'+copy('Author correspondence / lexical cues','作者汉语对应与词群线索','Correspondances de l’auteur')+'</summary><ul>'+[...new Set(g.sources.map(s=>s.proposal).filter(Boolean))].map(t=>'<li data-reader-original-copy>'+esc(t)+'</li>').join('')+'</ul></details>':'')+
 '<p>'+copy(g.sources.length+' source records',g.sources.length+' 条来源记录',g.sources.length+' notices sources')+' · '+link(catalogLink(g),'Read meanings, author mappings and evidence →','查看释义、作者对应与研究分析 →','Sens, correspondances et analyses →')+'</p></article>';
 return '<section class="section" id="all-vocabulary-cards"><h2>'+copy('Complete vocabulary card index','全部词汇卡片','Toutes les fiches de vocabulaire')+'</h2><p>'+copy(mergedGroups.length+' merged headword cards; original full research cards above keep their independent status.','共 '+mergedGroups.length+' 个合并词头卡片；上方完整研究卡片保留独立状态。',mergedGroups.length+' fiches regroupées ; fiches de recherche distinctes ci-dessus.')+'</p>'+
 '<nav class="legacy-alphabet" aria-label="A–Z">'+letters.map(l=>'<a data-legacy-letter="'+l+'" href="#catalog-'+(l==='#'?'other':l)+'">'+l+'</a>').join('')+'</nav><div id="legacy-groups">'+letters.map(l=>'<section class="dictionary-card-group" data-legacy-group="'+l+'"><h3 id="catalog-'+(l==='#'?'other':l)+'">'+l+'</h3><div class="cards">'+mergedGroups.filter(g=>g.letter===l).map(card).join('')+'</div></section>').join('')+'</div></section>';
}
const renderGroup=g=>'<article class="legacy-card" data-legacy-search="'+g.sources.map(r=>r.search).join(' ')+'"'+languageAttributes(headwordLanguages(g.key))+'><h3 id="'+groupAnchor(g)+'" tabindex="-1">'+esc(g.head)+'</h3><p>'+languageBadge(headwordLanguages(g.key))+'</p>'+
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
 '<form class="legacy-search" role="search">'+languageFilter()+'<label for="legacy-query">'+copy('Search English, French or Chinese','搜索英语、法语或中文','Rechercher en anglais, français ou chinois')+'</label><input type="search" id="legacy-query" autocomplete="off" aria-controls="legacy-groups"><button type="reset">'+copy('Clear','清除','Effacer')+'</button></form>'+
 '<p class="small">'+copy('English and French show only their respective single-language records. Shared spellings and uncertain forms have separate filters.','英语、法语栏目仅显示各自单列词汇；英法同形及其他／待核词汇单独筛选。语种标签为初步阅读分类。','Les listes anglaise et française sont distinctes ; les homographes et les formes à vérifier sont séparés.')+'</p><p data-legacy-empty hidden role="status">'+copy('No matching records.','没有匹配的记录。','Aucun résultat.')+'</p>'+
 '<nav class="legacy-alphabet" aria-label="A–Z">'+[...alpha,...(letters.includes('#')?['#']:[])].map(l=>letters.includes(l)?'<a data-legacy-letter="'+l+'" href="#legacy-'+(l==='#'?'other':l)+'">'+l+'</a>':'<span aria-disabled="true">'+l+'</span>').join('')+'</nav>'+
 '<div id="legacy-groups">'+letters.map(l=>'<section class="legacy-group" data-legacy-group="'+l+'"><h2 id="legacy-'+(l==='#'?'other':l)+'" tabindex="-1">'+l+'</h2>'+mergedGroups.filter(r=>r.letter===l).map(renderGroup).join('')+'</section>').join('')+'</div></article>';
}
export function integrateUnifiedLanguageBook(name,html){
 if(name!==page)return html;
 if(!html.includes(marker))throw Error('Unified Language Book template missing marker');
 return html.replace(marker,()=>renderUnifiedLanguageBook());
}

