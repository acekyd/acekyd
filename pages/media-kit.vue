<template>
  <div>
    <template v-for="id in press.sectionOrder" :key="id">
      <PressHero v-if="id === 'hero'" :press="press" />
      <PressMetrics v-else-if="id === 'metrics'" :press="press" />
      <PressWhatIMake v-else-if="id === 'whatIMake'" :press="press" />
      <PressDemographics v-else-if="id === 'demographics'" :press="press" />
      <PressContent v-else-if="id === 'content'" :press="press" />
      <PressFormats v-else-if="id === 'formats'" :press="press" />
      <PressProcess v-else-if="id === 'process'" :press="press" />
      <PressCta v-else-if="id === 'cta'" :press="press" />
    </template>
  </div>
</template>

<script setup lang="ts">
import pressData from 'assets/data/press.json'

const press = pressData as Record<string, any>
const title = press.seo.title
const description = press.seo.description
const ogImage = press.seo.ogImage
const pageUrl = 'https://adewaleabati.com/media-kit'

useHead({ titleTemplate: title })
useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogUrl: pageUrl,
  ogImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: ogImage,
  twitterCreator: '@acekyd',
})
</script>
