<template>
  <section v-if="offers.length" id="tools" class="scroll-mt-20 space-y-3">
    <h2 class="eyebrow">Affiliate links</h2>
    <a v-for="offer in offers" :key="offer.id" :href="offer.url" target="_blank"
      rel="sponsored noopener noreferrer" class="card card-hover p-4" @click="trackOffer(offer.id)">
      <span class="flex items-center justify-between gap-3 font-semibold">
        {{ offer.title }}
        <font-awesome-icon :icon="['fas', 'arrow-up-right-from-square']" class="text-sm" />
      </span>
      <span class="mt-1 block text-sm text-ink-soft">{{ offer.description }}</span>
      <span class="mt-2 block text-sm text-accent-ink">{{ offer.disclosure }}</span>
    </a>
  </section>
</template>

<script setup lang="ts">
import { activeAffiliates } from '~/assets/data/affiliates'

const props = defineProps<{ page: 'links' | 'uses', placement: string }>()
const { gtag } = useGtag()
const offers = ref(activeAffiliates(Date.now()))
onMounted(() => { offers.value = activeAffiliates(Date.now()) })

function trackOffer(id: string) {
  gtag('event', 'affiliate_click', {
    page_id: props.page,
    product_id: id,
    entry_placement: props.placement
  })
}
</script>
