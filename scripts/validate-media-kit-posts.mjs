// Validate /media-kit topContent thumbnails listed in assets/data/press.json.
// Usage (from repo root):
//   npm run media-kit:posts
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const PRESS = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/data/press.json'), 'utf8'))
const posts = PRESS.topContent || []

if (!posts.length) {
  console.error('No topContent entries found in assets/data/press.json')
  process.exit(1)
}

let failed = 0

for (const [index, post] of posts.entries()) {
  const label = `${index + 1}. ${post.platform} · ${post.title}`
  if (!post.platform || !post.url || !post.title || !post.date || !Array.isArray(post.metrics) || !post.metrics.length) {
    console.error(`MISSING FIELDS  ${label}`)
    failed += 1
    continue
  }

  if (!post.thumbnail) {
    if (String(post.platform).toLowerCase() === 'x') {
      console.log(`OK  text card  ${label}`)
      continue
    }
    console.error(`MISSING THUMB  ${label}`)
    failed += 1
    continue
  }

  const file = path.join(ROOT, 'public', post.thumbnail.replace(/^\//, ''))
  if (!fs.existsSync(file)) {
    console.error(`MISSING FILE  ${post.thumbnail}  ${label}`)
    failed += 1
    continue
  }

  const size = fs.statSync(file).size
  if (size < 1000) {
    console.error(`TOO SMALL  ${post.thumbnail} (${size} bytes)  ${label}`)
    failed += 1
    continue
  }

  console.log(`OK  ${post.thumbnail}  ${label}`)
}

if (failed) {
  console.error(`\n${failed} topContent ${failed === 1 ? 'entry' : 'entries'} failed validation.`)
  process.exit(1)
}

console.log(`\n${posts.length} topContent entries validated.`)
