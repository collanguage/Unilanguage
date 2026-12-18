import {renderBookMapping,bookMappingText,book3MappingStats,book3AuthorGroups} from './reader-author-mapping.mjs';
import {readFileSync} from 'node:fs';

// Public lexical material and author-supplied lexical correspondence excerpts only.
// Private reflections, long third-party quotations and unrelated research are not included.
const page = 'legacy-language-book-3.html';
const marker = '<!-- language book 3 vocabulary -->';
const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const plain = value => value.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase();
const search = value => value.normalize('NFKC').toLocaleLowerCase();
const slug = value => value.normalize('NFC').toLowerCase().replace(/\s+/g,'-')
    .replace(/[^a-z0-9-]/gu,c=>'-u'+c.codePointAt(0).toString(16)+'-');
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const copy = (en,zh,fr) => '<span data-reader-text><span lang="en">'+esc(en)+'</span><span class="reader-separator" aria-hidden="true"> · </span><span lang="zh-Hans">'+esc(zh)+'</span><span class="reader-separator" aria-hidden="true"> · </span><span lang="fr">'+esc(fr)+'</span></span>';
export const languageBook3Vocabulary = readFileSync(new URL('../data/language-book-3-vocabulary.tsv',import.meta.url),'utf8')
    .split(/\r?\n/).filter(l=>l && !l.startsWith('#')).map((line,n)=>{
        const fields=line.split('|');
        if(fields.length!==4 || fields.some(field=>!field.trim())) throw Error('Invalid Book 3 vocabulary row '+(n+1));
        const [head,en,fr,zh]=fields;
        const letter=plain(head)[0].toUpperCase();
        if(!alpha.includes(letter)) throw Error('Invalid Book 3 vocabulary letter');
        return {head,en,fr,zh,letter,id:'lb3-vocabulary-'+slug(head)};
    }).sort((a,b)=>plain(a.head).localeCompare(plain(b.head),'en') || a.head.localeCompare(b.head,'fr'));
if(new Set(languageBook3Vocabulary.map(r=>r.id)).size!==languageBook3Vocabulary.length)
    throw Error('Duplicate Book 3 vocabulary headword');
const heads=new Set(languageBook3Vocabulary.map(r=>r.head));
for(const g of book3AuthorGroups)for(const head of g.heads)if(!heads.has(head))throw Error('Unindexed Book 3 author group '+g.id+': '+head);

export function renderLanguageBook3Vocabulary(){
    const rows=languageBook3Vocabulary;
    const letters=[...alpha].filter(l=>rows.some(r=>r.letter===l));
    const card=r=>{
        const value=[r.head,r.en,r.fr,r.zh,bookMappingText(3,r)].join(' ');
        return '<article class="legacy-card" data-legacy-search="'+esc(search(value)+' '+plain(value))+'"><h3 id="'+esc(r.id)+'" tabindex="-1" data-reader-original-copy>'+esc(r.head)+'</h3>'+
            '<p data-reader-original-copy><span lang="en">'+esc(r.en)+'</span> · <span lang="fr">'+esc(r.fr)+'</span> · <span lang="zh-Hans">'+esc(r.zh)+'</span></p>'+renderBookMapping(3,r)+'</article>';
    };
    return '<article class="legacy-vocabulary" data-legacy-vocabulary><header><p><a href="legacy-vocabulary.html">'+copy('Concise reading','简洁阅读','Lecture concise')+'</a></p>'+
        '<h1>'+copy('Language Book 3 · Vocabulary','语言书3 · 词汇简洁阅读','Livre des langues 3 · Vocabulaire')+'</h1>'+
        '<p>Jinkai Liu · 刘金凯 · '+copy(rows.length+' vocabulary items',rows.length+' 条词汇',rows.length+' éléments de vocabulaire')+'</p>'+
        '<p>'+copy(book3MappingStats.groups+' original lexical groups plus two earlier discussion proposals',book3MappingStats.groups+' 组原稿词汇片段，另保留此前讨论的两个提案',book3MappingStats.groups+' groupes lexicaux et deux propositions antérieures')+'</p>'+
        '<p>'+copy('English · French · Chinese','英语 · 法语 · 中文','Anglais · français · chinois')+'</p>'+
        '<p class="boundary">'+copy('Edited conventional glosses for learning; independent dictionary review is pending. Recovered author lexical notes appear separately from ordinary meanings; individual evidence review remains pending.','学习用常规词义整理，独立辞书核验待完成。恢复的作者词汇笔记与常规释义分列，逐条证据仍待核。','Sens usuels édités pour l’apprentissage ; vérification lexicographique indépendante à faire. Les notes lexicales retrouvées sont distinctes des sens usuels ; preuves à vérifier.')+'</p></header>'+
        '<form class="legacy-search" role="search"><label for="legacy-query">'+copy('Search English, French or Chinese','搜索英语、法语或中文','Rechercher en anglais, français ou chinois')+'</label><input type="search" id="legacy-query" autocomplete="off" aria-controls="legacy-groups"><button type="reset">'+copy('Clear','清除','Effacer')+'</button></form>'+
        '<p data-legacy-empty hidden role="status">'+copy('No matching vocabulary.','没有匹配的词汇。','Aucun résultat.')+'</p>'+
        '<nav class="legacy-alphabet" aria-label="A–Z">'+[...alpha].map(l=>letters.includes(l)?'<a data-legacy-letter="'+l+'" href="#legacy-'+l+'">'+l+'</a>':'<span aria-disabled="true">'+l+'</span>').join('')+'</nav>'+
        '<div id="legacy-groups">'+letters.map(l=>'<section class="legacy-group" data-legacy-group="'+l+'"><h2 id="legacy-'+l+'" tabindex="-1">'+l+'</h2>'+rows.filter(r=>r.letter===l).map(card).join('')+'</section>').join('')+'</div></article>';
}
export function integrateLanguageBook3Vocabulary(name,html){
    if(name!==page) return html;
    if(!html.includes(marker)) throw Error('Book 3 vocabulary page missing marker');
    return html.replace(marker,()=>renderLanguageBook3Vocabulary());
}
