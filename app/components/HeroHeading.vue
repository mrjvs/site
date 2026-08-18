<script setup lang="ts">
withDefaults(
  defineProps<{
    subtitle?: string
    noSpacing?: boolean
  }>(),
  {
    noSpacing: false,
  },
)
</script>

<template>
  <h1
    :class="[
      'text-3xl text-shade-300 font-bold font-display',
      { 'mb-4 mt-2': !noSpacing },
    ]"
  >
    <slot />

    <span v-if="subtitle" class="text-shade-350">
      – {{ subtitle }}
    </span>
  </h1>
</template>