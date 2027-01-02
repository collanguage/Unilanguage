import {writeScriptRouteInventory} from './reader-script-coverage.mjs';
import {scriptPreviewEnabled} from './reader-script-locales.mjs';
import {catalogScript,catalogCounts} from './research-catalog.mjs';
import {integrateUnifiedLanguageBook} from './reader-language-book-unified.mjs';
import {libraryPages} from './reader-legacy-library.mjs';
import {integrateLanguageBook2} from './reader-language-book-2.mjs';
import {integrateLanguageBook1} from './reader-language-book-1.mjs';
import {integrateLanguageBook3Vocabulary} from './reader-language-book-3-vocabulary.mjs';
import {integrateLanguageBook4} from './reader-language-book-4.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {preparePublicationOutput} from './prepare-publication-output.mjs';
import {publicationFileAllowed} from './publication-file-policy.mjs';
import {archivePages} from './reader-legacy-archive.mjs';
import {integrateSiteInterface, integrateMapperMessages, integrateSearchNavigation, integrateCitationDestinations, integrateReaderRoutes, integrateCandidateResultLabels, integrateReviewDecisions, integrateCandidateReview, integrateSpecialDictionaryCard, integrateDiachronicReader} from './integrate-site-interface.mjs';
// Both validators are hard publication gates. Do not generate a new freeze here.
for(const script of ['validate-schema.mjs','validate-language-book-v1.mjs','validate-production-candidates.mjs','validate-observation-registry.mjs','validate-queue-scheduler.mjs','validate-community-research.mjs'])execFileSync(process.execPath,[`scripts/${script}`],{stdio:'inherit'});
execFileSync(process.execPath,['--test','--test-name-pattern=Layer 1|Editorial validator|Frozen schema-valid|Reader/Mapper|Static pages','tests/second-pipeline.test.cjs'],{stdio:'inherit'});
execFileSync(process.execPath,['scripts/build-second-pipeline.mjs','--check'],{stdio:'inherit'});
execFileSync(process.execPath,['--test','--test-name-pattern=Final lexical gate|Final lexical REJECTS|Final lexical reader','tests/final-lexical.test.cjs'],{stdio:'inherit'});
execFileSync(process.execPath,['scripts/build-final-lexical.mjs','--check'],{stdio:'inherit'});
execFileSync(process.execPath,['--test','tests/publication-output.test.cjs'],{stdio:'inherit'});
execFileSync(process.execPath,['--test','tests/language-book-4.test.cjs'],{stdio:'inherit'});
execFileSync(process.execPath,['--test','tests/language-book-2.test.cjs'],{stdio:'inherit'});
execFileSync(process.execPath,['--test','tests/language-book-1.test.cjs'],{stdio:'inherit'});
execFileSync(process.execPath,['--test','tests/language-book-3-vocabulary.test.cjs'],{stdio:'inherit'});
execFileSync(process.execPath,['--test','tests/language-book-unified.test.cjs'],{stdio:'inherit'});
execFileSync(process.execPath,['--test','--test-name-pattern=Final structural gate|Final structural REJECTS|Final structural reader','tests/final-structural.test.cjs'],{stdio:'inherit'});
execFileSync(process.execPath,['scripts/build-final-structural.mjs','--check'],{stdio:'inherit'});
// Publish only tracked files; ignored private research and dependencies never ship.
// Default builds publish neither the API nor an interactive page.
const inspirationEnabled = process.env.CONTEXT === 'production' && process.env.INSPIRATION_ENABLED === '1' &&
  process.env.INSPIRATION_NO_EXTRA_FEES_VERIFIED === '1';
