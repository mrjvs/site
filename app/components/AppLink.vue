<script setup lang="ts">
withDefaults(
  defineProps<{
    to?: string
  }>(),
  {
    to: '#',
  },
)
</script>

<template>
  <NuxtLink
    :to="to"
    class="text-sm inline-flex group font-semibold items-center text-primary-100 transition-colors hover:underline"
  >
    <span class="mr-1">
      <slot />
    </span>

    <span
      class="text-lg transition-transform duration-200 group-hover:rotate-45 group-hover:scale-105 group-active:translate-x-0.5"
    >
      <Icon icon="link" />
    </span>
  </NuxtLink>
</template>
