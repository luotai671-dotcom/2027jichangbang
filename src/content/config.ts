import { defineCollection, z } from 'astro:content';

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  summary: z.string().optional(),
  author: z.string().default('2027机场榜编辑部'),
  publishedAt: z.string().default('2026-12-10'),
  updatedAt: z.string().default('2026-12-10'),
  category: z.string().default('机场推荐'),
  tags: z.array(z.string()).default([]),
  keyword: z.string().optional(),
  source: z.string().default('2027机场榜资料库')
});

export const collections = {
  articles: defineCollection({ type: 'content', schema: articleSchema }),
  reviews: defineCollection({ type: 'content', schema: articleSchema }),
  categories: defineCollection({ type: 'content', schema: articleSchema })
};
