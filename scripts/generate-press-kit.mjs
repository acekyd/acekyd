// Rebuild media-kit assets from the studio portrait and assets/data/press.json.
// Usage (from repo root):
//   node scripts/generate-press-kit.mjs
//
// Writes:
//   public/press/ace-headshot.webp|.jpg              1200px-wide standing portrait
//   public/press/ace-headshot-portrait.webp|.jpg     4:5 crop used on /media-kit, /talks, and the PDF
//   public/og/media-kit.png                         1200x630 Open Graph card
//   public/ace-media-kit.pdf                        one-page media kit
//
// PDF generation needs Google Chrome or Chromium on PATH (`google-chrome` or `chromium`).
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'

const require = createRequire(import.meta.url)
const sharp = require(process.env.SHARP_PATH || 'sharp')

const ROOT = process.cwd()
const PRESS = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/data/press.json'), 'utf8'))
const SRC = path.join(ROOT, 'public/slides/modern-ai-stack/assets/studio-portrait-brown-bg-standing.jpg')
const OUT_DIR = path.join(ROOT, 'public/press')
const OG_OUT = path.join(ROOT, 'public/og/media-kit.png')
const PDF_OUT = path.join(ROOT, 'public/ace-media-kit.pdf')
const HTML_TMP = path.join(ROOT, '.cache/press-media-kit.html')

const BG = '#09090b'
const ACCENT = '#f4b609'
const INK = '#fafafa'
const MUTE = '#a1a1aa'

fs.mkdirSync(OUT_DIR, { recursive: true })
fs.mkdirSync(path.dirname(OG_OUT), { recursive: true })
fs.mkdirSync(path.dirname(HTML_TMP), { recursive: true })

async function writeHeadshots() {
  await sharp(SRC).rotate().resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 78, effort: 6 }).toFile(path.join(OUT_DIR, 'ace-headshot.webp'))
  await sharp(SRC).rotate().resize({ width: 1200, withoutEnlargement: true }).jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(OUT_DIR, 'ace-headshot.jpg'))

  const crop = sharp(SRC).rotate().extract({ left: 720, top: 180, width: 3200, height: 4000 }).resize({ width: 960, height: 1200 })
  await crop.clone().webp({ quality: 80, effort: 6 }).toFile(path.join(OUT_DIR, 'ace-headshot-portrait.webp'))
  await crop.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(OUT_DIR, 'ace-headshot-portrait.jpg'))
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

