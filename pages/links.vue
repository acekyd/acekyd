<template>
  <div>
    <Header />
    <main class="mx-auto w-full max-w-[560px] px-5 pb-10 pt-5 sm:pt-9">
      <header class="text-center">
        <img src="/author.jpg" alt="" class="mx-auto h-16 w-16 rounded-full border border-border object-cover sm:h-20 sm:w-20" />
        <h1 class="mt-3 text-2xl font-bold sm:text-3xl">Adewale “Ace” Abati</h1>
        <nav aria-label="Social profiles" class="mt-3">
          <SocialLinks class="justify-center max-[375px]:[&_a]:h-9 max-[375px]:[&_a]:w-9" />
        </nav>
        <p class="mx-auto mt-3 max-w-sm text-balance text-sm leading-relaxed text-ink-soft sm:text-base">
          I build with AI agents and help developers and teams figure out where they’re useful.
        </p>
      </header>

      <section id="guides" class="mt-7 scroll-mt-20 space-y-3">
        <h2 class="eyebrow">Free AI guides</h2>
        <a v-for="item in guides" :key="item.id" :href="'/guides/' + item.id + '.pdf'"
          download class="card card-hover flex items-center gap-4 p-3 sm:p-4"
          @click="openResource(item.id)">
          <img :src="'/guides/' + item.id + '.png'" alt="" width="80"
            :height="item.id === 'ai-stack-2027' ? 133 : 80"
            class="w-16 shrink-0 rounded-lg border border-border sm:w-20" />
          <div class="min-w-0 flex-1">
            <h3 class="font-semibold leading-tight">{{ item.title }}</h3>
            <p class="mt-1 text-sm leading-snug text-ink-soft">{{ item.summary }}</p>
            <p class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium">
              <span class="text-accent-ink">Download PDF <font-awesome-icon :icon="['fas', 'download']" /></span>
              <span>{{ item.pages }} pages</span>
            </p>
          </div>
        </a>
      </section>

      <nav aria-label="More from Ace" class="mt-5 space-y-6">
        <div class="divide-y divide-border rounded-2xl border border-border bg-surface">
          <a id="sessions" href="https://www.prolena.io/acekyd" target="_blank" rel="noopener noreferrer"
            class="flex scroll-mt-20 items-center gap-3 rounded-t-2xl p-4 hover:text-accent-ink"
            @click="openSessions()">
            <span class="flex-1">
              <span class="block font-semibold">1:1 sessions</span>
              <span class="block text-sm text-ink-soft">Careers, products and AI adoption</span>
            </span>
            <span class="shrink-0 text-sm font-medium text-accent-ink">
              Prolena <font-awesome-icon :icon="['fas', 'arrow-up-right-from-square']" />
            </span>
          </a>
          <NuxtLink id="devices" :to="{ path: '/uses', query: { via: placement } }"
            class="flex items-center gap-3 p-4 hover:text-accent-ink" @click="openDevices()">
            <img class="h-12 w-12 rounded-lg object-cover" src="/devices/nuphy.jpg" alt="" loading="lazy" />
            <span class="flex-1"><span class="block font-semibold">Tech I use</span>
              <span class="block text-sm text-ink-soft">My desk, cameras, wearables and games</span>
            </span>
            <font-awesome-icon :icon="['fas', 'arrow-right']" class="text-sm text-ink-faint" />
          </NuxtLink>
          <a v-if="hasMediaKit" id="media" href="/media-kit" class="flex scroll-mt-20 items-center justify-between rounded-b-2xl p-4 font-semibold hover:text-accent-ink"
            @click="openMediaKit()">
            Media kit
            <font-awesome-icon :icon="['fas', 'arrow-right']" class="text-sm text-ink-faint" />
          </a>
        </div>
        <AffiliateLinks page="links" :placement="placement" />
        <section v-for="group in groups" :key="group.title">
          <h2 class="eyebrow mb-3">{{ group.title }}</h2>
          <div class="space-y-3">
            <a v-for="item in group.items" :key="item.id" :href="item.url" rel="noopener noreferrer" target="_blank"
              class="card card-hover flex items-center gap-3 p-4">
              <span v-if="item.icon?.type === 'emoji'" aria-hidden="true">{{ item.icon.emoji }}</span>
              <img v-else-if="item.icon && 'url' in item.icon && item.icon.url" :src="item.icon.url" alt="" class="h-6 w-6 rounded" loading="lazy" referrerpolicy="no-referrer" />
              <div class="min-w-0 flex-1 break-words">
                <p class="font-semibold text-ink">{{ item.title }}</p>
                <p v-if="item.description" class="mt-1 text-sm text-ink-soft">{{ item.description }}</p>
              </div>
              <font-awesome-icon :icon="['fas', 'arrow-up-right-from-square']" class="text-sm text-ink-faint" />
            </a>
          </div>
        </section>
        <p v-if="pending" class="text-center text-sm text-ink-faint" role="status">Loading more links…</p>
        <p v-else-if="error" class="text-center text-sm" role="status">
          Some links are unavailable. <button class="link-underline py-2" @click="refresh()">Try again</button>
        </p>
      </nav>

      <footer class="mt-6 border-t border-border pt-5">
        <nav class="flex flex-wrap justify-center gap-x-5 text-sm" aria-label="Website">
          <NuxtLink v-for="link in nav" :key="link.to" :to="link.to" class="py-2 hover:text-accent-ink">{{ link.label }}</NuxtLink>
        </nav>
      </footer>
    </main>
  </div>
