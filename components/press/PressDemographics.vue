<template>
  <section class="container-wide py-14 md:py-20">
    <p class="eyebrow mb-2">{{ press.demographics.eyebrow }}</p>
    <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ press.demographics.title }}</h2>

    <div class="mt-8 grid gap-4 lg:grid-cols-2">
      <article
        v-for="item in press.demographics.platforms"
        :key="item.platform"
        class="rounded-3xl border border-border bg-surface p-5 md:p-6"
      >
        <h3 class="text-lg font-semibold text-ink">{{ item.platform }}</h3>

        <p class="mt-5 text-xs font-medium uppercase tracking-[0.14em] text-ink-faint">Gender</p>
        <div class="mt-3 space-y-3">
          <div v-for="row in item.gender" :key="row.label">
            <div class="mb-1 flex items-baseline justify-between gap-3 text-sm">
              <span class="text-ink-soft">{{ row.label }}</span>
              <span class="font-semibold text-ink">{{ row.value }}%</span>
            </div>
            <div class="h-2 overflow-hidden rounded-full bg-muted">
              <div class="h-full rounded-full bg-accent" :style="{ width: row.value + '%' }" />
            </div>
          </div>
        </div>

        <p class="mt-6 text-xs font-medium uppercase tracking-[0.14em] text-ink-faint">Age</p>
        <div class="mt-3 space-y-3">
          <div v-for="row in item.ages" :key="row.label">
            <div class="mb-1 flex items-baseline justify-between gap-3 text-sm">
              <span class="text-ink-soft">{{ row.label }}</span>
              <span class="font-semibold text-ink">{{ row.value }}%</span>
            </div>
            <div class="h-2 overflow-hidden rounded-full bg-muted">
              <div class="h-full rounded-full bg-accent" :style="{ width: row.value + '%' }" />
            </div>
          </div>
        </div>
      </article>
    </div>

    <p class="mt-4 text-xs text-ink-faint">{{ press.demographics.source }}</p>
  </section>
</template>

<script setup lang="ts">
defineProps<{ press: Record<string, any> }>()
</script>
