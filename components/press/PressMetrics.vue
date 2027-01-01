<template>
  <section class="container-wide py-14 md:py-20">
    <div class="mb-8 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p class="eyebrow mb-2">{{ press.metrics.eyebrow }}</p>
        <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ press.metrics.title }}</h2>
      </div>
      <p class="font-mono text-xs text-ink-faint">{{ press.metrics.updatedNote }}</p>
    </div>

    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <a
        v-for="stat in press.metrics.platforms"
        :key="stat.platform"
        :href="stat.href"
        target="_blank"
        rel="noopener"
        class="card card-hover"
      >
        <p class="text-xs font-medium uppercase tracking-[0.14em] text-ink-faint">
          {{ stat.platform }} · {{ stat.handle }}
        </p>
        <p class="mt-3 text-3xl font-bold tracking-tight text-ink">{{ stat.value }}</p>
        <p class="mt-1 text-sm text-ink-soft">{{ stat.label }}</p>
        <p class="mt-3 text-xs leading-relaxed text-ink-faint">{{ stat.detail }}</p>
        <p v-if="stat.note" class="mt-2 font-mono text-[11px] text-ink-faint">{{ stat.note }}</p>
      </a>
    </div>

    <div v-if="press.metrics.secondary?.length" class="mt-4 grid gap-3" :class="press.metrics.secondary.length > 1 ? 'sm:grid-cols-2' : ''">
      <a
        v-for="stat in press.metrics.secondary"
        :key="stat.platform"
        :href="stat.href"
        target="_blank"
        rel="noopener"
        class="card card-hover flex items-baseline justify-between gap-4"
      >
        <div>
          <p class="text-xs font-medium uppercase tracking-[0.14em] text-ink-faint">
            {{ stat.platform }} · {{ stat.handle }}
          </p>
          <p class="mt-1 text-sm text-ink-soft">{{ stat.label }}</p>
        </div>
        <p class="text-2xl font-bold tracking-tight text-ink">{{ stat.value }}</p>
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ press: Record<string, any> }>()
</script>
