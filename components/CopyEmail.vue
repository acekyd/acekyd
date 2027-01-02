<template>
  <div class="inline-flex flex-wrap items-center justify-center gap-2">
    <span class="font-mono text-sm text-ink">{{ email }}</span>
    <button type="button" class="btn-ghost !px-3 !py-1.5 text-xs" @click="copy">
      {{ copied ? copiedLabel : copyLabel }}
    </button>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  email: string
  copyLabel?: string
  copiedLabel?: string
}>(), {
  copyLabel: 'Copy',
  copiedLabel: 'Copied',
})

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  try {
    await navigator.clipboard.writeText(props.email)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch (_) {
    copied.value = false
  }
}

onBeforeUnmount(() => clearTimeout(timer))
</script>
