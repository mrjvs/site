<script setup lang="ts">
defineProps<{
  post: PostExcerpt
}>()
</script>

<template>
  <article>
    <NiceDate :date="post.publishDate" />

    <Heading no-spacing>
      {{ post.title }}
    </Heading>

    <Paragraph no-spacing class="mb-3 mt-2">
      {{ post.excerpt }}
    </Paragraph>

    <Link :to="post.path">
      Read post
    </Link>
  </article>
</template>