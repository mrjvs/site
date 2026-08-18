import type { Collections } from "@nuxt/content";

export type PostExcerpt = {
  title: string;
  excerpt: string;
  url: string;
  publishDate: Date;
};

export function toPostExcerpt(post: Collections['posts']): PostExcerpt {
  return {
    excerpt: post.excerpt,
    title: post.title,
    publishDate: new Date(post.date),
    url: `/posts/${post.slug}`,
  };
}