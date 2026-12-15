# Cross-post live articles to DEV

The main branch workflow uses the DEVTO_API_KEY Actions secret for @acekyd. Each new Markdown post under content/posts (slug.md or year/slug.md) with published set to true, including a draft changed to true, is published on DEV once its canonical page and local images are live. All topics qualify. The script checks for up to ten minutes in Actions.

Set `devto: draft` to create an unpublished DEV copy or `devto: false` to skip. External articles and custom canonicals pointing elsewhere are excluded. Existing DEV drafts and publications matching the title or canonical URL are preserved. Edits to previously published site articles do not trigger cross-posting.

Use the manual action on main with the post slug to retry a failed deployment or import an older post. This publishes immediately unless the post opts out or requests a draft. Convert Nuxt components to portable Markdown before cross-posting.

With Node 24 and dependencies installed, run `POST_SLUG=2026/everybody-has-to-design node scripts/dev-drafts.mjs` for a read-only check. Only `--create` writes to DEV. Run `npm test` for offline tests.
