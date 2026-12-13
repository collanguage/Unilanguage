import { readFileSync } from 'node:fs';
import { renderLegacyVocabulary } from './reader-legacy-vocabulary.mjs';

const read = name => JSON.parse(readFileSync(new URL('../data/legacy-archive/' + name, import.meta.url), 'utf8'));
export const archiveManifest = read('manifest.json');
export const archiveRecords = archiveManifest.parts.flatMap(read);
export function archiveLetter(word) {
  const first = word.normalize('NFKD').replace(/\p{M}/gu, '').replace(/^œ/i, 'o').replace(/^æ/i, 'a')[0]?.toUpperCase();
  return /^[A-Z]$/.test(first || '') ? first : '#';
}
export const archiveGroups = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ#'].map(letter => ({letter,
  entries:archiveRecords.filter(e => archiveLetter(e.word) === letter)
})).filter(g => g.entries.length);
export const archivePages = archiveGroups.flatMap(g => Array.from({length:Math.ceil(g.entries.length / 50)}, (_, i) => ({
  name:'legacy-notes-' + (g.letter === '#' ? 'other' : g.letter.toLowerCase()) + '-' + String(i + 1).padStart(2,'0') + '.html',
  letter:g.letter, number:i+1, entries:g.entries.slice(i*50,(i+1)*50)
})));
const destinations = new Map(archivePages.flatMap(page => page.entries.map(e => [e.id,page.name + '#legacy-entry-' + e.id])));
export function renderArchivePage(name, text, escape) {
  const page = archivePages.find(p => p.name === name);
  if (!page) throw Error('Unknown archive page: ' + name);
  const peers = archivePages.filter(p => p.letter === page.letter);
  const position = peers.indexOf(page);
  const nav = '<nav class="legacy-page-navigation" aria-label="Archive pages"><a href="legacy-vocabulary-index.html">' + text('All records','全部记录','Toutes les notices') + '</a> · ' +
    (position ? '<a href="' + peers[position-1].name + '">' + text('Previous','上一页','Précédent') + '</a> · ' : '') +
    escape(page.letter + ' · ' + page.number + '/' + peers.length) +
    (position < peers.length-1 ? ' · <a href="' + peers[position+1].name + '">' + text('Next','下一页','Suivant') + '</a>' : '') + '</nav>';
  return nav + renderLegacyVocabulary(text,escape,page.entries,true) + nav;
}
export function renderArchiveIndex(text, escape) {
  return '<article class="legacy-vocabulary" data-legacy-vocabulary><header><p><a href="legacy-vocabulary.html">' + text('Concise reading samples','简洁阅读样稿','Extraits de lecture concise') + '</a></p><h1>' + text('Complete early vocabulary archive','早期词汇 · 全部旧稿','Archives complètes du vocabulaire ancien') + '</h1><p>' + text('2,573 source records; 2,326 bodies migrated; 247 records pending. Original records stay separate from reviewed Language Book entries.','2,573 条来源记录；2,326 条正文已迁入，247 条待核对。旧稿与语言书已审核词条分开。','2 573 notices sources ; 2 326 textes transférés ; 247 notices en attente. Les archives restent distinctes des entrées vérifiées du Livre des langues.') + '</p><p><span lang="zh-Hant" data-reader-original-copy>劉金凱</span> · ' + text('Author’s early notes · unverified','作者早期探索 · 未经验证','Notes anciennes de l’auteur · non vérifiées') + '</p></header>' +
    '<form class="legacy-search" role="search"><label for="legacy-query">' + text('Find a word or an original title','查找词汇或原稿标题','Chercher un mot ou un titre original') + '</label><input id="legacy-query" type="search" aria-controls="legacy-groups"><button type="reset">' + text('Clear','清除','Effacer') + '</button></form><p data-legacy-empty hidden role="status">' + text('No matching records.','没有匹配记录。','Aucune notice correspondante.') + '</p><nav class="legacy-alphabet" aria-label="A–Z">' + archiveGroups.map(g => '<a href="#legacy-' + (g.letter === '#' ? 'other' : g.letter) + '" data-legacy-letter="' + escape(g.letter) + '">' + escape(g.letter) + '</a>').join('') + '</nav><div id="legacy-groups">' + archiveGroups.map(g => '<section data-legacy-group="' + escape(g.letter) + '"><h2 id="legacy-' + (g.letter === '#' ? 'other' : g.letter) + '" tabindex="-1">' + escape(g.letter) + '</h2><ul class="legacy-archive-index">' + g.entries.map(e => '<li data-legacy-search="' + escape((e.word + ' ' + e.original_title).normalize('NFKC').toLocaleLowerCase()) + '"><a href="' + escape(destinations.get(e.id)) + '"><span lang="zh-Hans" data-reader-original-copy>' + escape(e.original_title) + '</span></a>' + (e.pending.length ? ' <small>' + text('Pending','待核对','En attente') + '</small>' : '') + '</li>').join('') + '</ul></section>').join('') + '</div></article>';
}
