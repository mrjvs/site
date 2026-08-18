<script setup lang="ts">
const isOpen = ref(false)

onMounted(() => {
  setTimeout(() => {
    isOpen.value = true
  }, 100)
})
</script>

<template>
  <div
    :class="[
      'absolute top-0 inset-x-0 bg-gradient-to-b from-shade-550 to-transparent h-[300px] pointer-events-none opacity-0 transition-opacity duration-[2s]',
      { 'opacity-100': isOpen },
    ]"
  />
</template>