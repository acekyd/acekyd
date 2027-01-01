<template>
  <section id="get-in-touch" class="container-wide scroll-mt-24 py-14 md:py-20">
    <div class="rounded-3xl border border-accent/30 bg-accent-soft p-8 text-center md:p-12">
      <h2 class="text-balance text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ press.cta.title }}</h2>
      <p class="mx-auto mt-3 max-w-xl text-base leading-relaxed text-ink-soft">{{ press.cta.lead }}</p>

      <div class="mt-7 flex flex-wrap items-center justify-center gap-3">
        <a
          v-for="platform in press.cta.platforms"
          :key="platform.label"
          :href="platform.href"
          target="_blank"
          rel="noopener"
          class="btn-ghost"
        >
          {{ platform.label }} · {{ platform.handle }}
        </a>
      </div>

      <div class="mt-6">
        <CopyEmail
          :email="press.contactEmail"
          :copy-label="press.cta.copyLabel"
          :copied-label="press.cta.copiedLabel"
        />
      </div>

      <div class="mt-6">
        <a :href="press.pdfPath" class="btn-ghost" download>{{ press.pdfLabel }}</a>
      </div>

      <p class="mt-5 text-xs text-ink-faint">Audience figures as of {{ press.updatedLong }}.</p>
      <p v-if="press.cta.crossLink" class="mt-6 text-sm text-ink-soft">
        {{ press.cta.crossLink.text }}
        <NuxtLink :to="press.cta.crossLink.href" class="link-underline font-medium">{{ press.cta.crossLink.label }} →</NuxtLink>
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ press: Record<string, any> }>()
</script>
