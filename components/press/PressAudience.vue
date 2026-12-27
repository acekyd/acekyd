<template>
  <section class="container-wide py-14 md:py-20">
    <p class="eyebrow mb-2">{{ press.audience.eyebrow }}</p>
    <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ press.audience.title }}</h2>

    <div class="mt-8 grid gap-4 lg:grid-cols-2">
      <article
        v-for="cluster in press.audience.clusters"
        :key="cluster.id"
        class="rounded-3xl border border-border bg-surface p-5 md:p-6"
      >
        <h3 class="text-lg font-semibold text-ink">{{ cluster.title }}</h3>
        <div
          class="mt-4 grid gap-3"
          :class="cluster.stats.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'"
        >
          <a
            v-for="stat in cluster.stats"
            :key="`${cluster.id}-${stat.platform}-${stat.label}`"
            :href="stat.href"
            target="_blank"
            rel="noopener"
            class="card card-hover"
          >
            <p class="text-xs font-medium uppercase tracking-[0.14em] text-ink-faint">
              {{ stat.platform }}<span v-if="stat.handle && stat.handle !== 'engagement'"> · {{ stat.handle }}</span>
            </p>
            <p class="mt-3 text-3xl font-bold tracking-tight text-ink">{{ stat.value }}</p>
            <p class="mt-1 text-sm text-ink-soft">{{ stat.label }}</p>
          </a>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ press: Record<string, any> }>()
</script>
