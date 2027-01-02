<template>
  <div>
    <PageHero :eyebrow="speaker.hero.eyebrow" :title="speaker.hero.title" :description="speaker.hero.lead">
      <nav class="mt-7 flex flex-wrap items-center gap-3" aria-label="Speaking enquiries and resources">
        <a href="#get-in-touch" class="btn">Invite me to speak</a>
        <a href="#press-kit" class="btn-ghost">Speaker kit</a>
        <a href="#watch" class="link-underline px-2 py-2 text-sm font-medium">Watch talks</a>
        <a href="#archive" class="link-underline px-2 py-2 text-sm font-medium">Talk archive</a>
      </nav>
      <dl class="mt-9 flex flex-wrap gap-x-10 gap-y-4">
        <div v-for="stat in stats" :key="stat.label" :title="stat.title" class="flex flex-col">
          <dt class="mb-1 text-sm text-ink-faint">{{ stat.label }}</dt>
          <dd class="text-2xl font-bold tracking-tight text-ink md:text-3xl">{{ stat.value }}</dd>
        </div>
      </dl>
    </PageHero>

    <TalksSpeakerKit>
      <section id="watch" class="container-wide scroll-mt-24 py-10" aria-labelledby="watch-title">
        <h2 id="watch-title" class="mb-6 text-2xl font-bold tracking-tight text-ink md:text-3xl">Watch past talks</h2>
        <PlaylistCarousel :playlist-url="playlistUrl" />
      </section>
    </TalksSpeakerKit>

    <div id="archive" class="container-wide scroll-mt-24 py-14 md:py-20">
      <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">Talk archive</h2>
        <a href="#get-in-touch" class="link-underline text-sm font-medium">Invite me to speak</a>
      </div>
      <nav aria-label="Jump to a year" class="mb-8 flex flex-wrap gap-2">
        <a v-for="group in groupedTalks" :key="group.year" :href="`#talks-${group.year}`" class="chip">
          {{ group.year }}
        </a>
      </nav>
      <section ref="railEl" class="relative" aria-label="Talks by year">
        <!-- base rail + animated progress -->
        <span class="pointer-events-none absolute bottom-2 top-2 left-[7px] w-px bg-border md:left-[9px]" aria-hidden="true" />
        <span
          class="pointer-events-none absolute top-2 left-[7px] w-px bg-accent md:left-[9px]"
          :style="{ height: progress + '%' }"
          aria-hidden="true"
        />

        <div v-for="group in groupedTalks" :key="group.year" :id="`talks-${group.year}`" class="mb-4 scroll-mt-28">
          <!-- year marker -->
          <div class="relative mb-7 flex items-baseline gap-4 pl-10 md:pl-16">
            <span class="absolute top-2 left-[7px] h-4 w-4 -translate-x-1/2 rounded-full border-2 border-accent bg-bg md:left-[9px]" aria-hidden="true" />
            <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ group.year }}</h2>
            <span class="text-sm text-ink-faint">{{ group.talks.length }} {{ group.talks.length === 1 ? 'talk' : 'talks' }}</span>
          </div>

          <!-- entries -->
          <article
            v-for="talk in group.talks"
            :key="talk.id"
            v-reveal
            class="group relative pb-9 pl-10 md:pl-16"
          >
            <span
              class="absolute top-[7px] left-[7px] h-2.5 w-2.5 -translate-x-1/2 rounded-full ring-4 ring-bg transition-colors group-hover:bg-accent md:left-[9px]"
              :class="isUpcoming(talk) ? 'bg-accent' : 'bg-border'"
              aria-hidden="true"
            />

            <div
              class="rounded-2xl border p-5 transition-all duration-300 hover:bg-surface"
              :class="isUpcoming(talk) ? 'border-accent/30 bg-accent-soft/30' : 'border-transparent hover:border-border'"
            >
              <span
                v-if="isUpcoming(talk)"
                class="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wide text-accent-ink"
              >
                <span class="relative flex h-1.5 w-1.5">
                  <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                Upcoming
              </span>
              <component
                :is="primaryLink(talk) ? 'a' : 'div'"
                :href="primaryLink(talk) || undefined"
                :target="primaryLink(talk) ? '_blank' : undefined"
                :rel="primaryLink(talk) ? 'noopener' : undefined"
                class="block no-underline"
              >
                <h3 class="text-lg font-semibold text-ink transition-colors group-hover:text-accent-ink md:text-xl" v-html="talk.title" />
              </component>

              <div class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-ink-faint">
                <span class="font-medium text-ink-soft" v-html="talk.event" />
                <span v-if="talk.location" class="flex items-center gap-1.5">
                  <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-5.2-7-11a7 7 0 1 1 14 0c0 5.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
                  {{ talk.location }}
                </span>
                <span v-if="talk.date" class="flex items-center gap-1.5">
                  <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M3 9h18M8 2v4M16 2v4" /></svg>
                  {{ talk.dateLabel || talk.date }}
                </span>
              </div>

              <details v-if="talk.abstract" class="group/ab mt-3">
                <summary class="inline-flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-accent-ink">
                  <svg class="h-4 w-4 transition-transform group-open/ab:rotate-90" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 6 6 6-6 6" /></svg>
                  Abstract
                </summary>
                <div class="prose prose-sm mt-3 max-w-none text-ink-soft dark:prose-invert" v-html="talk.abstract" />
              </details>

              <div class="mt-4 flex flex-wrap gap-2">
                <a v-if="talk.video" :href="talk.video" target="_blank" rel="noopener" class="chip chip--accent">
                  <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg> Watch
                </a>
                <a v-if="talk.slides" :href="talk.slides" target="_blank" rel="noopener" class="chip">
                  <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></svg> Slides
                </a>
                <a v-if="talk.website" :href="talk.website" target="_blank" rel="noopener" class="chip">
                  <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M7 7h10v10" /></svg> Event
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <a href="#archive" class="link-underline text-sm font-medium">Back to years ↑</a>
    </div>
  </div>
