<template>
  <section class="container-wide py-14 md:py-20">
    <p class="eyebrow mb-2">{{ press.assets.eyebrow }}</p>
    <h2 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{{ press.assets.title }}</h2>

    <div class="mt-8 grid gap-4 lg:grid-cols-2">
      <article v-for="bio in bios" :key="bio.label" class="card flex flex-col">
        <div class="flex items-center justify-between gap-3">
          <h3 class="text-base font-semibold text-ink">{{ bio.label }}</h3>
          <button type="button" class="btn-ghost !px-3 !py-1.5 text-xs" @click="copy(bio.text, bio.label)">
            {{ copied === bio.label ? press.assets.copiedLabel : press.assets.copyLabel }}
          </button>
        </div>
        <p class="mt-3 text-sm leading-relaxed text-ink-soft">{{ bio.text }}</p>
      </article>
    </div>

    <div class="mt-4 flex flex-wrap items-center gap-3">
      <a :href="press.hero.headshot.download" class="btn-ghost" download="adewale-abati-headshot.jpg">
        {{ press.assets.headshotLabel }}
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ press: Record<string, any> }>()

const bios = computed(() => [props.press.assets.shortBio, props.press.assets.longBio])
const copied = ref('')
let timer: ReturnType<typeof setTimeout> | undefined

async function copy(text: string, label: string) {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = label
    clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = ''
    }, 1800)
  } catch (_) {
    copied.value = ''
  }
}

onBeforeUnmount(() => clearTimeout(timer))
</script>
