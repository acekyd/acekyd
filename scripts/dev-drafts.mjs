import { readFileSync, readdirSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'
import { parse } from 'yaml'

const site = 'https://adewaleabati.com'
const pilot = ['2026/everybody-has-to-design', '2026/why-are-we-treating-personal-agents-like-social-networks']
const tagMap = { softwaredevelopment: 'programming', agents: 'aiagents' }
const tech = new Set('ai aiagents agents programming design webdev javascript typescript python devrel mcp opensource softwareengineering machinelearning llm'.split(' '))

export function prepare(slug, source) {
  const match = source.replaceAll('\r\n', '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) return
  const meta = parse(match[1])
  const url = site + '/posts/' + slug
  if (meta.published !== true || meta.external_url || meta.devto === false ||
      (meta.canonical_url != null && ![true, url].includes(meta.canonical_url))) return
  const tags = [...new Set((meta.tags || []).map(tag => {
    const key = String(tag).toLowerCase().replace(/[^a-z0-9]/g, '')
    return tagMap[key] || key
  }).filter(Boolean))].slice(0, 4)
  if (!pilot.includes(slug) && (!(meta.date >= '2026-12-15') ||
      (meta.devto !== true && !tags.some(tag => tech.has(tag))))) return

  const cover = meta.cover_image && new URL(meta.cover_image, url).href
  let body = match[2].trim()
  if (/^---(?:\s|$)/.test(body) || /^::[a-z]/mi.test(body)) throw Error('Review unsupported markup in ' + slug)
  body = body.split(/(^```[^\n]*\n[\s\S]*?^```[^\n]*$)/gm).map((part, i) => i % 2 ? part :
    part.replace(/(\]\()((?:\.{0,2}\/|images\/)[^\s)]+)/g, (_, prefix, path) => prefix + new URL(path, url).href)
  ).join('')
  if (cover) body = body.replace(/^!\[[^\]]*\]\(([^)]+)\)\s*/, (whole, image) => image === cover ? '' : whole)
  if (!meta.title || !body || /^---(?:\s|$)/.test(body)) throw Error('Check content in ' + slug)
  return { title: meta.title, tags, main_image: cover, canonical_url: url, published: false,
    body_markdown: body + '\n\n*Originally published on [adewaleabati.com](' + url + ').*' }
}

async function dev(path, article) {
  const response = await fetch('https://dev.to/api/' + path, {
    redirect: 'error', signal: AbortSignal.timeout(30000),
    headers: { 'api-key': process.env.DEVTO_API_KEY, Accept: 'application/vnd.forem.api-v1+json', 'Content-Type': 'application/json' },
    ...(article && { method: 'POST', body: JSON.stringify({ article: { ...article, published: false } }) })
  })
  if (!response.ok) throw Error('DEV ' + path + ' returned ' + response.status)
  return response.json()
}

async function inventory(scope = 'all') {
  const articles = []
  for (let page = 1; ; page++) {
    const batch = await dev('articles/me/' + scope + '?per_page=100&page=' + page)
    if (!Array.isArray(batch)) throw Error('Invalid DEV response')
    articles.push(...batch)
    if (!batch.length) return articles
  }
}

export function exists(articles, draft) {
  const normalize = value => value?.trim().toLowerCase().replace(/\/$/, '')
  return articles.some(a => normalize(a.canonical_url) === normalize(draft.canonical_url) ||
    normalize(a.title) === normalize(draft.title))
}

async function checkLive(article) {
  const url = article.canonical_url
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) })
  if (!response.ok || !(await response.text()).includes('rel="canonical" href="' + url + '"'))
    throw Error('Waiting for canonical page ' + url)
  const images = [article.main_image, ...Array.from(article.body_markdown.matchAll(/!\[[^\]]*\]\(([^) ]+)/g), m => m[1])]
  for (const image of images.filter(Boolean)) {
    if (new URL(image).origin !== site) continue
    const asset = await fetch(image, { method: 'HEAD', signal: AbortSignal.timeout(15000) })
    if (!asset.ok || !asset.headers.get('content-type')?.startsWith('image/')) throw Error('Missing image ' + image)
  }
}

export async function sync(drafts, create, api = dev, list = inventory, verify = checkLive) {
  if (create && (await api('users/me')).username?.toLowerCase() !== 'acekyd') throw Error('Expected @acekyd')
  const known = create ? await list() : []
  const deadline = Date.now() + (create && process.env.GITHUB_ACTIONS ? 600000 : 0)
  for (const draft of drafts) {
    if (exists(known, draft)) {
      console.log('Already on DEV', draft.title)
      continue
    }
    for (;;) {
      try { await verify(draft); break } catch (error) {
        if (Date.now() >= deadline) throw error
        await sleep(30000)
      }
    }
    console.log('Verified', draft.canonical_url, draft.tags, draft.body_markdown.length)
    if (!create) continue
    if (exists(await list(), draft)) continue
    const saved = await api('articles', draft)
    const result = (await list('unpublished')).find(a => a.id === saved.id)
    if (!result || result.published === true || result.published_at || result.canonical_url !== draft.canonical_url)
      throw Error('Check DEV dashboard for article ' + saved.id)
    known.push(result)
    console.log('Verified draft', 'https://dev.to/dashboard', result.id)
  }
}

if (import.meta.main) {
  const create = process.argv.includes('--create')
  if (create && !process.env.DEVTO_API_KEY) throw Error('Set DEVTO_API_KEY in Actions secrets')
  const drafts = readdirSync('content/posts', { recursive: true })
    .filter(path => /^\d{4}\/[a-z0-9-]+\.md$/.test(path))
    .map(path => prepare(path.slice(0, -3), readFileSync('content/posts/' + path, 'utf8'))).filter(Boolean)
  await sync(drafts, create)
}
