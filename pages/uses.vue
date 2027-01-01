<template>
  <div>
    <PageHero eyebrow="My setup · January 2027" title="Tech I use"
      description="A look around my desk, the cameras I use when I’m filming solo and the gadgets I keep experimenting with.">
      <nav class="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Device categories">
        <a v-for="group in groups" :key="group.id" :href="'#' + group.id"
          class="link-underline py-2" @click="track('device_category_click', group.id)">{{ group.title }}</a>
      </nav>
    </PageHero>
    <main class="container-wide pb-16">
      <section v-for="group in groups" :id="group.id" :key="group.id"
        class="scroll-mt-16 border-b border-border py-10 md:py-14">
        <h2 class="mb-5 text-2xl font-bold tracking-tight">{{ group.title }}</h2>
        <div class="grid gap-5 sm:grid-cols-2" :class="group.items.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'">
          <article v-for="item in group.items" :key="item.id" class="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface">
            <img :src="'/devices/' + item.id + '.jpg'" :alt="item.alt" width="590" height="1050"
              :style="{ objectPosition: 'center ' + item.focus + '%' }" :loading="item.id === 'macbook' ? 'eager' : 'lazy'"
              class="aspect-[5/4] h-auto w-full object-cover" />
            <div class="flex flex-1 flex-col p-5">
              <h3 class="text-lg font-semibold leading-tight">{{ item.name }}</h3>
              <p class="mb-4 mt-2 text-sm leading-relaxed text-ink-soft">{{ item.why }}</p>
              <a v-if="item.reel" :href="'https://www.instagram.com/reel/' + item.reel + '/'"
                :aria-label="'Watch my video about ' + item.name" target="_blank" rel="noopener noreferrer"
                class="mt-auto inline-flex items-center gap-2 self-start py-2 text-sm font-medium text-accent-ink hover:underline"
                @click="track('device_video_click', item.id)">
                Watch my video <font-awesome-icon :icon="['fas', 'arrow-up-right-from-square']" class="text-xs" />
              </a>
              <a v-else href="/guides/ai-stack-2027.pdf" download @click="track('guide_request', 'ai-stack-2027')"
                class="mt-auto inline-flex items-center gap-2 self-start py-2 text-sm font-medium text-accent-ink hover:underline">
                My AI stack (PDF) <font-awesome-icon :icon="['fas', 'download']" class="text-xs" />
              </a>
            </div>
          </article>
        </div>
        <p class="mt-5 text-sm leading-relaxed text-ink-soft">
          <span class="mr-2 font-semibold text-ink">Also in my setup</span>
          {{ group.also.join(' · ') }}
        </p>
      </section>
      <AffiliateLinks page="uses" :placement="placement" class="mt-8" />
      <div class="mt-9 flex flex-wrap items-center justify-between gap-4">
        <NuxtLink to="/links#guides" class="btn">Free AI guides</NuxtLink>
        <a href="https://uses.tech/" target="_blank" rel="noopener noreferrer" class="link-underline text-sm">Inspired by uses.tech</a>
      </div>
      <details class="mt-10 border-t border-border pt-5">
        <summary class="cursor-pointer font-semibold">Earlier software setup · August 2024</summary>
        <section v-for="category in archive" :key="category.title" class="mt-6">
          <h2 class="font-semibold">{{ category.title }}</h2>
          <div class="mt-3 grid gap-5 md:grid-cols-3">
            <div v-for="item in category.items" :key="item.name" class="text-sm text-ink-soft">
              <h3 class="mb-1 font-medium">{{ item.name }}</h3>
              <ul><li v-for="detail in item.details" :key="detail" v-html="detail" /></ul>
            </div>
          </div>
        </section>
      </details>
    </main>
  </div>
</template>

<script setup lang="ts">
import groups from '~/assets/data/devices.json'

const route = useRoute()
const { gtag } = useGtag()
const placement = computed(() => {
  const via = route.query.via
  return typeof via === 'string' && ['ig-bio', 'linkedin', 'ig-story', 'ig-dm'].includes(via) ? via : 'unknown'
})

function track(event: 'device_video_click' | 'device_category_click' | 'guide_request', id: string) {
  gtag('event', event, {
    page_id: 'uses',
    provider: event === 'device_video_click' ? 'instagram' : 'site',
    product_id: id,
    entry_placement: placement.value
  })
}

const description = 'Adewale “Ace” Abati’s desk, cameras, gaming gear and wearables, with photos and videos from his setup.'
useHead({ titleTemplate: 'Tech I use - Adewale Abati' })
useSeoMeta({ description, ogTitle: 'Tech I use - Adewale Abati', ogDescription: description, ogUrl: 'https://www.acekyd.com/uses' })

const archive = [
  { title: 'Development setup', items: [
    { name: 'Editor', details: ['<strong>Visual Studio Code</strong> for daily development', '<strong>Extensions:</strong> GitLens, Prettier, ESLint, Auto Rename Tag, Live Server'] },
    { name: 'Terminal', details: ['<strong>iTerm2</strong> with Oh My Zsh and Powerlevel10k', 'A fast, calm command-line environment for focused work'] },
    { name: 'Version control', details: ['<strong>Git</strong> and GitHub Desktop for visual diffs', '<strong>gh CLI</strong> for GitHub work in the terminal'] },
  ] },
  { title: 'Development tools', items: [
    { name: 'API testing', details: ['<strong>Postman</strong> for API development and testing', '<strong>Insomnia</strong> as an alternative REST client'] },
    { name: 'Data', details: ['<strong>TablePlus</strong> for database management', '<strong>Redis Insight</strong> for Redis'] },
    { name: 'Design and prototyping', details: ['<strong>Figma</strong> for collaborative UI work', '<strong>Excalidraw</strong> for diagrams and wireframes'] },
  ] },
  { title: 'Content creation', items: [
    { name: 'Recording and streaming', details: ['<strong>OBS Studio</strong> for recording and live streams', '<strong>Loom</strong> for quick walkthroughs'] },
    { name: 'Video editing', details: ['<strong>DaVinci Resolve</strong> for editing', '<strong>ScreenFlow</strong> for recorded presentations'] },
    { name: 'Graphics and images', details: ['<strong>Canva</strong> for quick social graphics', '<strong>CleanShot X</strong> for screenshots and annotations'] },
  ] },
  { title: 'Workflows', items: [
    { name: 'Notes and planning', details: ['<strong>Notion</strong> for knowledge and projects', '<strong>Obsidian</strong> for connected thinking'] },
    { name: 'Communication', details: ['<strong>Slack</strong> and <strong>Discord</strong> for teams and communities', '<strong>Zoom</strong> for calls and webinars'] },
    { name: 'Browser', details: ['<strong>Arc</strong> as a daily driver', '<strong>Chrome</strong> for development and testing', '<strong>Extensions:</strong> 1Password, JSON Viewer, React DevTools'] },
  ] },
]
</script>
