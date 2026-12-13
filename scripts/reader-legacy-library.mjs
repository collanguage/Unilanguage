import {readFileSync} from 'node:fs';
const read = name => JSON.parse(readFileSync(new URL('../data/legacy-archive/' + name, import.meta.url),'utf8'));
export const libraryManifest = read('library-manifest.json');
export const libraryArticles = libraryManifest.articles.map(read);
export const libraryMedia = read('media-inventory.json');
// Bound each static reading page without cutting a Unicode code point.
const chunks = text => {
  const words = text.split(/(?<=\s)/u); const result=[]; let current='';
  for (const word of words) {
    if (current.length + word.length > 6500 && current) {result.push(current); current='';}
    if (word.length > 6500) {
      const chars=Array.from(word);
      if(current){result.push(current);current='';}
      while(chars.length>6500)result.push(chars.splice(0,6500).join(''));
      current=chars.join('');
    } else current+=word;
  }
  if(current)result.push(current);
  return result.length?result:[''];
};
export const libraryPages = libraryArticles.flatMap(article => chunks(article.text).map((body,index)=>({
  name:`legacy-article-${article.id}-${String(index+1).padStart(2,'0')}.html`,article,body,index
})));
const destination = article => libraryPages.find(p=>p.article.id===article.id).name;
function status(article,t){
  if(article.status==='empty-public-body')return t('No body in the public API snapshot; original public HTML is backed up.','公开 API 中没有正文；原公开 HTML 已备份。','Aucun texte dans la capture API publique ; le HTML public original est sauvegardé.');
  if(article.status==='directory-replaced')return t('Historical directory replaced by the complete archive index.','历史目录由全部旧稿索引承接。','Répertoire historique remplacé par l’index complet des archives.');
  if(article.status==='author-excerpt')return t('Author excerpt; later mixed-source quotations remain in the local backup pending review.','作者摘录；后段混合来源引文保留在本地备份，尚未迁入。','Extrait de l’auteur ; les citations mixtes de la suite restent dans la sauvegarde locale, à vérifier.');
  return t('Historical original text · unverified','历史原文 · 未经验证','Texte historique original · non vérifié');
}
export function renderLibraryIndex(t,e){
  const entries = type=>libraryArticles.filter(a=>a.type===type).map(a=>'<li><a href="'+destination(a)+'"><span data-reader-original-copy>'+e(a.title)+'</span></a><p>'+status(a,t)+'</p></li>').join('');
  return '<article class="legacy-vocabulary legacy-library"><header><p><a href="legacy-vocabulary-index.html">'+t('All vocabulary records','全部词汇旧稿','Toutes les notices de vocabulaire')+'</a></p><h1>'+t('Historical articles, pages and images','旧站文章、页面与图片','Articles, pages et images historiques')+'</h1><p>'+t('19 articles and 11 pages have local reading destinations. The original snapshot and all 131 media files are backed up locally. This is not a complete WordPress restore backup.','19 篇文章、11 个页面已建立本站阅读位置。原始公开快照与 131 份媒体文件已在本地备份；这不是可完整恢复 WordPress 的后台备份。','19 articles et 11 pages disposent de destinations locales. La capture originale et les 131 médias sont sauvegardés localement ; il ne s’agit pas d’une sauvegarde complète de restauration WordPress.')+'</p><p>'+t('Original wording and author credit are retained. Historical contact details, policies and research claims are not current site instructions.','保留原文与作者署名。历史联系方式、声明及研究主张不代表本站当前规则。','Le texte original et l’attribution sont conservés. Les anciens contacts, politiques et affirmations ne constituent pas les règles actuelles du site.')+'</p></header><h2>'+t('Articles','文章','Articles')+'</h2><ul class="legacy-library-list">'+entries('article')+'</ul><h2>'+t('Pages','页面','Pages')+'</h2><ul class="legacy-library-list">'+entries('page')+'</ul><h2 id="media">'+t('Image and media backup inventory','图片与媒体备份清单','Inventaire des images et médias')+'</h2><p>'+t('131/131 original files saved with SHA-256 checksums. This inventory does not display the images: authorship and reuse permission are not established by ownership of the old website.','131／131 份原始文件已保存，并记录 SHA-256 校验值。此处先列清单，不直接展示图片；旧站持有权不等于图片作者身份或转载许可。','131/131 fichiers originaux sauvegardés avec empreintes SHA-256. Cet inventaire n’affiche pas les images : la propriété du site ne prouve ni la paternité ni le droit de réutilisation.')+'</p><details><summary>'+t('Open the 131-file inventory','展开 131 份文件清单','Ouvrir l’inventaire des 131 fichiers')+'</summary><ul class="legacy-library-list">'+libraryMedia.map(m=>'<li><span data-reader-original-copy>'+e(m.title||String(m.id))+'</span> · <code>'+m.id+'</code> · '+e(m.mime_type)+' · '+m.bytes+' B<details><summary>SHA-256</summary><code class="legacy-checksum">'+e(m.sha256)+'</code></details></li>').join('')+'</ul></details></article>';
}
export function renderLibraryPage(name,t,e){
  const page=libraryPages.find(p=>p.name===name);if(!page)throw Error('Unknown historical article '+name);
  const {article:a}=page,peers=libraryPages.filter(p=>p.article.id===a.id),i=peers.indexOf(page);
  const nav='<nav class="legacy-page-navigation"><a href="legacy-library.html">'+t('Articles and pages','文章与页面','Articles et pages')+'</a> · '+(i?'<a href="'+peers[i-1].name+'">'+t('Previous','上一页','Précédent')+'</a> · ':'')+(i+1)+' / '+peers.length+(i<peers.length-1?' · <a href="'+peers[i+1].name+'">'+t('Next','下一页','Suivant')+'</a>':'')+'</nav>';
  return '<article class="legacy-vocabulary legacy-library">'+nav+'<header><h1 data-reader-original-copy>'+e(a.title)+'</h1><p><span lang="zh-Hant" data-reader-original-copy>劉金凱</span> · '+t('Historical archive · unverified','历史留档 · 未经验证','Archive historique · non vérifiée')+'</p><p>'+status(a,t)+'</p><p>'+t('Source record','来源编号','Notice source')+' <code>'+a.id+'</code> · '+e(a.modified)+'</p></header>'+(page.body?'<div class="legacy-article-body" lang="zh-Hans" data-reader-original-copy>'+e(page.body)+'</div>':'')+(a.status==='directory-replaced'?'<p><a href="legacy-vocabulary-index.html">'+t('Open the complete vocabulary index','打开全部词汇索引','Ouvrir l’index complet')+'</a></p>':'')+(i===peers.length-1&&a.links.length?'<details><summary>'+t('External links recorded in the original; availability unverified','原稿记录的外部链接；可访问性未重新核验','Liens externes d’origine ; disponibilité non vérifiée')+'</summary><ul>'+a.links.map(u=>'<li><a href="'+e(u)+'">'+e(u)+'</a></li>').join('')+'</ul></details>':'')+nav+'</article>';
}
