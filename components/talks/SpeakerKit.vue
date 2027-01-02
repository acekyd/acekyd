<template>
  <div>
    <section class="container-wide pt-12 pb-6" aria-labelledby="topics-title">
      <h2 id="topics-title" class="text-2xl font-bold tracking-tight text-ink md:text-3xl">Speaking topics</h2>
      <div class="mt-6 grid gap-4 md:grid-cols-3">
        <article v-for="topic in topics" :key="topic.title" class="card flex flex-col">
          <h3 class="text-xl font-semibold leading-tight text-ink">{{ topic.title }}</h3>
          <p class="mb-6 mt-3 text-sm leading-relaxed text-ink-soft">{{ topic.takeaway }}</p>
          <div v-if="topic.talk && (topic.talk.video || topic.talk.slides)" class="mt-auto border-t border-border pt-4">
            <p class="text-sm text-ink-faint">{{ topic.talk.event }}</p>
            <a
              :href="topic.talk.video || topic.talk.slides"
              @click="track('speaker_topic_click', topic.talkId)"
              class="link-underline mt-2 inline-block text-sm font-medium text-accent-ink"
              :aria-label="`${topic.talk.video ? 'Watch' : 'View slides for'} ${topic.talk.title}`"
              target="_blank"
              rel="noopener noreferrer"
            >{{ topic.talk.video ? 'Watch talk' : 'View slides' }} ↗</a>
          </div>
        </article>
      </div>
    </section>

    <slot />

    <section v-if="episodes.length" class="container-wide pb-14 pt-6" aria-labelledby="episodes-title">
      <h2 id="episodes-title" class="text-2xl font-bold tracking-tight text-ink md:text-3xl">Podcast appearances</h2>
      <ul class="mt-6 divide-y divide-border border-y border-border">
        <li v-for="episode in episodes" :key="episode.href">
          <a
            :href="episode.href"
            @click="track('speaker_episode_click', episode.show)"
            target="_blank"
            rel="noopener noreferrer"
            class="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 no-underline md:grid-cols-[12rem_1fr_auto]"
          >
            <span class="text-sm text-ink-faint">{{ episode.show }}<span class="block text-xs">{{ episode.date }}</span></span>
            <span class="col-start-1 font-semibold text-ink group-hover:text-accent-ink md:col-start-2">{{ episode.title }}</span>
            <span class="col-start-2 row-start-1 row-span-2 text-sm font-medium text-accent-ink md:col-start-3 md:row-span-1">
              {{ episode.href.includes('youtube.com') ? 'Watch' : 'Listen' }} ↗
            </span>
          </a>
        </li>
      </ul>
    </section>

    <div class="border-y border-border bg-surface">
      <section id="press-kit" class="container-wide scroll-mt-24 py-12 md:py-16" aria-labelledby="kit-title">
        <div class="flex flex-wrap items-center gap-x-6 gap-y-4">
          <picture>
            <source type="image/webp" :srcset="speaker.hero.headshot.webp">
            <img :src="speaker.hero.headshot.jpg" :alt="speaker.hero.headshot.alt" width="104" height="130"
              class="rounded-2xl object-cover" loading="lazy">
          </picture>
          <div>
            <p class="eyebrow mb-2">For organisers</p>
            <h2 id="kit-title" class="text-3xl font-bold tracking-tight text-ink md:text-4xl">Speaker kit</h2>
            <a :href="speaker.hero.headshot.download" class="link-underline mt-3 inline-block text-sm font-medium"
              @click="track('speaker_headshot_download', 'jpg')" download="adewale-abati-headshot.jpg">{{ speaker.pressKit.headshotLabel }}</a>
          </div>
          <a href="#get-in-touch" class="btn md:ml-auto">Invite me to speak</a>
        </div>

        <div class="mt-8 grid gap-4 lg:grid-cols-2">
          <article v-for="bio in bios" :key="bio.label" class="card bg-bg">
            <div class="flex items-center justify-between gap-3">
              <h3 class="text-base font-semibold text-ink">{{ bio.label }}</h3>
              <button type="button" class="btn-ghost !px-3 !py-1.5 text-xs" :aria-label="`Copy ${bio.label.toLowerCase()}`"
                @click="copy(bio.text, bio.label)">
                {{ copied === bio.label ? 'Copied' : 'Copy' }}
              </button>
            </div>
            <p class="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink-soft">{{ bio.text }}</p>
            <p v-if="failed === bio.label" role="status" class="mt-2 text-sm text-ink-soft">
              Select the text above to copy it manually.
            </p>
          </article>
        </div>

        <div id="get-in-touch" class="mt-8 scroll-mt-24 rounded-3xl border border-accent/30 bg-accent-soft p-6 md:p-8">
          <h3 class="text-xl font-semibold text-ink">Invite me to speak</h3>
          <p class="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
            Planning a keynote, conference session, panel or podcast? Send the date, format, location or time zone,
            and what you’d like your audience to take away. We can work out the technical setup together.
          </p>
          <div class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a :href="inviteUrl" class="btn" @click="track('speaker_contact_click', 'mailto')">Email Ace</a>
            <CopyEmail :email="press.contactEmail" />
          </div>
        </div>
        <p class="mt-6 text-sm text-ink-soft">
          {{ speaker.pressKit.crossLink.text }}
          <NuxtLink :to="speaker.pressKit.crossLink.href" class="link-underline font-medium">{{ speaker.pressKit.crossLink.label }} →</NuxtLink>
        </p>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import speaker from 'assets/data/speaker.json'
import talks from 'assets/data/talks.json'
import press from 'assets/data/press.json'

const archive: { id: string; event: string; title: string; video?: string; slides: string }[] = talks
const topics = speaker.topics.map(topic => ({
  ...topic,
  talk: archive.find(talk => talk.id === topic.talkId),
}))
const episodes = speaker.podcasts.filter(episode => episode.title.trim() && episode.show.trim() && /^https:\/\//.test(episode.href))
const bios = [speaker.pressKit.shortBio, speaker.pressKit.longBio]
const inviteUrl = `mailto:${press.contactEmail}?subject=Speaking%20invitation`
const copied = ref('')
const failed = ref('')
let timer: ReturnType<typeof setTimeout> | undefined

const { gtag } = useGtag()
function track(event: string, item: string) {
  gtag('event', event, { page_id: 'talks', item_id: item })
}

async function copy(text: string, label: string) {
  failed.value = ''
  copied.value = ''
  clearTimeout(timer)
  try {
    await navigator.clipboard.writeText(text)
    copied.value = label
    timer = setTimeout(() => { copied.value = '' }, 1800)
  } catch {
    failed.value = label
    return
  }
  track('speaker_bio_copy', label)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>
