
import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),

    author: z.string().default('YeahSingers Editorial'),
    category: z.string().default('Entertainment'),

    tags: z.array(z.string()).default([]),

    image: z.string().optional(),
    draft: z.boolean().default(false),

    // SEO fields
    seoTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    seoDescription: z.string().optional(),

    // Custom URL slug
    slug: z.string().optional()
  })
});

export const collections = { posts };
