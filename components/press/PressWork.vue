<template>
  <section class="container-wide py-14 md:py-20">
    <p class="eyebrow mb-2">{{ press.work.eyebrow }}</p>
    <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ press.work.title }}</h2>

    <div class="mt-8 grid gap-4 sm:grid-cols-2">
      <template v-for="item in press.work.items" :key="item.title">
        <a
          v-if="item.href?.startsWith('http') || item.href?.startsWith('/slides/')"
          :href="item.href"
          :target="item.href?.startsWith('http') ? '_blank' : undefined"
          :rel="item.href?.startsWith('http') ? 'noopener' : undefined"
          class="card card-hover group"
        >
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">{{ item.kicker }}</p>
          <h3 class="mt-2 text-base font-semibold text-ink transition-colors group-hover:text-accent-ink">{{ item.title }}</h3>
          <p class="mt-2 text-sm text-ink-faint">{{ item.detail }}</p>
        </a>
        <NuxtLink
          v-else-if="item.href"
          :to="item.href"
          class="card card-hover group"
        >
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">{{ item.kicker }}</p>
          <h3 class="mt-2 text-base font-semibold text-ink transition-colors group-hover:text-accent-ink">{{ item.title }}</h3>
          <p class="mt-2 text-sm text-ink-faint">{{ item.detail }}</p>
        </NuxtLink>
        <article v-else class="card">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">{{ item.kicker }}</p>
          <h3 class="mt-2 text-base font-semibold text-ink">{{ item.title }}</h3>
          <p class="mt-2 text-sm text-ink-faint">{{ item.detail }}</p>
        </article>
      </template>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ press: Record<string, any> }>()
</script>
