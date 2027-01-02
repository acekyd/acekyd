import { test } from 'vitest'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const read = file => readFileSync(file, 'utf8')
const speaker = JSON.parse(read('assets/data/speaker.json'))
const talks = JSON.parse(read('assets/data/talks.json'))

test('talks page and speaker kit contain finished copy', () => {
  const sources = ['pages/talks.vue', 'components/talks/SpeakerKit.vue']
  const templates = sources.map(path => read(path).split('<script')[0].replace(/<!--[\s\S]*?-->/g, ''))
  for (const text of [JSON.stringify(speaker), ...templates]) {
    assert.doesNotMatch(text, /\b(?:TODO|TBD|FIXME|PLACEHOLDER)\b/i)
  }
  assert.match(templates.join(''), /id="press-kit"/, 'The media kit and /press link to this anchor')
})

test('each speaking topic links to an existing talk with a recording or slides', () => {
  for (const topic of speaker.topics) {
    const talk = talks.find(item => item.id === topic.talkId)
    assert.ok(talk, topic.title)
    const href = talk.video || talk.slides
    assert.match(href, /^(https:\/\/|\/slides\/)/, topic.title)
    if (href.startsWith('/')) assert.ok(existsSync('public' + href + 'index.html'), href)
  }
})

test('podcasts have distinct episode links and speaker photos are available', () => {
  const links = new Set()
  for (const episode of speaker.podcasts) {
    assert.ok(episode.title.trim() && episode.show.trim() && episode.date.trim())
    assert.equal(new URL(episode.href).protocol, 'https:')
    assert.ok(!links.has(episode.href), episode.href)
    links.add(episode.href)
  }
  const { webp, jpg, download } = speaker.hero.headshot
  for (const path of [webp, jpg, download]) assert.ok(existsSync('public' + path), path)
})

test('the watch slider and timeline stay accessible from the talks page', () => {
  const page = read('pages/talks.vue')
  assert.match(page, /<PlaylistCarousel\s+:playlist-url="playlistUrl"/)
  assert.match(page, /v-for="talk in group.talks"/)
  assert.match(page, /ref="railEl"/)
  assert.match(read('components/talks/SpeakerKit.vue'), /<slot\s*\/>/)
  assert.equal(new Set(talks.map(talk => talk.id)).size, talks.length)
})
