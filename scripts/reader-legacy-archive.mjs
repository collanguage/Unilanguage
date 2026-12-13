import { readFileSync } from 'node:fs';
import { renderLegacyVocabulary } from './reader-legacy-vocabulary.mjs';

const read = name => JSON.parse(readFileSync(new URL('../data/legacy-archive/' + name, import.meta.url), 'utf8'));
export const archiveManifest = read('manifest.json');
export const archiveReviews = archiveManifest.reviews.flatMap(read);
const reviewed = new Map(archiveReviews.map(r => [r.id,r]));
export const archiveRecords = archiveManifest.parts.flatMap(read).map(e => ({...e,...reviewed.get(e.id)}));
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
const sourceLinks = read('source-link-mapping.json');
const sourceKey = value => {
  const url = new URL(value);
  return url.hostname.replace(/^www\./, '').toLowerCase() + decodeURIComponent(url.pathname).normalize('NFC').replace(/\/$/, '');
};
const localSources = new Map(sourceLinks.map(source => {
  const record = archiveRecords.find(record => record.id === source.record_id);
  if (!record || record.source_html_sha256 !== source.source_html_sha256) throw Error('Legacy source identity mismatch: ' + source.record_id);
  return [sourceKey(source.source_url), destinations.get(source.record_id)];
}));
export const legacyCitationDestinations = Object.fromEntries(sourceLinks.map(source => [new URL(source.source_url).href, '/' + destinations.get(source.record_id)]));
export function localizeLegacySourceLinks(name, html) {
  const base = '../'.repeat(name.split('/').length - 1);
  return html.replace(/(<a\b[^>]*?\bhref=)(["'])(https?:\/\/[^"'\s]+)\2/gi, (match, before, quote, href) => {
    let target;
    try { target = localSources.get(sourceKey(href.replaceAll('&amp;', '&'))); } catch { return match; }
    if (!target) return match;
    return before + quote + base + target + quote + ' data-legacy-original-url=' + quote + href + quote;
  });
}
export function renderArchivePage(name, text, escape) {
  const page = archivePages.find(p => p.name === name);
  if (!page) throw Error('Unknown archive page: ' + name);
  const peers = archivePages.filter(p => p.letter === page.letter);
  const position = peers.indexOf(page);
  const nav = '<nav class="legacy-page-navigation" aria-label="Archive pages"><a href="legacy-vocabulary.html">' + text('All records','全部记录','Toutes les notices') + '</a> · ' +
    (position ? '<a href="' + peers[position-1].name + '">' + text('Previous','上一页','Précédent') + '</a> · ' : '') +
    escape(page.letter + ' · ' + page.number + '/' + peers.length) +
    (position < peers.length-1 ? ' · <a href="' + peers[position+1].name + '">' + text('Next','下一页','Suivant') + '</a>' : '') + '</nav>';
  return nav + renderLegacyVocabulary(text,escape,page.entries,true) + nav;
}
export function renderArchiveIndex(text, escape) {
  return '<article class="legacy-vocabulary" data-legacy-vocabulary><header><p><a href="collanguage.html">' + text("Jinkai Liu’s Vocabulary",'劉金凱词汇','Vocabulaire de Jinkai Liu') + '</a></p><h1>' + text('Concise reading','简洁阅读','Lecture concise') + '</h1><p>' + text(`2,573 source records; ${archiveManifest.body_migrated.toLocaleString('en-US')} have text, including 30 author excerpts. 142 original bodies were empty; 3 third-party texts remain withheld. These are separate from reviewed entries.`,`2,573 条来源记录；${archiveManifest.body_migrated.toLocaleString('en-US')} 条有正文，其中 30 条为作者摘录。142 条原稿正文为空，3 条外部转载暂不复制。旧稿与已审核词条分开。`,`2 573 notices ; ${archiveManifest.body_migrated} textes, dont 30 extraits de l’auteur. 142 textes sources étaient vides ; 3 textes tiers restent exclus. Ces archives restent distinctes des entrées vérifiées.`) + '</p><p>' + text('Select a short note below to open its locally archived original, art associations and research limits.','先看下方短句；点击词条后，可展开本站保存的原文、艺术联想和研究说明。','Choisissez une note courte pour ouvrir son original archivé sur ce site, ses associations artistiques et ses limites de recherche.') + '</p><p><a href="legacy-library.html">' + text('Historical articles','旧站文章','Articles historiques') + '</a></p><p><span lang="zh-Hant" data-reader-original-copy>劉金凱</span> · ' + text('Author’s early notes · unverified','作者早期探索 · 未经验证','Notes anciennes de l’auteur · non vérifiées') + '</p></header>' +
    '<form class="legacy-search" role="search"><label for="legacy-query">' + text('Find a word or an original phrase','查找词汇或原文片段','Chercher un mot ou une phrase d’origine') + '</label><input id="legacy-query" type="search" aria-controls="legacy-groups"><button type="reset">' + text('Clear','清除','Effacer') + '</button></form><p data-legacy-empty hidden role="status">' + text('No matching records.','没有匹配记录。','Aucune notice correspondante.') + '</p><nav class="legacy-alphabet" aria-label="A–Z">' + archiveGroups.map(g => '<a href="#legacy-' + (g.letter === '#' ? 'other' : g.letter) + '" data-legacy-letter="' + escape(g.letter) + '">' + escape(g.letter) + '</a>').join('') + '</nav><div id="legacy-groups">' + archiveGroups.map(g => '<section data-legacy-group="' + escape(g.letter) + '"><h2 id="legacy-' + (g.letter === '#' ? 'other' : g.letter) + '" tabindex="-1">' + escape(g.letter) + '</h2><ul class="legacy-archive-index">' + g.entries.map(e => '<li data-legacy-search="' + escape((e.word + ' ' + e.original_title + ' ' + e.original_text).normalize('NFKC').toLocaleLowerCase()) + '"><a href="' + escape(destinations.get(e.id)) + '"><span lang="zh-Hans" data-reader-original-copy>' + escape(e.original_title) + '</span></a>' + (e.decision === 'author-excerpt' ? ' <small>' + text('Author excerpt','作者摘录','Extrait de l’auteur') + '</small>' : e.pending.length ? ' <small>' + text('Pending','待核对','En attente') + '</small>' : '') + '</li>').join('') + '</ul></section>').join('') + '</div></article>';
}