</template>

<script setup lang="ts">
import Talks from "assets/data/talks.json";
import speaking from "assets/data/speaking.json";
import speaker from "assets/data/speaker.json";

const playlistUrl = 'https://www.youtube.com/playlist?list=PLAyyyOpVb_GU2UWRuTKubUlwbBZvV28P6'

interface Talk {
  id: string;
  title: string;
  date: string;
  dateLabel?: string;
  event: string;
  location: string;
  slides: string;
  embedLink: string;
  website: string;
  video?: string;
  abstract: string;
  upcoming?: boolean;
}
interface YearGroup {
  year: string;
  talks: Talk[];
}

const title = 'Talks & keynotes | Adewale “Ace” Abati'
const description = 'Watch talks, explore AI and open source topics, or invite Adewale “Ace” Abati to speak at a conference, on a panel or on a podcast.'
useHead({ titleTemplate: title })
useSeoMeta({
  description,
  ogTitle: title,
  ogDescription: description,
  ogUrl: 'https://adewaleabati.com/talks',
})

const all = Talks as Talk[]

// ---- upcoming vs delivered (date-based auto-transition) -------------------
const startOfToday = (() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime() })()
function parseTalkDate(d: string): number | null {
  if (!d || !d.trim()) return null
  const t = new Date(d).getTime()
  return Number.isNaN(t) ? null : t
}
// A talk is upcoming if flagged and either has no date yet, or its date hasn't passed.
function isUpcoming(t: Talk): boolean {
  if (!t.upcoming) return false
  const d = parseTalkDate(t.date)
  return d === null || d >= startOfToday
}

const extractYear = (d: string): string => {
  if (!d || !d.trim()) return 'Earlier'
  const m = d.match(/\d{4}/)
  return m ? m[0] : 'Earlier'
}

const groupedTalks = computed((): YearGroup[] => {
  const groups: Record<string, Talk[]> = {}
  all.forEach((t) => {
    const y = extractYear(t.date)
    ;(groups[y] ||= []).push(t)
  })
  Object.values(groups).forEach((g) =>
    g.sort((a, b) => {
      if (!a.date && !b.date) return 0
      if (!a.date) return 1
      if (!b.date) return -1
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    }),
  )
  return Object.entries(groups)
    .map(([year, talks]) => ({ year, talks }))
    .sort((a, b) => {
      if (a.year === 'Earlier') return 1
      if (b.year === 'Earlier') return -1
      return parseInt(b.year) - parseInt(a.year)
    })
})

// ---- stats (authoritative, edit assets/data/speaking.json) ---------------
const stats = computed(() => {
  const since = speaking.speakingSince
  const countryCount = speaking.countries.length
  const deliveredCount = all.filter((t) => !isUpcoming(t)).length
  return [
    {
      value: `${speaking.talksDeliveredOverride ?? deliveredCount}`,
      label: 'Talks delivered',
    },
    {
      value: since,
      label: 'Speaking since',
    },
    {
      value: countryCount,
      label: 'Countries',
      title: speaking.countries.join(' · '),
    },
  ]
})

// ---- helpers -------------------------------------------------------------
function primaryLink(t: Talk) {
  return t.video || t.slides || t.website || ''
}

// ---- scroll-driven rail progress ----------------------------------------
const railEl = ref<HTMLElement | null>(null)
const progress = ref(0)
let ticking = false

function updateProgress() {
  ticking = false
  const el = railEl.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const marker = window.innerHeight * 0.5
  const passed = Math.min(Math.max(marker - r.top, 0), r.height)
  progress.value = r.height > 0 ? (passed / r.height) * 100 : 0
}
function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(updateProgress)
}

// ---- reveal-on-scroll directive -----------------------------------------
let io: IntersectionObserver | null = null
function ensureIO() {
  if (io) return io
  io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('reveal-in'); io!.unobserve(e.target) }
    }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  return io
}
const reduceMotion = import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const vReveal = {
  mounted(el: HTMLElement) {
    if (reduceMotion) { el.classList.add('reveal-in'); return }
    el.classList.add('reveal')
    ensureIO().observe(el)
  },
  unmounted(el: HTMLElement) {
    io?.unobserve(el)
  },
}

onMounted(() => {
  updateProgress()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  io?.disconnect()
})
</script>

<style scoped>
.chip {
  @apply inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium text-ink-soft no-underline transition-colors hover:border-accent/50 hover:text-accent-ink;
}
.chip--accent {
  @apply border-accent/40 bg-accent-soft text-accent-ink;
}

.reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.reveal-in {
  opacity: 1;
  transform: none;
}

details > summary::-webkit-details-marker { display: none; }
</style>