const functionsDir = path.resolve('.inspiration-functions');
const inspirationFunction = path.join(functionsDir, 'inspiration.mjs');
if (fs.existsSync(functionsDir) && fs.lstatSync(functionsDir).isSymbolicLink()) throw Error('Unsafe functions directory');
fs.mkdirSync(functionsDir, {recursive:true});
if (fs.existsSync(inspirationFunction)) fs.unlinkSync(inspirationFunction);
if (fs.readdirSync(functionsDir).length !== 0) throw Error('Unexpected files in the generated functions directory');
const files=execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
const publishedFiles=files.filter(publicationFileAllowed);
const out=preparePublicationOutput(process.cwd());
// Keep reader pages paired with their release stylesheet, even when the stable
// app-shell URL is already cached. The PWA keeps its own versioned shell cache.
const readerStyle = fs.readFileSync('css/reader-interface.css');
const openccBundle = createRequire(import.meta.url).resolve('opencc-js/cn2t');
const openccPackage = path.resolve(path.dirname(openccBundle), '../..');
const readerStyleHash = createHash('sha256').update(readerStyle).digest('hex').slice(0, 16);
const readerStylesheet = `css/reader-interface.${readerStyleHash}.css`;
for(const name of publishedFiles){
 if(name.startsWith('dist/')||name.startsWith('.publication-backup-')||name.startsWith('node_modules/')||name.split('/').includes('..'))throw Error(`Unsafe deployment path: ${name}`);
 if(!fs.existsSync(name))throw Error(`Missing tracked artifact: ${name}`);
 const dest=path.join(out,name);
 fs.mkdirSync(path.dirname(dest),{recursive:true});
 if(name.endsWith('.html')) {
  const html = integrateSiteInterface(name,integrateUnifiedLanguageBook(name,integrateLanguageBook3Vocabulary(name,integrateLanguageBook1(name,integrateLanguageBook2(name,integrateLanguageBook4(name,fs.readFileSync(name,'utf8')))))),readerStylesheet);
  fs.writeFileSync(dest,name === 'inspiration.html' && inspirationEnabled ?
   html.replace('data-inspiration-disabled','data-inspiration-enabled') : html);
 }
 else if(name==='js/semantic-mapper.js')fs.writeFileSync(dest,integrateMapperMessages(fs.readFileSync(name,'utf8')));
 else if(name==='js/production-candidate-data.js')fs.writeFileSync(dest,integrateCandidateResultLabels(fs.readFileSync(name,'utf8')));
 else if(name==='js/review-decisions.js')fs.writeFileSync(dest,integrateReviewDecisions(fs.readFileSync(name,'utf8')));
 else if(name==='js/candidate-review.js')fs.writeFileSync(dest,integrateCandidateReview(fs.readFileSync(name,'utf8')));
 else if(name==='js/second-pipeline.js')fs.writeFileSync(dest,integrateSpecialDictionaryCard(fs.readFileSync(name,'utf8'),'pipeline'));
 else if(name==='js/abhor-reader-layers.js')fs.writeFileSync(dest,integrateSpecialDictionaryCard(fs.readFileSync(name,'utf8'),'abhor'));
 else if(name==='js/diachronic-mapping.js')fs.writeFileSync(dest,integrateDiachronicReader(fs.readFileSync(name,'utf8')));
 else if(name==='js/search.js')fs.writeFileSync(dest,integrateSearchNavigation(fs.readFileSync(name,'utf8')));
 else if(name==='js/reader-language.js')fs.writeFileSync(dest,integrateReaderRoutes(integrateCitationDestinations(fs.readFileSync(name,'utf8')),publishedFiles.concat(archivePages.map(p=>p.name),libraryPages.map(p=>p.name))));
 else fs.copyFileSync(name,dest);
}
const archiveTemplate=fs.readFileSync('legacy-vocabulary-index.html','utf8');
for(const page of archivePages) fs.writeFileSync(path.join(out,page.name),integrateSiteInterface(page.name,archiveTemplate,readerStylesheet));
const libraryTemplate=fs.readFileSync('legacy-library.html','utf8');
for(const page of libraryPages) fs.writeFileSync(path.join(out,page.name),integrateSiteInterface(page.name,libraryTemplate,readerStylesheet));
fs.writeFileSync(path.join(out,'js/research-catalog-data.js'),catalogScript());
console.log('Research source catalog:',JSON.stringify(catalogCounts));
fs.writeFileSync(path.join(out, readerStylesheet), readerStyle);
fs.copyFileSync(openccBundle, path.join(out, 'js/reader-opencc.js'));
fs.copyFileSync(path.join(openccPackage, 'LICENSE'), path.join(out, 'js/reader-opencc.MIT.txt'));
fs.copyFileSync(path.join(openccPackage, 'LICENSES/Apache-2.0.txt'), path.join(out, 'js/reader-opencc.Apache-2.0.txt'));
// Keep the worker and its pre-cache list in step with the published app shell.
const workerPath = path.join(out, 'app/sw.js');
if (publishedFiles.includes('app/sw.js')) {
 const resources = ['app/index.html', 'app/app.css', 'app/app.js', 'app/manifest.webmanifest',
  'app/apple-touch-icon.png', 'app/icon-192.png', 'app/icon-512.png', 'app/icon-maskable.png',
  'css/reader-interface.css', 'js/reader-language.js', 'js/reader-opencc.js'];
 const worker = fs.readFileSync(workerPath, 'utf8');
 const version = createHash('sha256').update(worker);
 for (const resource of resources) {
  version.update(resource + '\0').update(fs.readFileSync(path.join(out, resource)));
 }
 const shellPaths = resources.map(resource => resource === 'app/index.html' ? '/app/' : '/' + resource);
 fs.writeFileSync(workerPath, worker
  .replace('__APP_SHELL_VERSION__', version.digest('hex').slice(0, 20))
  .replace('__APP_SHELL_PATHS__', JSON.stringify(shellPaths)));
}
if (inspirationEnabled) fs.copyFileSync('server/inspiration-netlify-entry.mjs', inspirationFunction,
 fs.constants.COPYFILE_EXCL);
if (scriptPreviewEnabled()) writeScriptRouteInventory(out);
console.log(`Publication build passed: ${files.length} tracked files; schema + evidence/editorial gates.`);

