// Research data is not a reader-facing product export. Private holdouts must
// additionally live OUTSIDE the checkout; this filter is defense in depth.
export function publicationFileAllowed(name) {
  const n=name.replaceAll('\\','/').toLowerCase();
  // The root templates are editorial scaffolds. Public experiment downloads remain available.
  return !n.startsWith('server/') && !n.startsWith('.inspiration-functions/') && n !== 'scripts/moderate-inspiration-netlify.mjs' && n !== 'scripts/serve-inspiration.mjs' && n !== 'scripts/triage-community-research.py' && n !== 'data/community-research-public.json' && n !== 'data/space-discussion-index.v1.json' && !n.startsWith('templates/') && !n.startsWith('research/') && !n.startsWith('private-research-packages/') && !n.includes('/private-research-package/') && !n.includes('/analysis-key') && !n.includes('/identity-map');
}
