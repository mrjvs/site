<script setup lang="ts">
export type BreadcrumbItem = {
  label: string
  to?: string
}

defineProps<{
  items: BreadcrumbItem[]
}>()
</script>

<template>
  <div class="flex items-center mt-5">
    <template
      v-for="(item, index) in items"
      :key="`${item.label}-${index}`"
    >
      <span
        v-if="index > 0"
        class="mx-3 bg-shade-700 h-4 w-px rotate-12 block"
      />

      <NuxtLink
        v-if="item.to"
        :to="item.to"
        class="text-shade-500 hover:text-primary-100 transition-colors duration-100"
      >
        <span class="text-sm">
          {{ item.label }}
        </span>
      </NuxtLink>

      <span
        v-else
        class="text-shade-400"
      >
        <span class="text-sm">
          {{ item.label }}
        </span>
      </span>
    </template>
  </div>
</template>