async function writeOgCard() {
  const photo = await sharp(path.join(OUT_DIR, 'ace-headshot-portrait.jpg'))
    .resize({ width: 280, height: 350, fit: 'cover' })
    .jpeg()
    .toBuffer()

  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="${BG}"/>
    <rect width="1200" height="8" fill="${ACCENT}"/>
    <text x="60" y="88" font-family="DejaVu Sans, Arial, sans-serif" font-weight="bold" font-size="22" letter-spacing="3" fill="${ACCENT}">ADEWALEABATI.COM / MEDIA KIT</text>
    <text x="60" y="200" font-family="DejaVu Sans, Arial, sans-serif" font-weight="bold" font-size="52" fill="${INK}">Media kit</text>
    <text x="60" y="268" font-family="DejaVu Sans, Arial, sans-serif" font-size="28" fill="${INK}">${esc(PRESS.hero.name)}</text>
    <text x="60" y="330" font-family="DejaVu Sans, Arial, sans-serif" font-size="20" fill="${MUTE}">${esc(PRESS.hero.headline)}</text>
    <text x="60" y="430" font-family="DejaVu Sans, Arial, sans-serif" font-weight="bold" font-size="64" fill="${ACCENT}">${esc(PRESS.hero.combinedStat.value)}</text>
    <text x="60" y="472" font-family="DejaVu Sans, Arial, sans-serif" font-size="20" fill="${MUTE}">${esc(PRESS.seo.ogStatLabel || PRESS.hero.combinedStat.label)}</text>
    <text x="60" y="560" font-family="DejaVu Sans, Arial, sans-serif" font-size="20" fill="${MUTE}">Updated ${esc(PRESS.updated)}</text>
  </svg>`

  const card = await sharp(Buffer.from(svg)).png().toBuffer()
  const rounded = await sharp(photo)
    .composite([{
      input: Buffer.from(`<svg width="280" height="350"><rect x="0" y="0" width="280" height="350" rx="24" ry="24"/></svg>`),
      blend: 'dest-in',
    }])
    .png()
    .toBuffer()

  await sharp(card)
    .composite([{ input: rounded, left: 860, top: 140 }])
    .png()
    .toFile(OG_OUT)
}

function pdfHtml() {
  const photoPath = pathToFileURL(path.join(OUT_DIR, 'ace-headshot-portrait.jpg')).href
  const platforms = PRESS.metrics.platforms
    .map((s) => `<div class="stat"><span>${esc(s.platform)} · ${esc(s.handle)}</span><b>${esc(s.value)}</b><span>${esc(s.label)}</span><div class="muted">${esc(s.detail)}</div>${s.note ? `<div class="muted">${esc(s.note)}</div>` : ''}</div>`)
    .join('')
  const secondary = (PRESS.metrics.secondary || [])
    .map((s) => `${esc(s.platform)} ${esc(s.value)} ${esc(s.label)}`)
    .join(' · ')
  const demographics = (PRESS.demographics?.platforms || [])
    .map((p) => {
      const gender = p.gender.map((g) => `${esc(g.label)} ${esc(g.value)}%`).join(' · ')
      const ages = p.ages.map((a) => `${esc(a.label)} ${esc(a.value)}%`).join(' · ')
      return `<div class="stat"><span>${esc(p.platform)}</span><div>${gender}</div><div class="muted">${ages}</div></div>`
    })
    .join('')
  const formats = PRESS.formats.items
    .map((p) => `<div class="pack"><strong>${esc(p.name)}</strong><span>${esc(p.detail)}</span></div>`)
    .join('')
  const steps = PRESS.process.steps
    .map((s) => `<li><strong>${esc(s.title)}.</strong> ${esc(s.detail)}</li>`)
    .join('')
  const principles = PRESS.process.principles.map((p) => esc(p.title)).join(' · ')

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Adewale “Ace” Abati — Media kit</title>
  <style>
    @page { size: A4; margin: 12mm; }
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; background: #fff; color: #18181b; font-family: Inter, "DejaVu Sans", Arial, sans-serif; }
    body { font-size: 10.5px; line-height: 1.38; }
    header { display: flex; gap: 14px; align-items: center; }
    img.photo { width: 72px; height: 90px; object-fit: cover; border-radius: 10px; }
    h1 { margin: 0; font-size: 20px; letter-spacing: -0.03em; }
    .kicker { color: #8f6b00; font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; }
    .lead { margin: 4px 0 0; color: #3f3f46; }
    .rule { height: 1px; background: #e6e6e9; margin: 10px 0; }
    .hero-stat { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
    .hero-stat b { font-size: 26px; letter-spacing: -0.03em; }
    h2 { margin: 0 0 7px; font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: #8f6b00; }
    .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; }
    .stat { border: 1px solid #e6e6e9; border-radius: 8px; padding: 7px; }
    .stat b { display: block; font-size: 17px; }
    .stat span { color: #71717a; }
    .muted { color: #71717a; }
    ul { margin: 0; padding-left: 16px; }
    li { margin: 0 0 3px; }
    .packs { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
    .pack { border: 1px solid #e6e6e9; border-radius: 8px; padding: 6px 8px; }
    .pack span { display: block; color: #3f3f46; margin-top: 2px; }
    footer { display: flex; justify-content: space-between; gap: 12px; margin-top: 10px; color: #3f3f46; }
  </style>
</head>
<body>
  <header>
    <img class="photo" src="${photoPath}" alt="" />
    <div>
      <div class="kicker">Press · Media kit · Updated ${esc(PRESS.updated)}</div>
      <h1>Adewale “Ace” Abati</h1>
      <p class="lead">${esc(PRESS.hero.headline)}<br />${esc(PRESS.hero.subline || '')}<br />${esc(PRESS.hero.chips.join(' · '))}</p>
    </div>
  </header>
  <div class="rule"></div>
  <div class="hero-stat">
    <div><b>${esc(PRESS.hero.combinedStat.value)}</b> <span class="muted">${esc(PRESS.hero.combinedStat.label)}</span></div>
    <div class="muted">adewaleabati.com/media-kit</div>
  </div>
  <div class="rule"></div>
  <h2>Platforms · ${esc(PRESS.metrics.updatedNote)}</h2>
  <div class="stats">${platforms}</div>
  ${secondary ? `<p class="muted" style="margin:7px 0 0">Also: ${secondary}</p>` : ''}
  <div class="rule"></div>
  <h2>What I make</h2>
  <p class="muted" style="margin:0 0 6px">${esc(PRESS.whatIMake.lead)}</p>
  <div class="packs" style="grid-template-columns: 1fr 1fr 1fr">${(PRESS.whatIMake.items || []).map((p) => `<div class="pack"><strong>${esc(p.name)}</strong><span>${esc(p.detail)}</span></div>`).join('')}</div>
  <div class="rule"></div>
  <h2>Audience · ${esc(PRESS.demographics.title)}</h2>
  <div class="stats" style="grid-template-columns: repeat(2, 1fr)">${demographics}</div>
  <p class="muted" style="margin:7px 0 0">${esc(PRESS.demographics.source)}</p>
  <div class="rule"></div>
  <h2>Formats</h2>
  <div class="packs">${formats}</div>
  <div class="rule"></div>
  <h2>How we work</h2>
  <ul>${steps}</ul>
  <p class="muted" style="margin:6px 0 0">${principles}</p>
  <div class="rule"></div>
  <footer>
    <div><strong>Get in touch</strong> · ${esc(PRESS.contactEmail)} · X @acekyd · LinkedIn /in/acekyd · Instagram @acekydtv</div>
    <div>adewaleabati.com/media-kit</div>
  </footer>
</body>
</html>`
}

