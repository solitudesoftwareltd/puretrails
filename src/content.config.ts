import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const destinations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/destinations' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    order: z.number(),
    summary: z.string(),             // Short blurb for cards / meta description
    highlights: z.array(z.string()), // Key bullet points for destination page sidebar
    featured: z.boolean().default(false),
    image: z.object({
      src: z.string(),
      alt: z.string(),
    }).optional(),
  }),
});

export const collections = { destinations };
