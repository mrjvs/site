import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    posts: defineCollection({
      type: 'page',
      source: 'posts/**',
      schema: z.object({
        title: z.string(),
        slug: z.string(),
        excerpt: z.string(),
        date: z.string().datetime(),
      })
    }),
  },
})
