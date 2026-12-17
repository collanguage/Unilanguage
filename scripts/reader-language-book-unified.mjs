import {languageBook1Notes,renderLanguageBook1} from './reader-language-book-1.mjs';
import {languageBook2Notes,renderLanguageBook2} from './reader-language-book-2.mjs';
import {languageBook3Vocabulary,renderLanguageBook3Vocabulary} from './reader-language-book-3-vocabulary.mjs';
import {languageBook4Notes,renderLanguageBook4} from './reader-language-book-4.mjs';

const page='legacy-language-book.html';
const marker='<!-- unified language book -->';
const alpha='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const plain=s=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase();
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
  const letter=plain(row.head)[0].toUpperCase();
  if(!original || !alpha.includes(letter)) throw Error('Unindexed public record '+row.id);
  const source=link('legacy-language-book-'+volume+'.html#'+row.id,'Source: Language Book '+volume,'来源：语言书'+volume,'Source : volume '+volume);
  const status=volume===3?' · '+copy('Dictionary review pending','辞书核验待完成','Vérification lexicographique à faire'):'';
  return {volume,id:row.id,head:row.head,letter,card:original.replace('</article>','<p class="small">'+source+status+'</p></article>')};
 });
}).sort((a,b)=>plain(a.head).localeCompare(plain(b.head),'en')||a.head.normalize('NFC').toLowerCase().localeCompare(b.head.normalize('NFC').toLowerCase(),'en')||a.volume-b.volume);
if(new Set(unifiedRows.map(r=>r.id)).size!==unifiedRows.length) throw Error('Duplicate public source identity');

export function renderUnifiedLanguageBook(){
 const letters=[...alpha].filter(l=>unifiedRows.some(r=>r.letter===l));
 const volumeLinks=volumes.map(([n])=>'<p>'+link('legacy-language-book-'+n+'.html','Language Book '+n,'语言书'+n,'Volume '+n)+(n===3?'':' · '+link('language-book-'+n+'-analysis.html','Research analysis','研究分析','Analyse'))+'</p>').join('');
 return '<article class="legacy-vocabulary" data-legacy-vocabulary><header><p>'+link('legacy-vocabulary.html','Concise archive','旧版简洁阅读','Archives')+' · '+link('book.html','Language Book Explorer','语言书浏览器','Explorateur')+'</p>'+
 '<h1>'+copy('Language Book · A–Z concise reading','语言书 · A–Z 简洁阅读','Livre des langues · Lecture A–Z')+'</h1>'+
 '<p>Jinkai Liu · 刘金凯 · '+copy(unifiedRows.length+' source records',unifiedRows.length+' 条/组来源记录',unifiedRows.length+' notices sources')+'</p>'+
 '<p class="boundary">'+copy('Volumes 1–4 in one index. Matching headwords retain separate source records and evidence. Research mappings remain candidates; the count is not a unique-word or reviewed-entry count.','四卷统一检索；相同词头保留各自来源及证据。研究映射仍为候选，数量并非去重词数或正式审核词条数。','Quatre volumes dans un index. Les notices et preuves restent distinctes ; ce total ne compte pas les mots uniques ni les entrées validées.')+'</p>'+
 '<details><summary>'+copy('Original volumes and research analysis','原分卷及研究分析','Volumes et analyses')+'</summary>'+volumeLinks+'</details></header>'+
 '<form class="legacy-search" role="search"><label for="legacy-query">'+copy('Search English, French or Chinese','搜索英语、法语或中文','Rechercher en anglais, français ou chinois')+'</label><input type="search" id="legacy-query" autocomplete="off" aria-controls="legacy-groups"><button type="reset">'+copy('Clear','清除','Effacer')+'</button></form>'+
 '<p data-legacy-empty hidden role="status">'+copy('No matching records.','没有匹配的记录。','Aucun résultat.')+'</p>'+
 '<nav class="legacy-alphabet" aria-label="A–Z">'+[...alpha].map(l=>letters.includes(l)?'<a data-legacy-letter="'+l+'" href="#legacy-'+l+'">'+l+'</a>':'<span aria-disabled="true">'+l+'</span>').join('')+'</nav>'+
 '<div id="legacy-groups">'+letters.map(l=>'<section class="legacy-group" data-legacy-group="'+l+'"><h2 id="legacy-'+l+'" tabindex="-1">'+l+'</h2>'+unifiedRows.filter(r=>r.letter===l).map(r=>r.card).join('')+'</section>').join('')+'</div></article>';
}
export function integrateUnifiedLanguageBook(name,html){
 if(name!==page)return html;
 if(!html.includes(marker))throw Error('Unified Language Book template missing marker');
 return html.replace(marker,()=>renderUnifiedLanguageBook());
}
