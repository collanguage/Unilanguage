# Inspiration Square

The publication build includes a closed landing page and retains the private research submission route. It does not include an API, datastore, function or function configuration. No live account, external service, model calls or additional plan is required for the loopback implementation.

## Local shared service

Run `pnpm build`. In a private directory outside the checkout, choose a fresh state filename. Start the server with:

```sh
UNILANGUAGE_INSPIRATION_LOCAL=1 node scripts/serve-inspiration.mjs serve /private/path/ideas.json
```

Open the loopback URL printed by the server. Browser sessions on that server share the same persisted list. This development server intentionally binds to loopback. Omitting the environment switch keeps both the endpoint and interactive page closed. To mark a test view as fictional, explicitly set `UNILANGUAGE_INSPIRATION_DEMO=1` and use a disposable local store with fictional entries.

The file ends in mode 0600. Use a private parent directory. A process lock provides single-writer storage and is removed on normal shutdown. After an abnormal exit, remove the lock and any leftover private temporary file only after verifying that the process has stopped. Do not put the state, credentials, private reports or backups in the Git repository or publication directory.

## Controls and moderation

A ten-minute signed preview binds the exact text, pseudonym, request source and current edit version. Publish requires explicit consent. Editing codes are high-entropy, shown once, sent only in request bodies and stored only as hashes. Save the code privately. A lost code or lost confirmation response cannot be recovered by the site. Recheck the public list before retrying an ambiguous publish response. An edit retains the original pseudonym. Withdrawn text is erased from the current store and no longer appears in listings. Private backups and copies others made before withdrawal remain outside the public list.

The service bounds request size, request rate, daily accepted mutations, total records, per-source writes and per-item reports. Public responses are uncached and expose only the current public version. Sources are keyed pseudonymously for limits. The loopback service trusts the direct socket peer and does not trust forwarding headers. Repeated text or a high link count sends an item to review. Three distinct sources reporting an item hide it pending review. These checks are mechanical and do not establish accuracy or safety.

With the server stopped, only the operator with filesystem access may run `node scripts/serve-inspiration.mjs reports /private/path/ideas.json`. Review the report privately, then use `node scripts/serve-inspiration.mjs moderate /private/path/ideas.json ITEM_ID restore` or `withdraw`. Private reports have no public endpoint. Restore requires a held item and increases the edit version. Research submissions remain a separate manual editorial workflow.

## Production gate

Netlify Functions, web requests and bandwidth consume credits. Local application quotas bound accepted operations and storage, while requests rejected by a deployed function can still consume platform credits. The current branch deliberately ships no production API, Netlify function, storage binding or activation flag. Before implementing or opening a public backend, verify a platform-level spending boundary with automatic recharge disabled, a trusted production client identifier, and a durable store with atomic conditional updates and restricted moderation. Re-run the shared-storage, concurrency, abuse and cache checks against that backend before opening public writes.
