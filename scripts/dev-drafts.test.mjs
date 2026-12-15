import { test } from 'vitest'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { prepare, sync } from './dev-drafts.mjs'

const source = slug => readFileSync('content/posts/2026/' + slug + '.md', 'utf8')
const posts = ['everybody-has-to-design', 'why-are-we-treating-personal-agents-like-social-networks']
const drafts = posts.map(slug => prepare('2026/' + slug, source(slug)))

test('the two blog posts have one cover each, absolute links and original attribution', () => {
  for (const [i, draft] of drafts.entries()) {
    assert.equal(draft.published, true)
    assert.equal(draft.canonical_url, 'https://adewaleabati.com/posts/2026/' + posts[i])
    assert.ok(draft.body_markdown.includes(draft.canonical_url))
    assert.ok(draft.body_markdown.length > 3000)
    assert.match(draft.main_image, /^https:\/\/adewaleabati.com\/images\//)
    assert.ok(!draft.body_markdown.includes(draft.main_image))
    assert.equal(draft.body_markdown.match(/!\[.*?\]\(https:\/\/adewaleabati.com/g)?.length || 0, i ? 3 : 0)
  }
})

test('filters publication state, external originals, opt-outs, and previous publications', () => {
  const post = source(posts[0])
  for (const line of ['published: false', 'published: true\nexternal_url: https://example.org', 'published: true\ndevto: false', 'published: true\ncanonical_url: false'])
    assert.equal(prepare('2026/' + posts[0], post.replace('published: true', line)), undefined)
  assert.equal(prepare('older', post, post), undefined)
  assert.ok(prepare('new', post, post.replace('published: true', 'published: false')).published)
  assert.ok(prepare('travel', post.replace(/^tags:.*$/m, 'tags: [travel]')).published)
  assert.ok(prepare('untagged', post.replace(/^tags:.*$/m, '')).published)
})

test('normalizes established labels and rejects unsupported embeds outside code', () => {
  const post = source(posts[0]).replace(/^tags:.*$/m, 'tags: [Web Development, Agentic AI, Developer Relations]')
  assert.deepEqual(prepare('new', post).tags, ['webdev', 'aiagents', 'devrel'])
  for (const embed of [':tweet{tweetId="123"}', ':youtube{#abc}', '::video']) {
    assert.throws(() => prepare('new', post + '\n' + embed), /Nuxt/)
    assert.ok(prepare('new', post + '\n```md\n' + embed + '\n```'))
  }
})

test('publishes by default, honors draft overrides and skips both on rerun', async () => {
  const pending = prepare('second', source(posts[1]).replace('published: true', 'published: true\ndevto: draft'))
  assert.equal(pending.published, false)
  const saved = []
  const api = async (path, article) => {
    if (path === 'users/me') return { username: 'acekyd' }
    assert.equal(path, 'articles')
    assert.equal(article.published, saved.length === 0)
    const result = { ...article, id: saved.length + 1, username: 'acekyd', slug: 'test' }
    saved.push(result)
    return result
  }
  const run = () => sync([drafts[0], pending], true, api, async scope => saved.filter(a => !scope || a.published === (scope === 'published')), async () => {})
  await run()
  assert.equal(saved.length, 2)
  saved[0].title = 'Manual edit'
  saved[1].body_markdown = 'Manual edit'
  await run()
  assert.equal(saved.length, 2)
  assert.equal(saved[0].title, 'Manual edit')
  assert.equal(saved[1].body_markdown, 'Manual edit')
})

test('fails closed on a different account or missing deployment', async () => {
  await assert.rejects(sync(drafts, true, async () => ({ username: 'other' })), /Expected/)
  await assert.rejects(sync(drafts, false, undefined, undefined, async () => { throw Error('offline') }), /offline/)
})

test('sends the chosen publication flag to DEV and verifies the returned state', async () => {
  const prior = globalThis.fetch
  const created = []
  globalThis.fetch = async (url, options) => {
    if (url.endsWith('users/me')) return Response.json({ username: 'acekyd' })
    assert.equal(url, 'https://dev.to/api/articles')
    assert.equal(options.method, 'POST')
    const { article } = JSON.parse(options.body)
    const saved = { ...article, id: created.length + 1 }
    created.push(saved)
    return Response.json(saved)
  }
  try {
    const manual = { ...drafts[1], published: false }
    await sync([drafts[0], manual], true, undefined, async scope =>
      created.filter(a => !scope || a.published === (scope === 'published')), async () => {})
    assert.deepEqual(created.map(article => article.published), [true, false])
  } finally {
    globalThis.fetch = prior
  }
})