</template>

<script setup lang="ts">
import { guides, type GuideId } from '~/assets/data/guides'

definePageMeta({ layout: false })

type LinkItem = {
  id: string
  title: string
  url: string
  description?: string
  category?: string
  featured?: boolean
  primary?: boolean
  order?: number
  icon?:
    | { type: 'emoji'; emoji: string }
    | { type: 'external'; url: string }
    | { type: 'file'; url: string }
}

type LinksResponse = {
  generatedAt: string
  count: number
  items: LinkItem[]
}

const { nav } = useAppConfig()
const hasMediaKit = useRouter().getRoutes().some(route => route.path === '/media-kit')
const config = useRuntimeConfig()
const route = useRoute()
const { gtag } = useGtag()
const placements = ['ig-bio', 'linkedin', 'ig-dm', 'ig-story']

const placement = computed(() => {
  const via = route.query.via
  return typeof via === 'string' && placements.includes(via) ? via : 'unknown'
})

function trackLink(
  name: 'devices_click' | 'guide_request' | 'booking_menu_click' | 'media_kit_click',
  provider: 'prolena' | 'site',
  product: GuideId | 'devices' | 'sessions' | 'media-kit'
) {
  gtag('event', name, {
    page_id: 'links',
    provider,
    product_id: product,
    entry_placement: placement.value
  })
}

const openResource = (id: GuideId) => trackLink('guide_request', 'site', id)
const openDevices = () => trackLink('devices_click', 'site', 'devices')
const openSessions = () => trackLink('booking_menu_click', 'prolena', 'sessions')
const openMediaKit = () => trackLink('media_kit_click', 'site', 'media-kit')

const pageTitle = 'Links - AceKYD'
const pageDescription = 'Download Ace’s free AI guides, see the tech he uses and explore 1:1 sessions.'
const pageUrl = computed(() => `${config.public.siteUrl}${route.path}`)

// Reuse existing site image (you can swap this for a dedicated /public og image later)
const socialImage =
  'https://res.cloudinary.com/acekyd/image/upload/v1657331180/Blog_Image_opnaq4.png'

useHead({
  link: [
    {
      rel: 'canonical',
      href: pageUrl.value
    }
  ]
})

useSeoMeta({
  title: pageTitle,
  description: pageDescription,

  ogType: 'website',
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogUrl: pageUrl,
  ogImage: socialImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,

  twitterCard: 'summary_large_image',
  twitterTitle: pageTitle,
  twitterDescription: pageDescription,
  twitterImage: socialImage,
  twitterCreator: '@acekyd',
  twitterSite: '@acekyd',

  themeColor: '#f4b609',
  colorScheme: 'light'
})

const { data, pending, error, refresh } = await useFetch<LinksResponse>('/api/links', {
  timeout: 5000, retry: 0, server: true
})

const groups = computed(() => {
  const byCategory = new Map<string, LinkItem[]>()
  for (const item of data.value?.items || []) {
    if (!/^https?:\/\//i.test(item.url)) continue
    try {
      const host = new URL(item.url).hostname
      if (host === 'beacons.ai' || host.endsWith('.beacons.ai')) continue
    } catch { continue }
    const name = item.primary ? 'Featured' : item.category || 'More links'
    if (!byCategory.has(name)) byCategory.set(name, [])
    byCategory.get(name)!.push(item)
  }
  return Array.from(byCategory, ([title, items]) => ({ title, items }))
})
</script>
