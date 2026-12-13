# Complete vocabulary archive migration

The twelve-note concise reader now links to a complete archive index. The index covers all 2,573 unique glossary record IDs in the public languagesbook.com snapshot collected on 2026-12-12. It does not replace or promote the separate reviewed Language Book dataset.

## Content accounting

- 2,326 records retain their original title and body wording, with HTML converted to escaped text and whitespace normalized.
- 247 records have a title/identity card and an explicit pending notice instead of an invented or indiscriminately copied body.
- Pending reasons overlap: 142 empty plain-text originals; 91 long mixed-source texts; 28 texts with quotation/lyrics/republication markers. These mechanical flags identify review work, not a finding that an author lacks rights.
- All 2,573 original HTML hashes and source modification dates remain in the archive data. The full public snapshot and its ZIP stay outside the published checkout. Pending bodies remain in that local backup, not in the public data.
- Word forms and original wording remain unchanged in translated interface modes. Credit remains 劉金凱; archive notes remain marked unverified.

Different old records with the same headword remain separate identities. No formal entries, evidence tracks, provenance claims or publication states are overwritten. The source hash and title/body comparisons provide a reconciliation against the backup without inventing a gloss for empty records.

## Reader structure

`legacy-vocabulary.html` retains the twelve sample cards and links to `legacy-vocabulary-index.html`. The complete index searches original titles and word forms. Accent-normalized A–Z groups include a separate nonalphabetic group. Every record links to its own stable ID in one of 68 generated pages, each with at most 50 cards. Each page searches its own original notes; previous/next and all-records links work without JavaScript.

The existing inline source-text disclosure is the new-site original archive. The old “Read the original on languagesbook.com / 查看旧站原页” button has been removed. Archive reader links no longer depend on the old domain. Original music links remain external links with an unverified-availability notice; audio, paintings, old images and third-party scripts are not copied or embedded.

## Validation and release boundary

Full Linux suite: 425 passed, zero failures/skips. Package validation and publication build passed. New tests account for every identity and bounded page, prevent old-site reader links and preserve pending boundaries. Independent backup reconciliation checks all source hashes and titles, plus all 2,326 migrated bodies. Local links and fragments across the generated archive pages are audited.

Browser checks cover five reading modes, title search, no-results/reset, a record-to-page jump and inline above original, Chinese mobile/desktop previews and 320/390/768/1440 viewport presets without horizontal overflow.

This is a draft PR only. No merge, deployment, old-site edit, AI call, new dependency, storage service or added paid feature. Keep `[skip netlify]` on the commit/title.

**Old-site shutdown is not ready.** The pending bodies, 19 posts, 11 pages and 131 media metadata records still need separate retention/reconciliation. The glossary archive is not a full WordPress restoration backup. Existing historical citations elsewhere in the site also require a separate shutdown-link audit before retiring the old domain.
