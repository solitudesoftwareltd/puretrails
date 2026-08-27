import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const scheduledTrips = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/adventures/scheduled-trips' }),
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
    schedule: z.array(
      z.object({
        day: z.number(),
        title: z.string(),
        distance: z.string(),
        elevation: z.string(),
        detail: z.string(),
      })
    ).optional(),
  }),
});

const home = defineCollection({
  loader: glob({ pattern: '{introduction,highlighted-adventure}.md', base: './src/content/home' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    shortIntro: z.string(),
    boxes: z.array(
      z.object({
        mediaType: z.enum(['image', 'video']).optional(),
        mediaUrl: z.string().url().optional(),
        title: z.string(),
        description: z.string(),
        icon: z.string().optional(),
      })
    ).length(5).optional(),
  }),
});

const adventureCards = defineCollection({
  loader: glob({ pattern: 'adventure-cards.md', base: './src/content/home' }),
  schema: z.object({
    boxes: z.array(
      z.object({
        title: z.string(),
        subtitle: z.string(),
        description: z.string(),
        image: z.string(),
        link: z.string(),
      })
    ).length(4),
  }),
});

const homeListing = defineCollection({
  loader: glob({ pattern: 'listing.md', base: './src/content/home' }),
  schema: z.object({
    rows: z.array(
      z.object({
        image: z.string(),
        title: z.string(),
        description: z.string(),
      })
    ),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/home/testimonials' }),
  schema: z.object({
    image: z.string(),
    name: z.string(),
    adventure: z.string(),
  }),
});

const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.object({
    title: z.string(),
    publishedAt: z.coerce.date(),
    image: z.string(),
    excerpt: z.string(),
    link: z.string(),
  }),
});

export const collections = { adventureCards, home, homeListing, scheduledTrips, stories, testimonials };
