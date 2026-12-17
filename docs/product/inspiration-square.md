# Inspiration Square

The default publication build includes a closed landing page and retains the private research submission route. It generates no deployed function and does not access storage. No live account, external service, model calls or additional plan is required for the loopback implementation.

## Local shared service

Run `pnpm build`. In a private directory outside the checkout, choose a fresh state filename. Start the server with:

```sh
UNILANGUAGE_INSPIRATION_LOCAL=1 node scripts/serve-inspiration.mjs serve /private/path/ideas.json
```

Open the loopback URL printed by the server. Browser sessions on that server share the same persisted list. This development server intentionally binds to loopback. Omitting the environment switch keeps both the endpoint and interactive page closed. To mark a test view as fictional, explicitly set `UNILANGUAGE_INSPIRATION_DEMO=1` and use a disposable local store with fictional entries.

The file ends in mode 0600. Use a private parent directory. A process lock provides single-writer storage and is removed on normal shutdown. After an abnormal exit, remove the lock and any leftover private temporary file only after verifying that the process has stopped. Do not put the state, credentials, private reports or backups in the Git repository or publication directory.

## Public and private routes

The square accepts plain text about language in space and HTTP(S) links to music or visual art. Work links require a short explanation connecting the work to vocabulary, symbols, sound or cross-language communication in space. A blank pseudonym appears as a localized anonymous visitor label. The art recommendation page links directly to the same public composer. Its existing private review form remains separate, as do formal research submissions.

Links are parsed and normalized server-side. Credentials in URLs, literal IP addresses, local names and non-default ports are rejected. No server fetch, redirect check, content verification or embedded media is used. Opening the externally hosted work is a reader action. Links can change after publication. Matching normalized links, ignoring fragments, are treated as duplicates within the retained store. Withdrawn records retain their duplicate fingerprint. An edit excludes its own record from the comparison; it may still collide with a different retained record. For work shares, editing the title, description or connection does not change the link fingerprint.

## Community topics

Public shares receive topic labels from their share type and explicit terms in the title, body or connection. Vocabulary, symbols, music and writing design can overlap. Other ideas is the fallback. Labels are calculated on read and after edits, so older shares need no migration. Labels organize the community list. Research records and formal publication workflows stay separate.

## Controls and moderation

A ten-minute signed preview binds the exact text, work type, link and connection, pseudonym, credential hash and current edit version. The proof remains valid when the client IP changes during confirmation. Client IP still applies to rate limits and reports. Publish requires explicit consent. The browser generates a high-entropy editing code and shows it privately before confirmation. To create an idea it sends only the hash. After saving the code, you can use it to load, edit or withdraw an idea even if the confirmation response never arrives. A lost code cannot be recovered by the site. Recheck the list or load the idea with the saved code before retrying an ambiguous publish response. The same creation proof cannot make a second record. An edit retains the original pseudonym. Withdrawn text and links are erased from the current store and no longer appears in listings. Private backups and copies others made before withdrawal remain outside the public list.

The service bounds request size, request rate, daily accepted mutations, total records, per-source writes and per-item reports. Public responses are uncached and expose only the current public version. Sources are keyed pseudonymously for limits. The loopback service trusts the direct socket peer and does not trust forwarding headers. Repeated characters, a high link count, very low-signal connection text, or signs of exposed contact details or access codes send an item to private review. Edits use the same checks. Correcting a held item does not override its private review status. Three distinct sources reporting an item hide it pending review. These checks are mechanical and do not establish accuracy, safety, rights, or academic value. No AI screening service is connected. Netlify AI Gateway inference consumes credits on credit-based plans. The account plan and hard spending cap remain unverified. [Netlify AI pricing](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/pricing-for-ai-features/)

With the server stopped, only the operator with filesystem access may run `node scripts/serve-inspiration.mjs reports /private/path/ideas.json`. Review the report privately, then use `node scripts/serve-inspiration.mjs moderate /private/path/ideas.json ITEM_ID restore` or `withdraw`. Private reports have no public endpoint. Restore requires a held item and increases the edit version. Research submissions remain a separate manual editorial workflow.

## Production gate

Netlify Functions, web requests and bandwidth consume credits. Application quotas bound accepted operations and storage. Rejected requests may still consume platform credits. Confirm the existing team’s available credits and that automatic recharge is off. Verify that the configured network limits are effective on the current plan, and confirm the team cannot incur additional fees for this feature before turning it on.

Only after a separate activation approval and verified hard billing controls, set `INSPIRATION_ENABLED=1` and `INSPIRATION_NO_EXTRA_FEES_VERIFIED=1` in both build and function scopes. With no `INSPIRATION_STATE_KEY` configured, the first valid preview initializes the private site-wide Blob with a server-generated 32-byte random key. The key is saved with `onlyIfNew` before a proof is returned. A simultaneous initialization loser receives 409 and can preview again with the saved key. Listing, invalid requests and non-production or unpublished deployments do not initialize the store.

An existing Blob always retains its signing key. An optional legacy `INSPIRATION_STATE_KEY` in the Functions scope can pin that key. If supplied, it must be a valid base64url key and must match existing state. A mismatch or malformed state fails closed. Restore the complete Blob from a private backup after accidental deletion. A missing Blob otherwise starts fresh at the next valid preview, losing previous entries and proofs. This site-wide Blob contains private moderation data and the signing key. Keep exports private. The production build creates a function only when enabled in the production context. The function also requires the currently published production deploy, canonical `https://language.vu` and a trusted platform client IP before accessing Blobs. The fee-verification switch records an operator decision. It does not enforce a platform spending cap. Legacy enablement by itself will no longer activate the square. The default build does not create the function. A disabled handler does not initialize Blobs.

The adapter reads one bounded object with strong consistency, and writes by `onlyIfNew` or `onlyIfMatch` at most once per operation. Records and per-day quotas commit atomically. Conflicts return 409 for explicit review. Edits have their own quota and authenticated withdrawal does not consume new-post slots. The feed includes all eligible entries within the 200-record cap. At the cap the operator must review retention before admitting more entries. A platform per-source rate limit is declared for the function and must be verified after approved deployment.

An authorized operator can run `node scripts/moderate-inspiration-netlify.mjs reports` or `node scripts/moderate-inspiration-netlify.mjs moderate ITEM_ID restore|withdraw`, with the existing site ID and authorized Netlify access token in environment variables. The CLI reads the private state key from Blobs and checks any optional legacy key for a match. The CLI uses official Blob access and strong conditional writes. Keep report output private. There is no public moderation endpoint. After activation is approved, verify public list and withdrawal behavior, credentials, cache headers and moderation on the deployed service using synthetic records. Mock tests do not verify the account’s billing or runtime routing.

Local browser checks use a real temporary file shared by two browser sessions. Adapter tests use an in-memory stand-in for Netlify Blobs to verify conditional writes and disabled access without invoking a hosted service. Neither test establishes live plan pricing, a hard spending cap, or hosted routing.
