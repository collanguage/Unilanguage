import {archivePages} from './reader-legacy-archive.mjs';
import {readFileSync} from 'node:fs';
const read = name => JSON.parse(readFileSync(new URL('../data/legacy-archive/' + name, import.meta.url),'utf8'));
export const libraryManifest = read('library-manifest.json');
export const libraryArticles = libraryManifest.articles.map(read);
export const libraryMedia = read('media-inventory.json');
export const articleImageReferences = read('article-24211-images.json');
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
  if(article.status==='rendered-body-migrated')return t('Historical text recovered from the public page layout; API body was empty.','已从旧页公开版式恢复历史正文；原正文接口为空。','Texte historique récupéré dans la page publique ; corps API vide.');
  if(article.status==='rendered-directory')return t('Historical directory recovered; first-screen links point to local archive records.','已恢复历史目录；原页首屏链接已指向本站留档。','Répertoire historique récupéré ; liens du premier écran dirigés vers les archives locales.');
  if(article.status==='utility-replaced')return t('Original search-test interface, with no standalone article body; use the archive index.','原页为搜索测试界面，没有独立文章正文；由旧稿索引承接。','Interface de recherche de test, sans article autonome ; voir l’index des archives.');
  if(article.status==='empty-public-body')return t('No body in the public API snapshot; original public HTML is backed up.','公开 API 中没有正文；原公开 HTML 已备份。','Aucun texte dans la capture API publique ; le HTML public original est sauvegardé.');
  if(article.status==='directory-replaced')return t('Historical directory replaced by the complete archive index.','历史目录由全部旧稿索引承接。','Répertoire historique remplacé par l’index complet des archives.');
  if(article.status==='reviewed-excerpts')return t('Reviewed excerpts: the author’s vocabulary and poems are retained; 25 external quotation or translation passages are omitted and documented.','已核对摘录：保留作者词表与诗文；25 处外部引文或译文未复制，并保留具体说明。','Extraits vérifiés pour la migration : vocabulaire et poèmes de l’auteur conservés ; 25 passages cités ou traduits sont omis et documentés.');
  if(article.status==='author-excerpt')return t('Author excerpt; later mixed-source quotations remain in the local backup pending review.','作者摘录；后段混合来源引文保留在本地备份，尚未迁入。','Extrait de l’auteur ; les citations mixtes de la suite restent dans la sauvegarde locale, à vérifier.');
  return t('Historical original text · unverified','历史原文 · 未经验证','Texte historique original · non vérifié');
}
function rightsReason(m,t) {
  const descriptions = {
    'stock-library':['Stock-library filename; no file-specific license record was found.','文件名指向商业图库，未找到该文件的许可记录。','Nom de fichier de banque d’images ; aucune licence propre au fichier retrouvée.'],
    'generation-platform-candidate':['Generation-platform filename clue; creator, input materials and applicable permission are unconfirmed.','文件名含生成平台线索，生成者、输入素材及适用许可未确认。','Indice de plateforme générative ; créateur, matériaux et autorisation non confirmés.'],
    'site-branding-candidate':['Possible old-site logo; designer and reusable components are unconfirmed.','疑似旧站标识，设计者及素材复用范围未确认。','Logo possible de l’ancien site ; concepteur et droits des éléments non confirmés.'],
    'third-party-platform-mark':['Third-party platform mark; not imported as the site’s original artwork.','第三方平台标识，不作为本站原创插画迁入。','Marque de plateforme tierce ; non importée comme création du site.'],
    'camera-name-candidate':['Camera-style name; photographer and reuse permission are unconfirmed.','相机式文件名不能证明摄影者，作者和转载许可未确认。','Nom de type appareil photo ; photographe et autorisation non confirmés.'],
    'numbered-stock-candidate':['Numbered filename; original platform, creator and download license are unconfirmed.','数字素材文件名不足以确认原平台、作者及下载许可。','Nom numéroté ; plateforme, créateur et licence de téléchargement non confirmés.'],
    'unattributed':['No usable creator, credit or reuse permission in the public metadata or embedded attribution fields.','公开记录及图片内嵌署名字段中没有可用的作者或转载许可。','Aucun créateur, crédit ou droit de reprise exploitable dans les métadonnées publiques ou intégrées.']
  };
  return t(...(descriptions[m.rights_category] || descriptions.unattributed));
}
function articleReview(a,t,e){
  if(!a.omitted_ranges)return '';
  return '<section class="legacy-review" id="legacy-article-review"><h2>'+t('Migration and quotation scope','迁移与引文范围','Portée de la migration et des citations')+'</h2><p>'+t('All 1,513 source paragraphs were separated for migration. 175,170 source characters are retained, including 133,897 newly recovered characters. This does not verify the research claims.','全篇 1,513 个原段落已分类整理，保留 175,170 个原文字符，本轮增加 133,897 个原文字符。这不等于研究主张已经证实。','Les 1 513 paragraphes sources ont été triés pour la migration. 175 170 caractères sources sont conservés, dont 133 897 récupérés dans cette révision. Les affirmations de recherche ne sont pas validées.')+'</p><details><summary>'+t('Why 25 passages are omitted','展开 25 处未迁入说明','Pourquoi 25 passages sont omis')+'</summary><p>'+t('Source annotations below are recorded in Chinese; no omitted quotation is reproduced.','以下逐段保留中文核对记录，不复制被省略的引文。','Les annotations sources ci-dessous sont en chinois ; les citations omises ne sont pas reproduites.')+'</p><ol>'+a.omitted_ranges.map(o=>'<li>'+t('Source paragraph','原段落','Paragraphe source')+' '+o.paragraph+' · <span lang="zh-Hans" data-reader-original-copy>'+e(o.reason)+'</span></li>').join('')+'</ol></details><p>'+t('Classical source names retained separately: ','古典原文单列来源：','Sources classiques indiquées séparément : ')+'<span data-reader-original-copy>'+a.classical_sources.map(e).join(' · ')+'</span></p>'+ (a.verified_quotations || []).map(q=>'<p>'+t('Classical poem separately credited: ','古诗单独署名：','Poème classique, attribution distincte : ')+'<span data-reader-original-copy>'+e(q.author+' · '+q.title+' · '+q.edition)+'</span> · <a href="'+e(q.source_url)+'">'+t('Check the early text','核对早期文本','Vérifier le texte ancien')+'</a></p>').join('')+'<p>'+t('Images without confirmed reuse permission are not reproduced.','未确认转载许可的图片不直接展示。','Les images sans autorisation de reprise confirmée ne sont pas reproduites.')+'</p></section>';
}
export function renderLibraryIndex(t,e){
  const entries = libraryArticles.filter(a=>a.type==='article').map(a=>'<li><a href="'+destination(a)+'"><span data-reader-original-copy>'+e(a.title)+'</span></a><p>'+status(a,t)+'</p></li>').join('');
  return '<article class="legacy-vocabulary legacy-library"><header><p><a href="legacy-vocabulary.html">'+t('Concise reading','简洁阅读','Lecture concise')+'</a></p><h1>'+t('Historical articles','旧站文章','Articles historiques')+'</h1><p>'+t('19 historical articles are available on this site. Original wording and author credit are retained.','本站保留 19 篇旧站文章，保留原文与作者署名。','Ce site conserve 19 articles historiques, avec leur texte original et leur attribution.')+'</p><p>'+t('Historical contact details, policies and research claims are not current site instructions. Unconfirmed quotations and image permissions remain excluded from republication.','历史联系方式、声明及研究主张不代表本站当前规则。未确认的引文与图片转载许可继续保留限制，不补写或擅自转载。','Les anciens contacts, politiques et affirmations ne constituent pas les règles actuelles du site. Les citations et images aux droits non confirmés restent exclues de la republication.')+'</p></header><h2>'+t('Articles','文章','Articles')+'</h2><ul class="legacy-library-list">'+entries+'</ul></article>';
}
function recoveredPage(a,t,e){
 if(!a.rendered_source)return '';
 const glossaryLinks = new Map(archivePages.flatMap(p=>p.entries.map(x=>[x.id,p.name+'#legacy-entry-'+x.id])));
 const targets=(a.recovered_links || []).map(x=>({...x,target:x.kind==='glossary'?glossaryLinks.get(x.id):libraryPages.find(p=>p.article.id===x.id)?.name}));
 if(targets.some(x=>!x.target))throw Error('Missing recovered page destination');
 const caution = a.id==='16' ? t('Historical advertising text only; these are not current offers. No billing or payment function is enabled.','仅作历史广告文字留档，不是当前报价，未启用收费或付款功能。','Archive publicitaire historique uniquement ; aucune offre actuelle ni fonction de paiement.') : a.id==='13' ? t('Historical public contact text only; contact details are not verified as current. The original sending form is not copied.','仅保存历史公开联系文字，联系方式未确认为现行信息，原发送表单未复制。','Anciennes coordonnées publiques, non vérifiées comme actuelles ; formulaire d’envoi non copié.') : a.id==='14' ? t('Latin template placeholders are not presented as real partner companies.','拉丁模板占位条目未作为真实合作企业迁入。','Les faux textes latins du modèle ne sont pas présentés comme des partenaires réels.') : t('Recovered from the public page layout, not the empty API body. Historical material is not a current site policy.','内容恢复自公开页面版式，不是空白的正文接口；历史文字不作为本站现行规则。','Récupéré dans la mise en page publique, pas dans le corps API vide ; ce texte historique n’est pas une règle actuelle.');
 return '<section class="legacy-review"><p>'+caution+'</p><details><summary>'+t('Public-page source check','公开页面来源核对','Vérification de la page source')+'</summary><p>SHA-256 <code class="legacy-checksum">'+e(a.rendered_source.html_sha256)+'</code></p><p>'+t('Checked','核对日期','Vérifié le')+' '+a.rendered_source.checked+'</p></details>'+(targets.length?'<h2>'+t('Links from the old first screen','旧页首屏目录链接','Liens du premier écran historique')+'</h2><p>'+t('Only the saved first screen is represented here; the old result count is not a claim that every filtered result was captured.','此处恢复已保存首屏的链接，不把旧页显示的结果总数当作本页已恢复条数。','Seul le premier écran sauvegardé est repris ; le total ancien ne signifie pas que tous les résultats filtrés sont capturés.')+'</p><ul class="legacy-library-list">'+targets.map(x=>'<li><a href="'+e(x.target)+'"><span data-reader-original-copy>'+e(x.title)+'</span></a></li>').join('')+'</ul>':'')+'<p><a href="legacy-vocabulary-index.html">'+t('Complete vocabulary archive','全部词汇旧稿索引','Archives complètes du vocabulaire')+'</a></p></section>';
}
export function renderLibraryPage(name,t,e){
  const page=libraryPages.find(p=>p.name===name);if(!page)throw Error('Unknown historical article '+name);
  const {article:a}=page,peers=libraryPages.filter(p=>p.article.id===a.id),i=peers.indexOf(page);
  const nav='<nav class="legacy-page-navigation"><a href="legacy-library.html">'+t('Articles','文章','Articles')+'</a> · '+(i?'<a href="'+peers[i-1].name+'">'+t('Previous','上一页','Précédent')+'</a> · ':'')+(i+1)+' / '+peers.length+(i<peers.length-1?' · <a href="'+peers[i+1].name+'">'+t('Next','下一页','Suivant')+'</a>':'')+'</nav>';
  return '<article class="legacy-vocabulary legacy-library">'+nav+'<header><h1 data-reader-original-copy>'+e(a.title)+'</h1><p><span lang="zh-Hant" data-reader-original-copy>劉金凱</span> · '+t('Historical archive · unverified','历史留档 · 未经验证','Archive historique · non vérifiée')+'</p><p>'+status(a,t)+'</p><p>'+t('Source record','来源编号','Notice source')+' <code>'+a.id+'</code> · '+e(a.modified)+'</p></header>'+articleReview(a,t,e)+recoveredPage(a,t,e)+(page.body?'<div class="legacy-article-body" lang="zh-Hans" data-reader-original-copy>'+e(page.body)+'</div>':'')+(['directory-replaced','utility-replaced'].includes(a.status)?'<p><a href="legacy-vocabulary-index.html">'+t('Open the complete vocabulary index','打开全部词汇索引','Ouvrir l’index complet')+'</a></p>':'')+(i===peers.length-1&&a.links.length?'<details><summary>'+t('External links recorded in the original; availability unverified','原稿记录的外部链接；可访问性未重新核验','Liens externes d’origine ; disponibilité non vérifiée')+'</summary><ul>'+a.links.map(u=>'<li><a href="'+e(u)+'">'+e(u)+'</a></li>').join('')+'</ul></details>':'')+nav+'</article>';
}
