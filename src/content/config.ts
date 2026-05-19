import { defineCollection, z } from 'astro:content';

const services = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    order: z.number(),
    summary: z.string(),       // Short blurb for cards / meta description
    highlights: z.array(z.string()), // Key bullet points for service page sidebar
    featured: z.boolean().default(false),
  }),
});

export const collections = { services };
