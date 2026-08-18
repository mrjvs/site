<script setup lang="ts">
import type { IconName } from './Icon.vue'

withDefaults(
  defineProps<{
    icon?: IconName
    to?: string
  }>(),
  {
    to: '#',
  },
)
</script>

<template>
  <a
    :href="to"
    target="_blank"
    rel="noopener noreferrer"
    class="text-sm flex group items-center text-shade-400 hover:text-primary-100 transition-colors leading-relaxed"
  >
    <span
      v-if="icon"
      class="mr-2 text-lg transition-transform duration-200 group-hover:rotate-12 group-hover:scale-105 group-active:rotate-45"
    >
      <Icon :icon="icon" />
    </span>

    <slot />
  </a>
</template>