function findChrome() {
  for (const bin of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']) {
    const r = spawnSync('which', [bin], { encoding: 'utf8' })
    if (r.status === 0 && r.stdout.trim()) return r.stdout.trim()
  }
  return null
}

async function writePdf() {
  fs.writeFileSync(HTML_TMP, pdfHtml())
  const chrome = findChrome()
  if (!chrome) {
    throw new Error('Chrome/Chromium not found. Install Google Chrome to regenerate public/ace-media-kit.pdf.')
  }
  const profile = fs.mkdtempSync(path.join(ROOT, '.cache/press-chrome-'))
  const result = spawnSync(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    `--user-data-dir=${profile}`,
    '--no-pdf-header-footer',
    `--print-to-pdf=${PDF_OUT}`,
    pathToFileURL(HTML_TMP).href,
  ], { encoding: 'utf8', timeout: 30000 })
  try {
    fs.rmSync(profile, { recursive: true, force: true })
  } catch (_) {
    // Chrome can leave profile files briefly after exit.
  }
  if (result.status !== 0) {
    throw new Error(`Chrome PDF export failed:\n${result.stderr || result.stdout}`)
  }
}

await writeHeadshots()
await writeOgCard()
await writePdf()

for (const f of [
  'public/press/ace-headshot.webp',
  'public/press/ace-headshot.jpg',
  'public/press/ace-headshot-portrait.webp',
  'public/press/ace-headshot-portrait.jpg',
  'public/og/media-kit.png',
  'public/ace-media-kit.pdf',
]) {
  const st = fs.statSync(path.join(ROOT, f))
  console.log(f, Math.round(st.size / 1024) + 'KB')
}
