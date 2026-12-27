<template>
  <section class="container-wide py-14 md:py-20">
    <p class="eyebrow mb-2">{{ press.formats.eyebrow }}</p>
    <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ press.formats.title }}</h2>

    <div class="mt-8 grid gap-4 sm:grid-cols-2">
      <article v-for="item in press.formats.items" :key="item.name" class="card">
        <h3 class="text-lg font-semibold text-ink">{{ item.name }}</h3>
        <p class="mt-2 text-sm leading-relaxed text-ink-faint">{{ item.detail }}</p>
      </article>
    </div>

    <div class="mt-6 flex flex-wrap items-center gap-3">
      <a :href="ratesHref" class="btn-ghost">{{ press.formats.ratesCta }}</a>
      <p class="text-sm text-ink-faint">{{ press.formats.ratesNote }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ press: Record<string, any> }>()

const ratesHref = computed(() => {
  const subject = encodeURIComponent('Rate request')
  const body = encodeURIComponent(props.press.cta.mailtoBody)
  return `mailto:${props.press.contactEmail}?subject=${subject}&body=${body}`
})
</script>
