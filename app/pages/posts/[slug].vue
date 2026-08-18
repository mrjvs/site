<script setup lang="ts">
const route = useRoute()

const { data: post } = await useAsyncData(
  `post-${route.params.slug}`,
  () =>
    queryCollection('posts')
      .path(`/posts/${route.params.slug}`)
      .first()
)

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Post not found',
  })
}

const breadcrumbItems = computed(() => [
  { label: 'Home', to: '/' },
  { label: 'Posts', to: '/posts' },
  { label: post.value!.title },
])
</script>

<template>
  <BackgroundGradient />

  <div class="relative">
    <ContentLayout>
      <template #navigation>
        <Breadcrumb :items="breadcrumbItems" />
      </template>

      <main v-if="post">
        <NiceDate :date="post.publishDate" />

        <ContentRenderer :value="post" />
      </main>

      <template #footer>
        <FooterView />
      </template>
    </ContentLayout>
  </div>
</template>