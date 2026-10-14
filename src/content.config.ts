import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const scheduledTripsPage = defineCollection({
  loader: glob({ pattern: 'page.md', base: './src/content/adventures/scheduled-trips-page' }),
  schema: z.object({
    title: z.string(),
    intro: z.string().optional(),
    highlightedTrip: z.string(),
  }),
});

const departureSchema = z.object({
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  season: z.number(),
  soldOut: z.boolean().default(false),
  isNew: z.boolean().default(false),
  isEarlyBird: z.boolean().default(false),
  badge: z.string().optional(),
  spacesLeft: z
    .union([z.string(), z.number()])
    .optional()
    .transform((value) =>
      value === undefined || value === "" ? undefined : String(value),
    ),
  bookingUrl: z.string().optional(),
  note: z.string().optional(),
  priceNote: z.string().optional(),
  price: z.number(),
  priceAfter: z.number().optional(),
  priceDeadline: z.coerce.date().optional(),
  priceLabel: z.string(),
  maxGuests: z.number(),
});

const scheduledTrips = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/adventures/scheduled-trips' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    region: z.enum(['UK', 'Europe', 'Caucasus', 'Asia']),
    durationDays: z.number(),
    difficulty: z.enum(['Easy', 'Moderate', 'Adventurous', 'Challenging', 'Extreme']),
    summary: z.string(),
    included: z.array(z.string()),
    featured: z.boolean().default(false),
    image: z.object({
      src: z.string(),
      alt: z.string(),
    }).optional(),
    longDescription: z.string().optional(),
    base: z.object({
      title: z.string(),
      location: z.string(),
      description: z.string(),
      image: z.object({
        src: z.string(),
        alt: z.string(),
      }).optional(),
    }).optional(),
    download: z.object({
      title: z.string(),
      description: z.string(),
      file: z.string(),
    }).optional(),
    importantNotes: z.array(
      z.object({
        title: z.string(),
        body: z.string(),
      })
    ).optional(),
    highlights: z.array(z.string()).optional(),
    adventurerQuotes: z
      .array(
        z.object({
          quote: z.string(),
          name: z.string(),
          highlighted: z.boolean().default(false),
          images: z
            .array(
              z.object({
                src: z.string(),
                alt: z.string(),
              }),
            )
            .max(5)
            .optional(),
        }),
      )
      .optional(),
    schedule: z.array(
      z.object({
        activity: z.string(),
        title: z.string(),
        distance: z.string().optional(),
        elevation: z.string().optional(),
        detail: z.string(),
        image: z.object({
          src: z.string(),
          alt: z.string(),
        }).optional(),
      })
    ).optional(),
    departures: z.array(departureSchema).min(1),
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
        mediaUrl: z.string().optional(),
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

export const collections = { adventureCards, home, homeListing, scheduledTrips, scheduledTripsPage, stories, testimonials };
