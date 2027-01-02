<template>
  <div>
    <Head>
      <Link rel="alternate" type="application/rss+xml" title="RSS Feed" href="/rss.xml" />
      <Link v-if="showDefaultCanonical" rel="canonical" :href="canonicalUrl" />
    </Head>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

const canonicalUrl = computed(() => {
  const baseUrl = 'https://adewaleabati.com'
  return `${baseUrl}${route.path}`
})

// Post detail pages and /links manage their own canonical (posts may point
// to an external canonical_url for syndicated content) — don't duplicate it here.
const showDefaultCanonical = computed(() => !route.path.startsWith('/posts/') && route.path !== '/links')

const description = 'Web engineer, developer advocate and applied AI engineer based in Amsterdam. I help developers build with AI agents and contribute to open source.'

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Adewale Abati',
      alternateName: 'Ace',
      jobTitle: 'Staff Developer Advocate',
      url: 'https://adewaleabati.com',
      sameAs: [
        'https://github.com/acekyd',
        'https://twitter.com/ace_kyd',
        'https://linkedin.com/in/acekyd',
        'https://youtube.com/@acekydtv',
      ],
      image: 'https://res.cloudinary.com/acekyd/image/upload/v1657331180/Blog_Image_opnaq4.png',
      description,
    }),
  }],
})

useSeoMeta({
  title: 'Adewale Abati - Web Engineer & Developer Advocate',
  ogTitle: 'Adewale Abati - Web Engineer & Developer Advocate',
  description,
  ogDescription: description,
  ogImage: 'https://res.cloudinary.com/acekyd/image/upload/v1657331180/Blog_Image_opnaq4.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image',
  twitterCreator: '@ace_kyd',
  twitterSite: '@ace_kyd',
  colorScheme: 'dark light',
})
</script>
