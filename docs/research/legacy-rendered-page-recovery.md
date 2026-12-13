# Recovery of the ten API-empty historical pages

Read-only public follow-up dated 2026-12-13. All ten requests returned HTTP 200. The Oxygen builder put the visible content in its rendered layout, outside the WordPress API body. The API-empty hash is retained; a separate rendered-source SHA-256 and selected element IDs record the recovered text. Raw snapshots remain local.

| Old ID | Page | Recovered state | Text characters | Local links from saved first screen |
|---|---|---|---:|---:|
| 20562 | Test | utility-replaced | 0 | 0 |
| 406 | 法汉词汇表 | rendered-directory | 5 | 20 |
| 29 | 英汉词汇表 | rendered-directory | 5 | 20 |
| 12 | 说明文章 | rendered-directory | 23 | 10 |
| 13 | 联系我们 | rendered-body-migrated | 159 | 0 |
| 14 | 合作伙伴 | rendered-body-migrated | 26 | 0 |
| 15 | 关于我们 | rendered-body-migrated | 909 | 0 |
| 16 | 广告合作 | rendered-body-migrated | 407 | 0 |
| 18 | 学习资源 | rendered-body-migrated | 1241 | 0 |
| 19 | 首页 | rendered-body-migrated | 316 | 0 |

Six pages retain historical body text; three are reconstructed directories; one is a search-test interface without an independent article. The original Glossary page (31279), already linked to the complete local archive, is outside this ten-page follow-up.

The English and French directory snapshots expose 20 glossary links each; the old blog snapshot exposes ten article links. Those 50 source links are reconciled to existing local source IDs. Old filtered result totals are not represented as complete captured lists. The full 2,573-record archive remains separately accessible.

## Preserved boundaries

- Historical public contact text is plain archived text; no original form or sending function is restored. Its currency is unverified.
- Advertising amounts are original historical text, not a current offer. No subscription, billing or payment function is enabled.
- Latin placeholder partner names are excluded, not presented as real companies.
- Learning-resource pages retain original titles/text and 18 source video links. Links remain marked unverified for current availability; videos are not embedded.
- The home page retains its actual vocabulary introduction, not the old search/navigation shell or scripts.
- All 142 glossary records with empty original bodies remain unchanged.

## Remaining quotation follow-up

Three German original-poem portions (586 source characters total) were restored from the existing old-site text after identifying Heinrich Heine, *Auf Flügeln des Gesanges*, in *Buch der Lieder* (1827), pp. 117–118. [The early-edition transcription and scans](https://de.wikisource.org/w/index.php?title=Auf_Fl%C3%BCgeln_des_Gesanges&oldid=4064468) provide traceable source attribution; [the author record](https://de.wikisource.org/wiki/Heinrich_Heine) identifies Heine (1797–1856). The site preserves its existing spelling rather than claiming a verbatim edition transcription. No recording, score, modern arrangement or unidentified modern Chinese translation is imported.

Article 24211 now retains 175,170 exact source characters (133,897 more than the initial 41,273-character excerpt). Twenty-five held intervals remain, but three now cover only the unidentified Chinese translation portions, with the German original portions restored. Other unconfirmed modern translations, dictionary excerpts and reprints remain omitted with reasons.

## Image follow-up

The original Flickr photo ID resolves to [Oies des neiges, Jean-François N.](https://www.flickr.com/photos/jfnature/33162053293/). The work page itself states **All rights reserved**, also reflected in its photo model. It is now marked permission-required, not reusable or owned by the site author. Source page SHA-256: `e858eba155c2a6822016d01b1dfa8ad93c203a0d50b6097ee539bb31391f6616`.

The [Displate work page](https://displate.com/displate/38072) identifies **The Moon and Stars**, **Jill Battaglia**. Its image identifier `f8faca9bf488e3be538e19385450145f` matches the old embedded URL. This confirms identity/attribution, not site reuse permission. The old image URL still returns 404; no substituted asset is presented as the old original. Source page SHA-256: `b0925db8bcc8d4e1612a19de34d34dffd4002e215ab818c6a537c73b3edd0bec`.

The 131 WordPress media records remain backup-only with individual reasons. Of the 64 external image URLs, one is explicitly permission-required and 63 remain unconfirmed; none is embedded. The earlier backup tally remains 19 successful original-image retrievals and 45 unavailable original-image URLs. No fees or license purchases.

## Evidence, checks and release boundary

Supplementary local evidence ZIP: `languagesbook-page-recovery-evidence-2026-12-13.zip`, 405725 bytes, SHA-256 `f1dfd54371015d74b4c5bbbf3464897d8dbff28c3164aef4dd83f1010956bde9`. Integrity checked; neither snapshots nor ZIP are published in the repository.

431 Linux tests passed, zero failures/skips; build gates passed. Independent reconciliation verifies all ten rendered-page hashes and the selected section text against saved HTML, in addition to prior archive checks. Across 224 reader pages, 7,196 local links/fragments passed. Browser checks cover Chinese mobile recovery list and original about text, directory-to-card navigation, five reading modes and requested 320/390/768/1440 widths without overflow.

Draft PR #45 only. No main merge, deployment, old-site changes/shutdown, AI activation, new dependencies or new paid services. Keep `[skip netlify]`. Remaining unconfirmed quotations and image permissions are explicit; no claim of complete WordPress restoration or retirement readiness.
