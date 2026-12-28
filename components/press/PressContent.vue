<template>
  <section class="container-wide py-14 md:py-20">
    <p class="eyebrow mb-2">{{ press.content.eyebrow }}</p>
    <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ press.content.title }}</h2>
    <p v-if="press.content.note" class="mt-3 text-sm text-ink-faint">{{ press.content.note }}</p>

    <div class="mt-8 grid gap-4 sm:grid-cols-2">
      <article
        v-for="(item, i) in press.content.items"
        :key="`${item.title}-${i}`"
        class="card"
        :class="item.todo ? 'border-dashed' : ''"
      >
        <p class="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">
          <span v-if="item.todo" class="mr-2 text-accent-ink">TODO</span>{{ item.platform }}
        </p>
        <h3 class="mt-2 text-base font-semibold text-ink">{{ item.title }}</h3>
        <p class="mt-2 text-sm text-ink-faint">{{ item.metric }}</p>
        <p v-if="item.url" class="mt-2 truncate text-xs text-ink-faint">{{ item.url }}</p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ press: Record<string, any> }>()
</script>
