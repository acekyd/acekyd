# DEV drafts

Set the repository Actions secret `DEVTO_API_KEY` with a DEV API key for @acekyd. Keep it out of Git. The first run covers Everybody has to design and the personal agents article.

Pushes to main touching post Markdown or the workflow run Prepare DEV drafts. Run it manually on main to recover after a delayed deploy or missing secret. The script waits up to ten minutes in Actions for the original canonical page and checks the images. Review drafts at https://dev.to/dashboard. Publishing stays manual.

Use year/slug.md under content/posts with published set to true. From 2026-12-15 onward, technical tags qualify automatically. Set devto to true for other topics or false to skip a post. Existing DEV titles and canonical links are skipped across drafts and published posts. Edits stay on DEV. Deleting a draft makes it eligible again unless you opt out in the source.

With Node 24 and dependencies installed, run `node scripts/dev-drafts.mjs` to check eligible articles against the live site without writing to DEV. Run `node --test scripts/dev-drafts.test.mjs` for offline tests. Only `--create` writes drafts.
