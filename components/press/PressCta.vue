<template>
  <section class="container-wide py-14 md:py-20">
    <div class="rounded-3xl border border-accent/30 bg-accent-soft p-8 text-center md:p-12">
      <h2 class="text-balance text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ press.cta.title }}</h2>
      <p class="mx-auto mt-3 max-w-xl text-base leading-relaxed text-ink-soft">{{ press.cta.lead }}</p>
      <div class="mt-7 flex flex-wrap items-center justify-center gap-3">
        <a :href="mailtoHref" class="btn">{{ press.cta.primaryCta }}</a>
        <a :href="press.pdfPath" class="btn-ghost" download>{{ press.pdfLabel }}</a>
      </div>
      <p class="mt-5 font-mono text-sm text-ink">
        <a :href="mailtoHref" class="link-underline">{{ press.contactEmail }}</a>
      </p>
      <p class="mt-3 text-xs text-ink-faint">Audience figures as of {{ press.updatedLong }}.</p>
      <p v-if="press.cta.crossLink" class="mt-6 text-sm text-ink-soft">
        {{ press.cta.crossLink.text }}
        <NuxtLink :to="press.cta.crossLink.href" class="link-underline font-medium">{{ press.cta.crossLink.label }} →</NuxtLink>
      </p>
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
