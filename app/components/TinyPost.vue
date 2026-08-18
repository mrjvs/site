<script setup lang="ts">
defineProps<{
  post: PostExcerpt
}>()
</script>

<template>
  <NuxtLink
    :to="post.path"
    class="group hover:bg-shade-600 -m-4 p-4 rounded-lg active:scale-105 transition duration-100"
  >
    <article>
      <Heading no-spacing>
        <span class="flex items-center">
          {{ post.title }}

          <span
            class="group-hover:translate-x-0 -translate-x-2 text-2xl mt-0.5 group-hover:opacity-50 opacity-0 transition duration-100"
          >
            <Icon icon="chevronRight" />
          </span>
        </span>
      </Heading>

      <Paragraph no-spacing class="mb-3 mt-2">
        {{ post.excerpt }}
      </Paragraph>

      <NiceDate :date="post.publishDate" />
    </article>
  </NuxtLink>
</template>