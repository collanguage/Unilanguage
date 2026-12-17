# Language Book 1 — editorial staging report / 语言书1整理阶段统计

Base / 基线: 0c2f3f1b5c0eccfcf13e7f9b15f46efa3a6b02f4 (PR #50 merge). 2026-12-17.

- 265 public-safe condensed candidate groups; 98 share an exact normalized headword with a previous volume; 167 have no exact prior headword match (not a claim of unique meanings or formal entries).
- Compared against all 2573 historical records and 349 Language Book 4 groups. 90 groups match archive headwords, 16 match volume 4 headwords; 140 groups match at least one prior headword or explicit alias. Headword counts intersect.
- Method: Unicode NFKC, trim, lowercase, literal matching of primary form and explicit semicolon-separated aliases. References preserve historical IDs and volume 4 anchors; exact-string comparison does not establish equivalent meanings, and fuzzy/sense-level deduplication remains pending.
- 5 groups have traceable specific French lexical evidence from TLFi; the remaining dictionary/etymology work and all cross-language hypotheses remain pending review. No new formal records or experiments promoted.
- Public scope: author research condensations only, not a full transcription. Complete original remains in the source conversation; no personal reflections or unattributed modern passages are included in this public repository. Further line-by-line completeness review and private verbatim archival export are still outstanding.
- Categories: P 78; M 30; C 46; Q 41; S 46; T 19; G 5. P phonetic, M morphology, C cultural, Q correction/contrast, S semantic, T transformation, G grammar.

中文：265 组公开安全的候选摘要；98 组与历史或第四卷词头重合，167 组未匹配既有完全词头，不等于新增正式词条。已对 2573 条历史词头、349 组第四卷词头逐一执行规范化完全匹配；90 组匹配历史词头，16 组匹配第四卷词头（两者有交集）；140 组至少有一个词头或明确别名匹配。相似义、变位、模糊匹配尚待核验。5 组特定法语词义/词源有 TLFi 来源，所有跨语映射待审。原始对话保留原文；本公开仓库不转载私人段落与来源不明的现代材料。完整性逐行复核与私有原文独立归档仍待完成。

No production deployment or merge authorized. Focused tests and generated preview only; full publication build requires a valid repository checkout and its dependencies.

Focused Node tests: both Language Book 1 and unchanged Language Book 4 tests passed (2/2); generated both LB1 preview HTML pages. Protected Dictionary source kept unchanged.
