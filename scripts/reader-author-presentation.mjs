// Display-only names for the author's collections. Keep all source IDs, URLs,
// and original quotations intact. The site's formal Language Book is not renamed.
const scope=name=>['author-hub.html','author-ideas.html','collanguage.html','legacy-vocabulary.html','legacy-language-book.html','research-workbench.html'].includes(name)
 || /^legacy-language-book-[1-4]\.html$|^language-book-[1-4]-analysis\.html$/.test(name);
const concise=name=>['legacy-vocabulary.html','legacy-language-book.html'].includes(name);
// Numbers were arbitrary working-note identifiers; keep IDs and hrefs but hide
// the collection numbers in the reader-facing labels in every language.
const numbers='[1-4](?![0-9组条项段个])(?:\\s*(?:[–—-]|、|与|和|及|and|et|&amp;)\\s*[1-4](?![0-9组条项段个]))*';
const labels=s=>s
 .replace(/Language Books 1–4 and follow-up discussion/g,'Author records and follow-up discussion')
 .replace(/Books 2 and 4 have incomplete original recovery/g,'Some records have incomplete original recovery')
 .replace(/livres 2 et 4 sont signalés/g,'notes sont signalés')
 .replace(/Livres 1–4 et discussion/g,'Notes et discussion')
 .replace(/Extrait original · volume [1-4]/g,'Extrait original · note')
 .replace(/143 groups in Book 2, 349 in Book 4/g,'492 groups in the source records')
 .replace(/第二卷143组、第四卷349组/g,'记录共492组')
 .replace(/相关语言书[1-4]组/g,'相关记录组')
 .replace(new RegExp('语言书(?:记录)?\\s*'+numbers,'g'),'记录')
 .replace(new RegExp('(?:记录|原稿记录)\\s*'+numbers,'g'),'记录')
 .replace(/《记录》/g,'原稿记录')
 .replace(/(?:第二卷与第四卷|第二卷和第四卷|第[一二三四]卷)/g,'记录')
 .replace(new RegExp('\\b(?:Language Books?(?: records?)?|Author records?|Books?|Records?|Volumes?)\\s+'+numbers,'gi'),'Record')
 .replace(new RegExp('\\b(?:Livres? des langues|Livres?|Notes?|Volumes?)\\s+'+numbers,'gi'),'Note')
 .replace(/Source volume/g,'Source type').replace(/来源卷/g,'来源类别')
 .replace(/Original volumes and research analysis/g,'Original records and research analysis')
 .replace(/原分卷及研究分析/g,'原始记录及研究分析')
 .replace(/Volumes et analyses/g,'Notes et analyses');
const headerTitle=s=>s.replaceAll('Language Book · A–Z concise reading','Jinkai Liu’s Vocabulary · A–Z concise reading')
 .replaceAll('语言书 · A–Z 简洁阅读','刘金凯词汇 · A–Z 简洁阅读')
 .replaceAll('Livre des langues · Lecture A–Z','Vocabulaire de Jinkai Liu · Lecture A–Z');
const copy=(en,zh,fr)=>'<span data-reader-text data-reader-has-fr><span lang="en">'+en+'</span><span class="reader-separator" aria-hidden="true"> · </span><span lang="zh-Hans">'+zh+'</span><span lang="fr" data-reader-fr-copy>'+fr+'</span></span>';
const chooser='<div class="reader-language author-reading-language" role="group" aria-labelledby="author-reading-language-label"><span id="author-reading-language-label" class="reader-navigation-heading">'+copy('Reading language','阅读语言','Langue de lecture')+'</span>'+
 [['zh-Hans','中文（简体）'],['zh-Hant','中文（繁體）'],['en','English'],['fr','Français'],['bilingual','中英双语 / Bilingual']].map(([mode,label])=>'<button type="button" data-reader-language="'+mode+'" aria-pressed="false">'+label+'</button>').join('')+'</div>';
export function presentAuthorCollections(name,html){
 if(!scope(name))return html;
 // Restrict changes to explicitly translated UI copy (and page titles). In
 // particular never rewrite blockquote/pre/code or data-reader-original-copy.
 const labelPattern=/<(?:blockquote|pre|code)\b[^>]*>[\s\S]*?<\/(?:blockquote|pre|code)>|(<span data-reader-text(?: data-reader-has-fr)?>(?:<span(?: [^<>]*)?>[^<>]*<\/span>)+<\/span>)/g;
 html=html.replace(labelPattern,(part,localized)=>localized?labels(concise(name)?headerTitle(part):part):part)
  .replace(/<title\b[^>]*>[^<>]*<\/title>/g,part=>labels(concise(name)?headerTitle(part):part))
  .replace(/<p lang="(?:en|zh-Hans)" data-reader-copy>(?:Source:|Origin:|来源：)[^<>]*<\/p>/g,part=>labels(part))
  .replace(/<p class="small">Language Book [1-4] (?:discussion|notes) \/ [^<>]*<\/p>/g,part=>labels(part));
 if(concise(name)){
  html=html.replace(/(<article class="legacy-vocabulary" data-legacy-vocabulary><header>[\s\S]*?<\/h1>)/,(_,header)=>header+chooser);
  // Byline is an interface label, not a historical quotation.
  html=html.replace('<p>Jinkai Liu · 刘金凯 · ','<p>'+copy('Jinkai Liu','刘金凯','Jinkai Liu')+' · ');
 }
 if(name==='author-hub.html'){
  // The supplement remains reachable from the same index. Remove only the
  // redundant hub link, not the supplementary research itself.
  html=html.replace(/<p><a href="author-ideas\.html#volumes-2-4">[\s\S]*?<\/a><\/p>/,'');
 }
 if(name==='author-ideas.html'){
  html=html.replace(/ · <a href="#volumes-2-4">[\s\S]*?<\/a>/,'');
  html=html.replace(/(<nav aria-label="Research topics[^"]*">[\s\S]*?)(<\/ol><\/nav>)/,(_,start,end)=>start+'<li><a href="#volumes-2-4">'+copy('Supplementary research','补充研究','Complément de recherche')+'</a></li>'+end);
 }
 return html;
}
