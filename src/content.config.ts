import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
export const categories = ['essays','stories','memories','research','translations','islamic-studies','travel','reflections'] as const;
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(), subtitle: z.string().optional(), excerpt: z.string(),
    category: z.enum(categories), tags: z.array(z.string()).default([]),
    date: z.coerce.date(), updated: z.coerce.date().optional(),
    author: z.string().default('Jayed Ahmad'),
    lang: z.enum(['bn','en','ar']).default('bn'),
    cover: z.string().optional(), coverAlt: z.string().default(''),
    coverCaption: z.string().optional(), coverCredit: z.string().optional(),
    featured: z.boolean().default(false), draft: z.boolean().default(false),
    readingTime: z.number().optional(), seoTitle: z.string().optional(), seoDescription: z.string().optional(),
  }),
});
export const collections = { articles };
