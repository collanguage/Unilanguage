const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
test('Book 3 keeps conventional glosses and separately displays recovered lexical proposals',async()=>{
    const {languageBook3Vocabulary:rows,integrateLanguageBook3Vocabulary:integrate}=await import('../scripts/reader-language-book-3-vocabulary.mjs');
    assert.equal(rows.length,353);
    assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
    const file='legacy-language-book-3.html';
    const content=integrate(file,fs.readFileSync(file,'utf8'));
    assert.equal((content.match(/data-legacy-search=/g)||[]).length,rows.length);
    for(const row of rows) assert.ok(content.includes('id="'+row.id+'"'));
    for(const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') assert.ok(rows.some(r=>r.letter===letter)?content.includes('data-legacy-letter="'+letter+'"'):content.includes('<span aria-disabled="true">'+letter+'</span>'));
    for(const pair of [['donc','dont'],['tâche','tache'],['couper','coupable'],['pot','potable'],['perfect','perform']]){
        const [a,b]=pair.map(word=>rows.find(r=>r.head===word));
        assert.ok(a && b); assert.notEqual(a.id,b.id); assert.notEqual(a.zh,b.zh);
    }
    for(const word of ['好表格','好行为','壮光','作者汉语对应原稿待恢复。']) assert.ok(content.includes(word),word);
    for(const word of ['语言书3分析','language-book-3-analysis.html','Mapping Justification','creative-rendering-roadmap'])
        assert.ok(!content.includes(word),word);
    assert.ok(content.includes('独立辞书核验待完成'));
    assert.ok(content.includes('search') && content.includes('data-legacy-empty'));
    assert.ok(!content.includes('<!-- language book 3 vocabulary -->'));
    assert.equal(integrate('book.html','do not change'),'do not change');
});
test('Book 3 links only from concise reading and retains other volumes',()=>{
    for(const file of ['legacy-vocabulary.html','legacy-vocabulary-index.html','sitemap.xml']){
        const html=fs.readFileSync(file,'utf8');
        for(const name of ['legacy-language-book-1.html','legacy-language-book-3.html','legacy-language-book-2.html','legacy-language-book-4.html']) assert.ok(html.includes(name),file+' '+name);
        assert.ok(!html.includes('language-book-3-analysis.html'));
    }
    const build=fs.readFileSync('scripts/publication-build.mjs','utf8');
    assert.ok(build.includes('tests/language-book-3-vocabulary.test.cjs'));
    assert.ok(build.includes('integrateLanguageBook3Vocabulary(name,integrateLanguageBook1(name,integrateLanguageBook2(name,integrateLanguageBook4(name,'));
    assert.ok(!fs.existsSync('language-book-3-analysis.html'));
    assert.ok(!fs.existsSync('data/language-book-3-notes.tsv'));
});
