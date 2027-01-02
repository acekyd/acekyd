<template>
  <section class="container-wide py-14 md:py-20">
    <p class="eyebrow mb-2">{{ press.whatIMake.eyebrow }}</p>
    <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ press.whatIMake.title }}</h2>
    <p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">{{ press.whatIMake.lead }}</p>

    <div class="mt-8 grid gap-4 md:grid-cols-3">
      <article v-for="item in press.whatIMake.items" :key="item.name" class="card">
        <h3 class="text-lg font-semibold text-ink">{{ item.name }}</h3>
        <p class="mt-2 text-sm leading-relaxed text-ink-faint">{{ item.detail }}</p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ press: Record<string, any> }>()
</script>
