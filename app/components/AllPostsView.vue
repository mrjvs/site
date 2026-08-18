<script setup lang="ts">
const { data } = await useAsyncData('posts', () =>
  queryCollection('posts')
    .order('date', 'DESC')
    .all()
)

const posts = computed(() => data.value
?.map(toPostExcerpt) ?? []
)
</script>

<template>
  <div class="grid grid-cols-1 gap-16">
    <LargePost
      v-for="post in posts"
      :key="post.path"
      :post="post"
    />
  </div>
</template>


