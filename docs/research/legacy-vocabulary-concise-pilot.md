# Early vocabulary: concise reading pilot

This is a twelve-note author archive reader, linked from Jinkai Liu’s Vocabulary. It does not create new Language Book identities or promote evidence, publication or review status. The old WordPress site is unchanged.

## Source and preservation

Source: the public languagesbook.com REST snapshot collected on 2026-12-12. Each selected note retains its original title, body wording, original URL, modification date and SHA-256 of its source HTML in `data/legacy-vocabulary.v1.json`. HTML is converted to escaped text, with whitespace normalized. The twelve titles and bodies were compared against that snapshot with exact equality after the same whitespace conversion. No old HTML, scripts, embedded players or tracking resources execute in the reader.

Selected old IDs: abide 11439; advertise 11226; advice 11228; Aegean Sea 33312; after 1174; aglow 30464; horizon 36191; sea 3155; soleil 7813; sound 1125; universe 16399; water 2075.

The concise line is the original title, rather than a newly inferred dictionary definition. Credit remains 劉金凱. Original notes retain their language in every reading mode. Interface labels support English, Chinese, bilingual, French and Traditional Chinese using the existing reader system.

## Art and research boundaries

Original prose, poetry and art associations are available in native disclosures. Where the original note names no music or artwork, the reader says so. The soleil music URL is retained as an original source link; its version and current availability remain explicitly unverified. No music files, paintings or new third-party embeds are added. The existing Bilitis art proposal is unchanged.

Every card labels its content as an unverified author exploration. Pronunciation, glosses, scientific and historical claims in the original notes have not been independently revalidated by this pilot. Sound resemblance does not establish common origin. Separate modern research entries are linked only where an existing page is present, with their own evidence boundaries unchanged.

## Validation

- Full Linux test suite: 422 passed, zero failures or skips, including three new archive/filter tests.
- Windows run: 412 passed; ten existing environment-dependent failures (POSIX private-file mode and python3 executable). Security assertions were preserved; the Linux run above verified them.
- Package validation sequence and publication build passed.
- Browser: five reading modes; 320, 390, 768 and 1280 viewport presets without horizontal overflow; A–Z focus/jump; original-phrase search; reset; no-results state; original, art and research disclosures. Chinese light-theme phone previews captured from the actual local publication build.

No services, dependencies, AI calls, uploads, storage or paid features are introduced. This remains a draft review change: no merge and no deployment. Use `[skip netlify]` on the commit and PR title.
