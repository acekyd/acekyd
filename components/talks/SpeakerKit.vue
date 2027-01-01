<template>
  <div class="border-t border-border">
    <section class="container-wide py-14 md:py-20">
      <p class="eyebrow mb-2">{{ speaker.topics.eyebrow }}</p>
      <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ speaker.topics.title }}</h2>
      <div class="mt-8 grid gap-4 md:grid-cols-3">
        <article v-for="topic in speaker.topics.items" :key="topic.title" class="card">
          <h3 class="text-lg font-semibold text-ink">{{ topic.title }}</h3>
          <ul class="mt-3 space-y-2 text-sm leading-relaxed text-ink-faint">
            <li v-for="talk in topic.talks" :key="talk">{{ talk }}</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="container-wide py-14 md:py-20">
      <p class="eyebrow mb-2">{{ speaker.highlights.eyebrow }}</p>
      <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ speaker.highlights.title }}</h2>
      <div class="mt-8 grid gap-4 md:grid-cols-3">
        <a
          v-for="item in speaker.highlights.items"
          :key="item.title"
          :href="item.href"
          :target="item.href.startsWith('http') ? '_blank' : undefined"
          :rel="item.href.startsWith('http') ? 'noopener' : undefined"
          class="card card-hover group"
        >
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">{{ item.kicker }}</p>
          <h3 class="mt-2 text-base font-semibold text-ink transition-colors group-hover:text-accent-ink">{{ item.title }}</h3>
          <p class="mt-2 text-sm text-ink-faint">{{ item.detail }}</p>
        </a>
      </div>
    </section>

    <section class="container-wide py-14 md:py-20">
      <p class="eyebrow mb-2">{{ speaker.podcasts.eyebrow }}</p>
      <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ speaker.podcasts.title }}</h2>
      <p class="mt-3 text-sm text-ink-faint">{{ speaker.podcasts.note }}</p>
      <div class="mt-8 grid gap-4 md:grid-cols-3">
        <article v-for="(item, i) in speaker.podcasts.items" :key="`${item.title}-${i}`" class="card border-dashed">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">
            <span class="mr-2 text-accent-ink">TODO</span>{{ item.kind }}
          </p>
          <h3 class="mt-2 text-base font-semibold text-ink">{{ item.title }}</h3>
          <p class="mt-2 text-sm text-ink-faint">{{ item.detail }}</p>
        </article>
      </div>
    </section>

    <section id="press-kit" class="container-wide scroll-mt-24 py-14 md:py-20">
      <p class="eyebrow mb-2">{{ speaker.pressKit.eyebrow }}</p>
      <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ speaker.pressKit.title }}</h2>
      <p class="mt-4 max-w-2xl text-base font-semibold text-ink">{{ speaker.hero.headline }}</p>
      <p class="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">{{ speaker.hero.lead }}</p>
      <p class="mt-3 text-sm text-ink-soft">{{ speaker.pressKit.base }}</p>
      <p class="mt-2 text-sm text-ink-faint">{{ speaker.pressKit.avNote }}</p>

      <div class="mt-8 grid gap-4 lg:grid-cols-2">
        <article v-for="bio in bios" :key="bio.label" class="card flex flex-col">
          <div class="flex items-center justify-between gap-3">
            <h3 class="text-base font-semibold text-ink">{{ bio.label }}</h3>
            <button type="button" class="btn-ghost !px-3 !py-1.5 text-xs" @click="copy(bio.text, bio.label)">
              {{ copied === bio.label ? speaker.pressKit.copiedLabel : speaker.pressKit.copyLabel }}
            </button>
          </div>
          <p class="mt-3 text-sm leading-relaxed text-ink-soft">{{ bio.text }}</p>
        </article>
      </div>

      <div class="mt-6 flex flex-wrap items-center gap-3">
        <a :href="speaker.hero.headshot.download" class="btn-ghost" download="adewale-abati-headshot.jpg">
          {{ speaker.pressKit.headshotLabel }}
        </a>
        <a :href="speaker.pressKit.primaryCtaHref" class="btn">{{ speaker.pressKit.primaryCta }}</a>
      </div>

      <div id="get-in-touch" class="mt-8 scroll-mt-24 rounded-3xl border border-accent/30 bg-accent-soft p-6 md:p-8">
        <h3 class="text-xl font-semibold text-ink">{{ contact.title }}</h3>
        <p class="mt-2 text-sm leading-relaxed text-ink-soft">{{ contact.lead }}</p>
        <div class="mt-5 flex flex-wrap gap-3">
          <a
            v-for="platform in contact.platforms"
            :key="platform.label"
            :href="platform.href"
            target="_blank"
            rel="noopener"
            class="btn-ghost"
          >
            {{ platform.label }} · {{ platform.handle }}
          </a>
        </div>
        <div class="mt-5">
          <CopyEmail
            :email="contactEmail"
            :copy-label="contact.copyLabel"
            :copied-label="contact.copiedLabel"
          />
        </div>
      </div>

      <p class="mt-6 text-sm text-ink-soft">
        {{ speaker.pressKit.crossLink.text }}
        <NuxtLink :to="speaker.pressKit.crossLink.href" class="link-underline font-medium">{{ speaker.pressKit.crossLink.label }} →</NuxtLink>
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
import speakerData from 'assets/data/speaker.json'
import pressData from 'assets/data/press.json'

const speaker = speakerData as Record<string, any>
const press = pressData as Record<string, any>
const contactEmail = press.contactEmail
const contact = press.cta
const bios = computed(() => [speaker.pressKit.shortBio, speaker.pressKit.longBio])
const copied = ref('')
let timer: ReturnType<typeof setTimeout> | undefined

async function copy(text: string, label: string) {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = label
    clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = ''
    }, 1800)
  } catch (_) {
    copied.value = ''
  }
}

onBeforeUnmount(() => clearTimeout(timer))
</script>
