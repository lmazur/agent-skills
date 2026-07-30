import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

const writing = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    readingMinutes: z.number().optional(),
  }),
})

const customers = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/customers' }),
  schema: z.object({
    customer: z.string(),
    headline: z.string(),
    industry: z.string().optional(),
    publishedAt: z.coerce.date(),
    metric: z
      .object({
        value: z.string(),
        label: z.string(),
      })
      .optional(),
    quote: z
      .object({
        text: z.string(),
        attribution: z.string().optional(),
      })
      .optional(),
    draft: z.boolean().default(false),
  }),
})

export const collections = { writing, customers }
