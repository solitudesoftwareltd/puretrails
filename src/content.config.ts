import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const difficultyName = z.enum([
  'Easy',
  'Moderate',
  'Adventurous',
  'Challenging',
  'Extreme',
]);

const adventureGrades = defineCollection({
  loader: glob({ pattern: 'grades.md', base: './src/content/adventure-grades' }),
  schema: z.object({
    intro: z.string().optional(),
    paceNote: z.string().optional(),
    grades: z.array(
      z.object({
        name: difficultyName,
        headline: z.string(),
        description: z.string(),
        timeOnFeet: z.string(),
        altitude: z.string(),
        terrain: z.string(),
        logistics: z.string(),
      }),
    ),
  }),
});

const beforeYouTravel = defineCollection({
  loader: glob({ pattern: 'page.md', base: './src/content/before-you-travel' }),
  schema: z.object({
    title: z.string(),
    intro: z.string(),
    provided: z.array(z.string()),
    bring: z.array(z.string()),
    kitListLabel: z.string().default('Full kit list'),
    kitListFile: z.string().optional(),
    image: z
      .object({
        src: z.string(),
        alt: z.string().optional().default("Packing illustration"),
      })
      .optional(),
  }),
});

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
    difficulty: difficultyName,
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

const adventureHub = defineCollection({
  loader: glob({ pattern: 'page.md', base: './src/content/adventures/hub' }),
  schema: z.object({
    title: z.string(),
    kicker: z.string().optional(),
    headline: z.string(),
    intro: z.string(),
    cards: z.array(
      z.object({
        title: z.string(),
        kicker: z.string().optional(),
        description: z.string(),
        href: z.string(),
        image: z.object({
          src: z.string(),
          alt: z.string(),
        }),
      }),
    ),
  }),
});

const adventureExperiences = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/adventures/experiences',
  }),
  schema: z.object({
    title: z.string(),
    kicker: z.string().optional(),
    headline: z.string(),
    subhead: z.string().optional(),
    summary: z.string().optional(),
    image: z
      .object({
        src: z.string(),
        alt: z.string(),
      })
      .optional(),
    aboutTitle: z.string().optional(),
    aboutBody: z.string().optional(),
    sectionsTitle: z.string().optional(),
    cards: z
      .array(
        z.object({
          title: z.string(),
          subtitle: z.string().optional(),
          description: z.string(),
        }),
      )
      .optional(),
    includedTitle: z.string().optional(),
    included: z.array(z.string()).optional(),
    stepsTitle: z.string().optional(),
    steps: z
      .array(
        z.object({
          title: z.string(),
          body: z.string(),
        }),
      )
      .optional(),
    packagesTitle: z.string().optional(),
    packages: z
      .array(
        z.object({
          name: z.string(),
          duration: z.string().optional(),
          detail: z.string().optional(),
          prices: z.array(
            z.object({
              size: z.string(),
              label: z.string(),
              price: z.string(),
              note: z.string().optional(),
            }),
          ),
        }),
      )
      .optional(),
    quote: z
      .object({
        text: z.string(),
        attribution: z.string(),
      })
      .optional(),
    ctaTitle: z.string().optional(),
    ctaBody: z.string().optional(),
    ctaLabel: z.string().optional(),
    ctaHref: z.string().optional(),
    ctaSecondaryLabel: z.string().optional(),
    ctaSecondaryHref: z.string().optional(),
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

export const collections = {
  adventureCards,
  adventureExperiences,
  adventureGrades,
  adventureHub,
  beforeYouTravel,
  home,
  homeListing,
  scheduledTrips,
  scheduledTripsPage,
  stories,
  testimonials,
};
