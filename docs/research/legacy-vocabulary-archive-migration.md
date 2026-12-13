# Complete vocabulary archive and historical library migration

The twelve-note concise reader links to all 2,573 unique glossary identities in the public languagesbook.com snapshot dated 2026-12-12 (America/Toronto). Archived originals remain separate from reviewed Language Book entries.

## Reconciled text and citations

- 2,428 records contain text: 2,326 previously migrated originals plus 71 restored author originals, 30 explicitly labeled author excerpts and one separately credited classical quotation.
- All 105 nonempty records previously held by length/quotation flags have a recorded migration decision. Length and the word “lyrics” alone are not reasons to suppress the author’s own poems.
- Three explicitly third-party reprints remain withheld; 142 records retain an “original body empty” explanation without invented text. These 145 records keep their source identities and titles.
- Five review JSON files record the decision, omitted material, exact normalized-text source spans and original HTML SHA-256 for each reviewed record. The independent reconciliation reconstructs every migrated full text/excerpt from the public backup. See `legacy-105-source-review.md` for the 105-item decision table.
- Source/quotation separation is not academic verification of pronunciation, etymology, medical/scientific assertions or external-link availability. Art associations remain separate from research evidence. Original multilingual wording remains unchanged in translated interfaces.

## Historical articles, pages and media

`legacy-library.html` links to 19 articles and 11 pages, each retaining its original ID. Eighteen articles retain full normalized text; one mixed-source article (24211) now retains reviewed author passages throughout the article, with 25 quotation/translation passages explicitly omitted. All 1,513 source paragraphs were separated; 175,170 source characters are retained, including 133,897 newly recovered characters. See `legacy-tail-media-review.md`. Long articles are split into bounded static reading pages with previous/next links. One old glossary directory points to the complete new archive index; the ten API-empty pages have now been recovered as six historical body pages, three first-screen directories and one search-test interface. Separate rendered-source hashes document the recovery. No contact/policy text is presented as current site policy.

All 131 original media files were downloaded and SHA-256 verified locally (96,165,581 bytes). Four Chinese-name URLs required percent encoding; none remained unavailable. The public media inventory records ID, title, media type, byte count, hash and backup-only status. Images are not re-published until authorship/reuse scope is established. This avoids assuming that old-site ownership grants rights to every painting, logo or photograph.

The local public-plus-media ZIP is 106,985,832 bytes, SHA-256 `1acddf9eadf05a4bedea8b062825e86235aa7f9602eb0e6da6f9129dd64e6c53`. It contains the public objects, saved public HTML and all 131 original media files with manifests. ZIP integrity was checked. It is outside the checkout and is not uploaded to the public repository.

## Reader and validation

The existing `legacy-vocabulary.html` concise-reading entrance now includes all 2,573 records, replacing the twelve-sample landing page. Search includes original body/excerpt text as well as titles and forms. The existing archive-index URL remains compatible. Accent-normalized A–Z groups link to all 2,573 stable identities across 68 pages of at most 50 cards. Inline original/excerpt, art and research disclosures remain separate. No archive reader button relies on the old domain. All original text is HTML-escaped; third-party scripts/embeds are not executed. No new dependencies or paid services.

- Full Linux suite: 431 passed, zero failures or skips.
- Package validation and publication build passed.
- Independent backup reconciliation: 2,573 title/hash identities, 2,428 exact full-body/excerpt checks, 30 article/page hashes and text spans, 131 media hashes.
- 224 reader pages: 9,787 local links/fragments checked, zero missing targets.
- Browser: five reading modes; requested 320/390/768/1440 widths without horizontal overflow; cross-page language/appearance persistence, index search to an author-excerpt card, inline disclosure, Chinese mobile previews.

## Remaining boundary

Do not close the old site yet. Article 24211 now has paragraph-level migration decisions, with 25 unconfirmed quotations/translations retained only in the local backup. Media display rights remain unresolved. The ten API-empty page identities are now accounted for; see `legacy-rendered-page-recovery.md`. The article also contains 64 distinct external image URLs (69 occurrences), separate from the 131 WordPress uploads: 19 images additionally backed up, 45 unavailable in this check. None has confirmed reuse permission. The public snapshot lacks the WordPress database, users, plugins and server configuration, so it is not a complete restoration backup. A separate site-wide old-domain citation audit is needed before retirement.

Draft PR #45 only. No old-site edits, main merge, deployment, AI activation, new paid service or fee-setting changes. Commit and PR title retain `[skip netlify]`.

Follow-up: three German original-poem portions are now restored with Heinrich Heine attribution; their unknown Chinese translations remain held. The Flickr image is explicitly permission-required; Displate work identity is confirmed without reuse permission. All 142 empty glossary notices remain intact.
