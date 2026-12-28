<template>
  <div>
    <section class="relative isolate overflow-hidden border-b border-border">
      <ClientOnly>
        <HeroAurora class="absolute inset-0 -z-10" />
      </ClientOnly>

      <div class="container-wide grid items-center gap-10 py-14 md:grid-cols-[1.15fr_0.85fr] md:gap-12 md:py-20">
        <div class="order-2 animate-fade-up md:order-1">
          <p class="eyebrow mb-5 flex items-center gap-2.5">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            {{ speaker.hero.eyebrow }}
          </p>
          <p class="text-sm font-semibold tracking-tight text-ink-soft">{{ speaker.hero.name }}</p>
          <h1 class="mt-3 text-balance text-[clamp(2.1rem,5.4vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
            {{ speaker.hero.headline }}
          </h1>
          <p class="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">{{ speaker.hero.lead }}</p>
          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a :href="bookHref" class="btn">{{ speaker.hero.primaryCta }}</a>
            <a href="#press-kit" class="btn-ghost">Press kit</a>
          </div>
        </div>

        <div class="order-1 w-full md:order-2 md:justify-self-end">
          <figure class="relative mx-auto w-full max-w-[340px]">
            <div class="pointer-events-none absolute -inset-[12%] -z-10 bg-[radial-gradient(circle_at_50%_42%,var(--accent-soft),transparent_60%)] blur-3xl" />
            <picture>
              <source :srcset="speaker.hero.headshot.webp" type="image/webp" />
              <img
                :src="speaker.hero.headshot.jpg"
                :alt="speaker.hero.headshot.alt"
                width="960"
                height="1200"
                class="aspect-[4/5] w-full rounded-[28px] border border-border object-cover shadow-[var(--shadow)]"
              />
            </picture>
          </figure>
        </div>
      </div>
    </section>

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
        <a :href="bookHref" class="btn">{{ speaker.pressKit.primaryCta }}</a>
      </div>
      <p class="mt-4 font-mono text-sm text-ink">
        <a :href="bookHref" class="link-underline">{{ contactEmail }}</a>
      </p>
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
const contactEmail = (pressData as Record<string, any>).contactEmail
const bios = computed(() => [speaker.pressKit.shortBio, speaker.pressKit.longBio])
const copied = ref('')
let timer: ReturnType<typeof setTimeout> | undefined

const bookHref = computed(() => {
  const subject = encodeURIComponent(speaker.pressKit.mailtoSubject)
  const body = encodeURIComponent(speaker.pressKit.mailtoBody)
  return `mailto:${contactEmail}?subject=${subject}&body=${body}`
})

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
