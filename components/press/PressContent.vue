<template>
  <section class="container-wide py-14 md:py-20">
    <p class="eyebrow mb-2">{{ press.content.eyebrow }}</p>
    <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ press.content.title }}</h2>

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
            class="flex h-full flex-col justify-between bg-surface p-4"
          >
            <span class="grid h-8 w-8 place-items-center rounded-full border border-border bg-bg text-ink">
              <font-awesome-icon :icon="platformIcon(item.platform)" />
            </span>
            <p class="text-sm font-semibold leading-snug text-ink md:text-base">{{ item.title }}</p>
          </div>
          <span
            v-if="item.thumbnail"
            class="absolute left-2 top-2 grid h-8 w-8 place-items-center rounded-full border border-border bg-bg/90 text-ink"
          >
            <font-awesome-icon :icon="platformIcon(item.platform)" />
          </span>
        </div>
        <div class="p-3 md:p-4">
          <p class="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink-faint">{{ item.platform }}</p>
          <h3 class="mt-1 line-clamp-2 text-sm font-semibold text-ink md:text-base">{{ item.title }}</h3>
          <p class="mt-2 text-xs text-ink-faint">
            <span v-for="(metric, mi) in item.metrics" :key="`${metric.label}-${mi}`">
              <span v-if="mi"> · </span>{{ metric.value }} {{ metric.label.toLowerCase() }}
            </span>
          </p>
          <p class="mt-1 font-mono text-[11px] text-ink-faint">{{ formatDate(item.date) }}</p>
        </div>
      </a>
    </div>

    <p v-if="press.content.source" class="mt-4 text-xs text-ink-faint">{{ press.content.source }}</p>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ press: Record<string, any> }>()

const posts = computed(() => props.press.topContent || [])

function platformIcon(platform: string) {
  const key = String(platform || '').toLowerCase()
  if (key === 'instagram') return ['fab', 'instagram']
  if (key === 'tiktok') return ['fab', 'tiktok']
  if (key === 'youtube') return ['fab', 'youtube']
  if (key === 'x' || key === 'twitter') return ['fab', 'x-twitter']
  return ['fas', 'link']
}

function formatDate(value: string) {
  if (!value) return ''
  const date = new Date(`${value}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
}
</script>
