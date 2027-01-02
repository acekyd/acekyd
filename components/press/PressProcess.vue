<template>
  <section class="container-wide py-14 md:py-20">
    <p class="eyebrow mb-2">{{ press.process.eyebrow }}</p>
    <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ press.process.title }}</h2>

    <ol class="mt-8 grid gap-4 md:grid-cols-3">
      <li v-for="step in press.process.steps" :key="step.n" class="card">
        <p class="font-mono text-xs text-accent-ink">{{ step.n }}</p>
        <h3 class="mt-2 text-lg font-semibold text-ink">{{ step.title }}</h3>
        <p class="mt-2 text-sm leading-relaxed text-ink-faint">{{ step.detail }}</p>
      </li>
    </ol>

    <div class="mt-4 grid gap-4 md:grid-cols-3">
      <article v-for="item in press.process.principles" :key="item.title" class="rounded-2xl border border-border bg-surface p-5">
        <h3 class="text-base font-semibold text-ink">{{ item.title }}</h3>
        <p class="mt-2 text-sm leading-relaxed text-ink-faint">{{ item.detail }}</p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ press: Record<string, any> }>()
</script>
