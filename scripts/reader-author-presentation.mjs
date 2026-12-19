// Display-only names for the author's collections. Keep all source IDs, URLs,
// and original quotations intact. The site's formal Language Book is not renamed.
const scope=name=>['author-hub.html','author-ideas.html','collanguage.html','legacy-vocabulary.html','legacy-language-book.html'].includes(name)
 || /^legacy-language-book-[1-4]\.html$|^language-book-[1-4]-analysis\.html$/.test(name);
const concise=name=>['legacy-vocabulary.html','legacy-language-book.html'].includes(name);
const labels=s=>s
 .replace(/语言书(?:记录)?(?=[1-4])/g,'记录')
 .replace(/Language Books? (?=[1-4])/g,'Author record ')
 .replace(/《记录([1-4])》/g,'原稿（记录$1）')
 .replace(/Language Book record (?=[1-4])/g,'Author record ')
 .replace(/\bBooks? (?=[1-4](?:\b|–))/g,'Record ')
 .replace(/Livres? des langues (?=[1-4])/g,'Note ')
 .replace(/\b[Ll]ivres? (?=[1-4](?:\b|–))/g,'Note ');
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
  .replace(/<p lang="(?:en|zh-Hans)" data-reader-copy>(?:Source:|来源：)[^<>]*<\/p>/g,part=>labels(part));
 // Existing French heading typo in the second record, not a source change.
 if(/^(?:legacy-language-book-2|language-book-2-analysis)\.html$/.test(name))html=html.replace(/<h1>[\s\S]*?<\/h1>/,h=>h.replace(/Note 4(?= ·)/g,"Note 2"));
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
  html=html.replace(/(<nav aria-label="Research topics[^"]*">[\s\S]*?)(<\/ol><\/nav>)/,(_,start,end)=>start+'<li><a href="#volumes-2-4">'+copy('Supplementary research (records 2 and 4)','记录2与4补充研究','Complément de recherche (notes 2 et 4)')+'</a></li>'+end);
 }
 return html;
}
