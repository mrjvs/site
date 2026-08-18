<script setup lang="ts">
const { data } = await useAsyncData('newest-posts', () =>
  queryCollection('posts')
    .order('date', 'DESC')
    .limit(2)
    .all()
)

const posts = computed(() =>
  data.value?.map(toPostExcerpt) ?? []
)
</script>

<template>
  <div class="flex items-end justify-between mb-3">
    <Heading no-spacing>Blog</Heading>
    <Link to="/posts">All posts</Link>
  </div>

  <Divider />

  <div class="grid grid-cols-2 gap-8 mt-7">
    <TinyPost
      v-for="post in posts"
      :key="post.path"
      :post="post"
    />
  </div>
</template>