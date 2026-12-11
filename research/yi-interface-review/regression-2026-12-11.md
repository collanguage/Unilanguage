# PR #43 regression record

Date: 2026-12-11. Tested source: e2036f2de0a603facac877470f49bd605b3064bf.

## Automated checks

- Project test script (node scripts/run-tests.mjs), Ubuntu / Node 24.24.0: 419 passed, 0 failed, 0 skipped.
- Project validate script sequence, executed directly with Node on Windows: passed.
- node scripts/publication-build.mjs: passed, 712 tracked files; schema and evidence/editorial gates passed.
- Initial Windows suite: 409 passed, 10 environment failures (python3 executable name and POSIX 0600 permissions). No security checks were relaxed. All 419 passed after preparing clean Linux dependencies.
- Linux dependencies were installed in a disposable directory with npm --ignore-scripts --package-lock=false; this did not change the repository lockfile. This run is not a frozen-lockfile install verification.

## Actual built-page browser checks

- Served publication dist locally, without deployment or public writes.
- Yi preparation page switched through English, bilingual, French, simplified Chinese and traditional Chinese via existing controls.
- All three sourced names remained exact, lang=ii and original-copy protection retained in every mode; local Yi font loaded.
- All 11 untranslated records remained untranslated in every mode.
- Phone viewport: no horizontal overflow observed (reported innerWidth 372, document scrollWidth 357).
- Chinese mobile screenshot saved locally; screenshot is from actual publication build, not the research mockup.

## Remaining checks

Browser automation permission review timed out and the retry also timed out after opening the language-book page. End-to-end browser search/comparison, cross-page/reload preference persistence and full responsive browser regression have NOT been completed in this round. The repository browser regression script was NOT run. Do not interpret the five-mode preparation-page check as a complete whole-site browser pass.

No product defect was established by the completed checks; no product or safety logic was changed. Unconfirmed translations remain pending native-speaker review. PR remains draft. No merge, deployment, AI activation, paid service or billing configuration change.
