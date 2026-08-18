<script setup lang="ts">
import { DateTime } from 'luxon'

const props = defineProps<{
  date: Date | string
}>()

const formattedDate = computed(() => {
  const date =
    props.date instanceof Date
      ? DateTime.fromJSDate(props.date)
      : DateTime.fromISO(props.date)

  const now = DateTime.now()
  const diff = now.diff(date)

  if (diff.as('seconds') < 30) {
    return 'Just now'
  }

  if (diff.as('days') < 14) {
    return date.toRelative()
  }

  if (date.year !== now.year) {
    return date.toFormat('DDD')
  }

  return date.toFormat('d LLLL')
})
</script>

<template>
  <span class="text-xs text-shade-500">
    {{ formattedDate }}
  </span>
</template>