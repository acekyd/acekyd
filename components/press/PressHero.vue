<template>
  <section class="relative isolate overflow-hidden border-b border-border">
    <ClientOnly>
      <HeroAurora class="absolute inset-0 -z-10" />
    </ClientOnly>

    <div class="container-wide grid items-center gap-10 py-14 md:grid-cols-[1.15fr_0.85fr] md:gap-12 md:py-20">
      <div class="order-2 animate-fade-up md:order-1">
        <p class="eyebrow mb-5 flex items-center gap-2.5">
          <span class="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
          {{ press.hero.eyebrow }}
        </p>

        <p class="text-sm font-semibold tracking-tight text-ink-soft">{{ press.hero.name }}</p>

        <h1 class="mt-3 text-balance text-[clamp(2.1rem,5.4vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
          {{ press.hero.headline }}
        </h1>

        <ul class="mt-6 flex flex-wrap gap-2">
          <li
            v-for="chip in press.hero.chips"
            :key="chip"
            class="rounded-full border border-border bg-surface px-3 py-1 text-sm text-ink-soft"
          >
            {{ chip }}
          </li>
        </ul>

        <dl class="mt-8">
          <dt class="text-4xl font-bold tracking-tight text-ink md:text-5xl">{{ press.hero.combinedStat.value }}</dt>
          <dd class="mt-1 max-w-md text-sm text-ink-faint">{{ press.hero.combinedStat.label }}</dd>
        </dl>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <a :href="mailtoHref" class="btn">{{ press.hero.primaryCta }}</a>
          <a :href="press.pdfPath" class="btn-ghost" download>{{ press.pdfLabel }}</a>
        </div>
      </div>

      <div class="order-1 w-full md:order-2 md:justify-self-end">
        <figure class="relative mx-auto w-full max-w-[340px]">
          <div class="pointer-events-none absolute -inset-[12%] -z-10 bg-[radial-gradient(circle_at_50%_42%,var(--accent-soft),transparent_60%)] blur-3xl" />
          <picture>
            <source :srcset="press.hero.headshot.webp" type="image/webp" />
            <img
              :src="press.hero.headshot.jpg"
              :alt="press.hero.headshot.alt"
              width="960"
              height="1200"
              class="aspect-[4/5] w-full rounded-[28px] border border-border object-cover shadow-[var(--shadow)]"
            />
          </picture>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ press: Record<string, any> }>()

const mailtoHref = computed(() => {
  const subject = encodeURIComponent(props.press.cta.mailtoSubject)
  const body = encodeURIComponent(props.press.cta.mailtoBody)
  return `mailto:${props.press.contactEmail}?subject=${subject}&body=${body}`
})
</script>
