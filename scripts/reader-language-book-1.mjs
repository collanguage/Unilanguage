import {readFileSync} from 'node:fs';
const volume=JSON.parse(readFileSync(new URL('../data/language-book-1-notes.json',import.meta.url),'utf8'));
export const languageBook1Notes=volume.rows;
export const languageBook1Files=['legacy-language-book-1.html','language-book-1-analysis.html'];
const alpha='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const firstLetter=s=>s.normalize('NFKD').replace(/\p{M}/gu,'')[0].toUpperCase();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const copy=(en,zh)=>'<span data-reader-text><span lang="en">'+esc(en)+'</span><span class="reader-separator" aria-hidden="true"> · </span><span lang="zh-Hans">'+esc(zh)+'</span></span>';
const p=(en,zh)=>'<p lang="en" data-reader-copy>'+esc(en)+'</p><p lang="zh-Hans" data-reader-copy>'+esc(zh)+'</p>';
const link=(href,en,zh)=>'<a href="'+esc(href)+'">'+copy(en,zh)+'</a>';
const category={
 P:['Phonetic–semantic candidate · unrated','语音—语义候选 · 未定级'],
 S:['Semantic/cognitive candidate · provisional C','语义/认知候选 · 暂拟 C'],
 M:['Morphology and etymology review · unrated','构词及词源核对 · 未定级'],
 Q:['Lexical correction or contrast · unrated','词义/拼写更正或反例 · 未定级'],
 G:['Grammar comparison · unrated','语法比较 · 未定级'],
 C:['Creative/cultural association · provisional D','创造/文化关联 · 暂拟 D'],
 T:['Transformation proposal · provisional D','转换提案 · 暂拟 D']
};
const headings={
  'semantic-family-mapping':['Set-to-set semantic mapping','集合对集合语义映射'],
  'consonantal-skeleton':['Consonantal skeleton','辅音语义骨架'],
  'observer-relative-semantics':['Observer-relative semantics','观察者相对语义'],
  'semantic-polarity':['Semantic polarity','语义极性'],
  'semantic-transformation':['Semantic transformation','语义转换'],
  'literature-music':['Literature and music','文学音乐'],
  'cultural-semantics':['Culture and philosophy','宗教文化'],
  'sampling-information':['Science and information','科学信息'],
  'engineering-vocabulary':['Engineering','工程科技'],
  'learning-path':['Language teaching','语言教学'],
  'multimedia-roadmap':['Multimedia','多媒体'],
  'space-time-language':['Space-time language','航太时间语言'],
  'space-script':['Space writing','航太文字'],
  'bagua-encoding':['Symbol encoding','符号编码'],
  'participatory-language':['Language co-creation','共通语言共创']
};
if(new Set(languageBook1Notes.map(r=>r.id)).size!==languageBook1Notes.length)throw Error('Duplicate LB1 groups');
function matchLinks(matches,en,zh) {
  return matches.length ? '<p>'+copy(en,zh)+'：'+matches.map(m=>link(m.href,m.word,m.word)).join(' · ')+'</p>' : '';
}
export function renderLanguageBook1(name){
 const legacy=name===languageBook1Files[0];
 if(!languageBook1Files.includes(name))throw Error('Unknown LB1 view');
 const other=languageBook1Files[legacy?1:0];
 const rows=languageBook1Notes;
 const letters=[...alpha].filter(l=>rows.some(r=>firstLetter(r.head)===l));
 const card=r=>{
  const match=[r.head,r.related,r.en,r.zh,r.analysisEn,r.analysisZh].join(' ').normalize('NFKC').toLocaleLowerCase();
  const overlap=r.archiveHead||r.volume4Head;
  return '<article class="legacy-card" data-legacy-search="'+esc(match)+'"><h3 id="'+esc(r.id)+'" tabindex="-1">'+esc(r.head)+'</h3>'+
   '<p class="legacy-credit">Jinkai Liu · 刘金凯 · '+copy('Language Book 1 · Unreviewed','语言书1 · 未审核')+'</p>'+
   '<p>'+copy(r.en,r.zh)+'</p><p class="small">'+copy('Recorded related forms / spelling aliases','原稿关联词形 / 拼写别名')+'：<span data-reader-original-copy>'+esc(r.related)+'</span></p>'+
   '<p class="boundary">'+copy(overlap?'Supplement to a previous headword; not a new unique word':'No exact prior headword match; not a formal entry',overlap?'既有词头的补充记录；不重复计为新词':'无既有完全匹配词头；并非正式词条')+'</p>'+
   (legacy?'': '<p>'+copy(...category[r.track])+' · '+copy('Candidate / historical relation not claimed','候选 / 不主张历史同源')+'</p>'+
    '<h4>'+copy('Mapping justification and limitation','映射依据与限制')+'</h4>'+p(r.analysisEn,r.analysisZh)+
    (r.refs.length?'<p>'+copy('Specific French lexical point checked; cross-language mapping pending','特定法语词义/词源已核；跨语映射待核')+' · '+r.refs.map(([label,href])=>'<a href="'+esc(href)+'">'+esc(label)+'</a>').join(' · ')+'</p>':'<p>'+copy('Evidence status: pending dictionary and etymological review','证据状态：辞书及词源待核')+'</p>')+
    matchLinks(r.archiveMatches,'Related historical records (headword or alias match)','相关历史记录（词头或别名重合）')+
    matchLinks(r.volume4Matches,'Related Language Book 4 groups (headword or alias match)','相关语言书4组（词头或别名重合）'))+
    '<p>'+link(other+'#'+r.id,legacy?'Read separate analysis':'Back to concise reading',legacy?'查看独立分析':'返回简洁阅读')+'</p></article>';
 };
 return '<article class="legacy-vocabulary" data-legacy-vocabulary><header><p>'+link('legacy-vocabulary.html','Concise archive','旧版简洁阅读')+' · '+link('book.html','Language Book Explorer','语言书浏览器')+' · '+link('language-book-4-analysis.html','Language Book 4','语言书4')+'</p>'+
 '<h1>'+copy(legacy?'Language Book 1 · Concise reading':'Language Book 1 · Research analysis',legacy?'语言书1 · 简洁阅读':'语言书1 · 研究分析')+'</h1>'+
 p(rows.length+' indexed research groups · '+volume.counts.eitherHead+' overlap a previous headword.','共 '+rows.length+' 组研究记录；其中 '+volume.counts.eitherHead+' 组与既有词头重合。')+
 p('Source: Jinkai Liu’s Language Book record 1 (2026-12-17). Editorial condensations, not a verbatim archive. Private reflections, third-party quotations of unclear origin, and medical or spiritual practice instructions are not published.','来源：刘金凯《语言书记录1》（2026-12-17）。编辑摘要非完整原文；私人感悟、来源不明转载及医学或修行操作内容不公开。')+
 p('The entire supplement is unreviewed; no historical common origin is asserted. Exact matches are source cross-references, not proof of semantic identity. Frozen archives, formal records and experiments remain unchanged.','全卷尚未审核，不主张历史同源。完全词形重合仅为来源交叉引用，不证明语义相同；历史存档、正式词条及实验保持不变。')+
 '<p>'+link(other,legacy?'Open research analysis':'Open concise reading',legacy?'进入研究分析':'进入简洁阅读')+'</p></header>'+
 '<section><h2>'+copy('Research topics','研究专题')+'</h2><ul>'+Object.entries(headings).map(([id,labels])=>'<li>'+link(other===languageBook1Files[1]?other+'#lb1-'+id:'#lb1-'+id,...labels)+'</li>').join('')+'</ul></section>'+
 '<form class="legacy-search" role="search"><label for="legacy-query">'+copy('Search English, Chinese or French','搜索英语、中文或法语')+'</label><input type="search" id="legacy-query" autocomplete="off" aria-controls="legacy-groups"><button type="reset">'+copy('Clear','清除')+'</button></form>'+
 '<p data-legacy-empty hidden role="status">'+copy('No matching notes.','没有匹配的笔记。')+'</p>'+
 '<nav class="legacy-alphabet" aria-label="A–Z">'+[...alpha].map(l=>letters.includes(l)?'<a data-legacy-letter="'+l+'" href="#legacy-'+l+'">'+l+'</a>':'<span aria-disabled="true">'+l+'</span>').join('')+'</nav>'+
 '<div id="legacy-groups">'+letters.map(l=>'<section class="legacy-group" data-legacy-group="'+l+'"><h2 id="legacy-'+l+'" tabindex="-1">'+l+'</h2>'+rows.filter(r=>firstLetter(r.head)===l).map(card).join('')+'</section>').join('')+'</div>'+
 '<p>'+link('protocol/protocol.mapping-framework.html','Discovery / Creation / Transformation','发现 / 创造 / 转换')+' · '+link('hypothesis-lab.html','Hypothesis Lab','假说实验室')+' · '+link('space-language.html','Space language','航太语言')+' · '+link('translation-protocol.html','UTP Lab','翻译评测实验室')+'</p></article>';
}
export function integrateLanguageBook1(name,html){
 if(!languageBook1Files.includes(name))return html;
 if(!html.includes('<!-- language book 1 -->'))throw Error('LB1 template missing marker');
 return html.replace('<!-- language book 1 -->',()=>renderLanguageBook1(name));
}
