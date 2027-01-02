<template>
  <section class="container-wide py-14 md:py-20">
    <p class="eyebrow mb-2">{{ press.content.eyebrow }}</p>
    <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ press.content.title }}</h2>
    <p v-if="press.content.lead" class="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
      {{ press.content.lead }}
    </p>

    <div class="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
      <a
        v-for="(item, i) in posts"
        :key="`${item.platform}-${item.url}-${i}`"
        :href="item.url"
        target="_blank"
        rel="noopener noreferrer"
        class="card card-hover overflow-hidden !p-0"
      >
        <div class="relative aspect-[9/16] bg-muted">
          <img
            v-if="item.thumbnail"
            :src="item.thumbnail"
            :alt="item.title"
            class="h-full w-full object-cover"
            width="480"
            height="854"
          />
          <div
            v-else
            class="flex h-full flex-col bg-surface p-4"
          >
            <div class="flex items-center gap-2">
              <span class="grid h-8 w-8 place-items-center rounded-full border border-border bg-bg text-ink">
                <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </span>
              <span class="text-sm font-semibold text-ink">{{ item.handle || '@acekyd' }}</span>
            </div>
            <p class="mt-6 text-base font-semibold leading-snug text-ink md:text-lg">{{ item.title }}</p>
            <p class="mt-auto pt-4 font-mono text-[11px] text-ink-faint">{{ formatDate(item.date) }}</p>
          </div>
          <span
            v-if="item.thumbnail"
            class="absolute left-2 top-2 grid h-8 w-8 place-items-center rounded-full border border-border bg-bg/90 text-ink"
          >
            <svg v-if="item.platform === 'Instagram'" class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 2A1.8 1.8 0 1 0 13.8 12 1.8 1.8 0 0 0 12 10.2zM17.4 6.6a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" />
            </svg>
            <svg v-else-if="item.platform === 'YouTube'" class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M23 12.2s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C19.3 5.3 12 5.3 12 5.3s-7.3 0-8.8.4A2.5 2.5 0 0 0 1.4 7.5C1 9 1 12.2 1 12.2s0 3.2.4 4.7a2.5 2.5 0 0 0 1.8 1.8c1.5.4 8.8.4 8.8.4s7.3 0 8.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.5.4-4.7.4-4.7zM9.8 15.5v-6.6l6.2 3.3-6.2 3.3z" />
            </svg>
            <svg v-else-if="item.platform === 'TikTok'" class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M14.5 3c.4 2.4 1.8 4.1 4.2 4.4v2.5c-1.5 0-2.8-.5-4-1.3v6.7A5.8 5.8 0 1 1 8.4 9.6v2.6a3.2 3.2 0 1 0 2.3 3.1V3h3.8z" />
            </svg>
            <svg v-else class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </span>
        </div>
        <div class="p-3 md:p-4">
          <p class="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink-faint">{{ item.platform }}</p>
          <h3 class="mt-1 line-clamp-2 text-sm font-semibold text-ink md:text-base">{{ item.title }}</h3>
          <p class="mt-1 font-mono text-[11px] text-ink-faint">{{ formatDate(item.date) }}</p>
        </div>
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ press: Record<string, any> }>()

const posts = computed(() => props.press.topContent || [])

function formatDate(value: string) {
  if (!value) return ''
  const date = new Date(`${value}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
}
</script>
