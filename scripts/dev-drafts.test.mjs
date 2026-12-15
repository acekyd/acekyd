import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { prepare, sync } from './dev-drafts.mjs'

const source = slug => readFileSync('content/posts/2026/' + slug + '.md', 'utf8')
const posts = ['everybody-has-to-design', 'why-are-we-treating-personal-agents-like-social-networks']
const drafts = posts.map(slug => prepare('2026/' + slug, source(slug)))

test('the two blog posts have one cover each, absolute links and original attribution', () => {
  for (const [i, draft] of drafts.entries()) {
    assert.equal(draft.published, false)
    assert.equal(draft.canonical_url, 'https://adewaleabati.com/posts/2026/' + posts[i])
    assert.ok(draft.body_markdown.includes(draft.canonical_url))
    assert.ok(draft.body_markdown.length > 3000)
    assert.match(draft.main_image, /^https:\/\/adewaleabati.com\/images\//)
    assert.ok(!draft.body_markdown.includes(draft.main_image))
    assert.equal(draft.body_markdown.match(/!\[.*?\]\(https:\/\/adewaleabati.com/g)?.length || 0, i ? 3 : 0)
  }
})

test('filters publication state, external originals, opt-outs, old posts and unrelated topics', () => {
  const post = source(posts[0])
  for (const line of ['published: false', 'published: true\nexternal_url: https://example.org', 'published: true\ndevto: false', 'published: true\ncanonical_url: false'])
    assert.equal(prepare('2026/' + posts[0], post.replace('published: true', line)), undefined)
  assert.equal(prepare('2026/older', post), undefined)
  const future = post.replace('2026-09-04', '2027-01-01')
  assert.ok(prepare('2027/new', future))
  assert.equal(prepare('2027/travel', future.replace(/^tags:.*$/m, 'tags: [travel]')), undefined)
})

test('two runs create exactly two drafts and preserve edits and publications', async () => {
  const saved = []
  const api = async (path, article) => {
    if (path === 'users/me') return { username: 'acekyd' }
    assert.equal(path, 'articles')
    assert.equal(article.published, false)
    const result = { ...article, id: saved.length + 1, username: 'acekyd', slug: 'test' }
    saved.push(result)
    return result
  }
  const run = () => sync(drafts, true, api, async () => [...saved], async () => {})
  await run()
  assert.equal(saved.length, 2)
  saved[0].title = 'Manual edit'
  saved[1].published = true
  await run()
  assert.equal(saved.length, 2)
  assert.equal(saved[0].title, 'Manual edit')
  assert.equal(saved[1].published, true)
})

test('fails closed on a different account or missing deployment', async () => {
  await assert.rejects(sync(drafts, true, async () => ({ username: 'other' })), /Expected/)
  await assert.rejects(sync(drafts, false, undefined, undefined, async () => { throw Error('offline') }), /offline/)
})
