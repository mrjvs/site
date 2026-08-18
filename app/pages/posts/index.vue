<script setup lang="ts">
const breadcrumbItems = [
  { label: 'Home', to: '/' },
  { label: 'Posts' },
]
</script>

<template>
  <ContentLayout>
    <template #navigation>
      <Breadcrumb :items="breadcrumbItems" />
    </template>

    <main>
      <AllPostsView />
    </main>

    <template #footer>
      <FooterView />
    </template>
  </ContentLayout>
</template>