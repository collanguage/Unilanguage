// Exact headword/explicit alias matching only. A match is an index relation,
// not a second independent source or an acceptance of the author's proposal.
const normalize = value => value.normalize('NFKD').replace(/\p{M}/gu,'').trim().toLowerCase();
export function findLegacyResearchOverlap(word, notes) {
  const target = normalize(word);
  return notes.filter(row => [row.head,...row.related.split(';')].some(form => normalize(form) === target));
}
