# Unilanguage

**Language, a System.**

**语言，一个系统。**

## V1 release · V1 发布

V1 went live at [language.vu](https://language.vu/) on November 29, 2026 (Toronto time). The original planning target was December 7, 2026.

V1 已于 2026 年 11 月 29 日（多伦多时间）在 [language.vu](https://language.vu/) 发布。原规划目标日期为 2026 年 12 月 7 日。

## Language Book Entry Schema v1.0 + Semantic Mapper Data Foundation

Dataset Expansion v1 now also includes a reviewed `abdomen → 肚子` record. It preserves `abdomen ↔ 肚 dù` as a low-confidence phonetic-semantic candidate, keeps Latin `abdōmen` separate from the `domus/dominus` family, and labels `dome/domain/control` as cognitive or speculative association rather than etymology. Typed `related_words` let the Mapper display genuine derivatives and non-historical associations separately.

Language Book is a cross-language comparable semantic database, not a proof that all languages share one historical origin. `data/language-book.v1.0.json` is the canonical browser dataset and `data/language-book-entry.schema.v1.json` defines its machine-readable contract. Entry publication, mapping status, historical relation, evidence tracks and literary status are independent.

Semantic Mapper, Dictionary and Search consume the same `search_terms` and structured entries. Dataset v1.2.23 contains 40 records (product release 1.2.30). HORSE · 马 mǎ adds one independently sourced Chinese Cultural Classification Candidate / D; standard translation is Supported and historical relation Not claimed. See `docs/research/horse-source-audit-v1.md`. NEW → 牛 niú adds one Draft entry with Candidate / D / Low confidence mapping and Historical Relation: Not claimed. Its indirect cultural bridge is not lexical equivalence; see `docs/research/new-niu-source-audit-v1.md`. English and French browse forms are alphabetized; the Chinese browse index shows one concise preferred form per unified record in Xinhua-style stroke order. Full synonyms remain searchable and preserved inside each record. Sky displays `sky ↔ 盖 gài · 天空`; Universe displays `universe ↔ 斡 wò · 宇宙`; Sound displays `sound ↔ 声 shēng · 声音`; Abdomen displays `abdomen ↔ 肚 dù · 肚子`; Aback displays `aback ↔ 背 bèi · 吃惊地` and publishes “文明在你背后.” The existing abash record is corrected in place to center BASH ↔ 拍 pāi, with Supported standard translations and a separately graded bash ↔ 拍 Candidate / C / Low confidence mapping. ABASH displays its separate 怕 pà candidate and supported standard meanings, followed by Active Association → BASH; translation, mapping, historical relation and active association statuses remain independent. Exact abash/窘迫 queries show related standard meaning and historical correction, retaining the same ID and page. The b-p-m-f hypothesis links to a planned positive/negative/control experiment; 拿砖拍他 remains an Original Author Usage Observation, not verified Tianjin evidence. Chinese historical readings and literary/raw notes remain independent. Featured forms and standard translations remain distinct, and historical boundaries are independently graded. The existing Universe record retains its Schema v1.0-compatible `root_level_mapping` extension. Legacy Website Import Batch 001 processes the first 20 source pages from the `languagesbook.com` English glossary into 14 new unified records, merges four sources into existing records, combines the two legacy `abbreviate/abbreviation` pages, and defers the unclear `cun，存` item to the Research Queue. No imported resemblance claim is automatically established. Original Jinkai Liu notes, independent historical evaluation, four evidence tracks, counterevidence and priority scores remain separate. Rebuild with `scripts/build-language-book-v1.mjs`, validate with `scripts/validate-language-book-v1.mjs`, and run the full test suite.

ABANDON separates its historical semantic path from the meaning-first bandon ↔ 办 cross-language Candidate. Consonant groups predict source-to-Chinese correspondences; they do not constrain a Chinese path. Independent evidence, seven-step method and dialect/history boundaries are documented in [the ABANDON method record](docs/abandon-semantic-network-v1.md). Prior notes and candidates are preserved; global Mapper UI is unchanged.

## Package F · Candidate Source Verification + Human Review v0.1

Package F keeps the Package E canonical dataset unchanged and prepares exactly its 19 candidates for human review. `data/candidates/package-f-review-queue.v0.1.json` records source type, exact locator, access/version details, supported and unsupported claims, four separated evidence tracks, conflicts, provisional confidence/mapping level, and an unsigned checklist. `candidate-review.html` renders the queue without any automatic review or publication action. Run `node scripts/validate-package-f.mjs` and `node --test tests/package-f.test.cjs`.

## Package G · Review Decision + Publication Gate v0.1

Package G adds an auditable decision register without changing Package F’s 10 Candidate / 9 Needs Evidence intake result. All 19 human decisions remain Pending and all publication gates remain Not Eligible because no named reviewer or publisher has signed. `review-decisions.html` shows evidence completeness, decision reasons, separate release eligibility, checklists, and audit history. Rebuild with `scripts/build-package-g-review.mjs` and validate with `scripts/validate-package-g.mjs`; Reviewed and Published are enforced as independent human gates.

---

# What is Unilanguage?
# 什么是 Unilanguage？

Unilanguage is an open semantic language protocol designed to build a unified framework for multilingual understanding.

Unilanguage 是一个开放的语义语言协议，旨在建立一个跨语言统一理解框架。

---

# Vision
# 愿景

Our goal is to create a semantic protocol that enables:

我们的目标是建立一种语义协议，实现：

- Human–Human communication
  人与人之间的沟通

- Human–AI communication
  人工智能与人的沟通

- AI–AI semantic interoperability
  人工智能之间的语义互操作

- Future multilingual knowledge systems
  面向未来的多语言知识系统

---

# Project Structure
# 项目结构

## Protocol Book（协议之书）

Defines the semantic protocol and its rules.

定义语义协议及其规则。

---

## Language Book（语言之书）

A multilingual semantic dictionary.

一个多语言语义词典。

---

## UTP Lab

Unilanguage Translation Protocol Laboratory.

共通语言翻译协议实验室。

---

# Website
# 官方网站

https://language.vu

---

# Roadmap
# 路线图

Current

当前阶段

- Website
- GitHub
- SEO

Next

下一阶段

- Protocol Book
- Language Book
- UTP Lab
- Knowledge Graph
- AI Semantic System

---

# Contributing
# 欢迎参与

We welcome contributions in:

欢迎参与：

- Linguistics（语言学）
- Semantic Mapping（语义映射）
- Translation（翻译）
- AI
- Knowledge Graph（知识图谱）
- Literature（文学）

---

Copyright © 2026 Unilanguage

Legacy Recalibration 001 upgrades the existing ABBEY record without changing counts or Mapper UI. [Report, reusable template and next-record queue](docs/legacy-entry-recalibration-001.md).

[Chinese Evidence Source Policy v1.0](docs/standards/chinese-evidence-source-policy-v1.0.md): 逐 claim 区分现代义、历史义、字形、音韵、书证与拟音；无法取得具体条目时标 pending，不伪造页码或内容。

ABHOR featured recalibration v1.3: `ABHOR ↔ 火 huǒ` is the Featured Phonetic-Semantic / Dialectal-Affective Candidate (D / Low). Standard Translation: 憎恶 / 厌恶. Modern Standard Semantic Mapping: `ABHOR → 恶 wù` (Supported / A; semantic High, sound Low). Diachronic Semantic Mapping: `HORRĒRE → 骇 hài` (Candidate / C / Medium). Jinkai Liu’s author-attested dialect observation remains separate from Independent evidence pending; Region pending identification. Historical Relation: Not claimed. Featured Mapping is selected per entry and may differ from Standard Translation; selection must state whether its strength is phonetic, semantic, cognitive, dialectal, or cultural. See `docs/research/abhor-huo-source-audit-v1.md`.

ABDICATE recalibrates existing `LB-en-abdicate-036`: modern 退 tuì / 退位, historical-unit dicāre ↔ 啼 tí (D/Low), secondary 谛 rejected by meaning first. See `docs/research/abdicate-source-audit-v1.md`; no new record or Mapper UI change.

ABDICATE featured presentation now uses `ABDICATE ↔ 啼 tí` (historical DICĀRE / DIC- candidate, D/Low). Standard translation 退位 and modern semantic mapping ABDICATE → 退 tuì remain independent; no candidate upgrade or Mapper UI redesign.
