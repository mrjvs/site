<script setup lang="ts">
withDefaults(
  defineProps<{
    hideName?: boolean
  }>(),
  {
    hideName: false,
  },
)
</script>

<template>
  <div class="flex items-center py-1">
    <div
      class="rounded-full h-5 w-5 mr-2 bg-shade-700 bg-cover bg-center"
      style="background-image: url('https://github.com/mrjvs.png')"
    />

    <p v-if="!hideName" class="text-shade-400 text-sm">
      mrjvs
    </p>
  </div>
</template>