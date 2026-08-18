<script setup lang="ts">
withDefaults(
  defineProps<{
    noSpacing?: boolean
  }>(),
  {
    noSpacing: false,
  },
)
</script>

<template>
  <p
    :class="[
      'text-sm text-shade-400 leading-relaxed',
      { 'mb-4': !noSpacing },
    ]"
  >
    <slot />
  </p>
</template>