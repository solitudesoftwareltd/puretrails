// ─── Shared primitives ────────────────────────────────────────────────────────

export interface Image {
  src: string;   // path relative to /public, e.g. '/images/hero.jpg'
  alt: string;
}

export interface Video {
  src: string;   // path relative to /public, e.g. '/images/hero.mp4'
  alt: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  location?: string;
}

// ─── Home page ────────────────────────────────────────────────────────────────

export interface HomeHero {
  video: Video;
  title: string;
}

export interface HomeIntroduction {
  image: Image;
  text: string;
}

export interface HomeData {
  hero: HomeHero;
  introduction: HomeIntroduction;
}

// Note: Scheduled trips are managed via the content collection
// (src/content/adventures/scheduled-trips/*.md + src/content.config.ts), not via
// static types here. See CollectionEntry<'scheduledTrips'> for its shape.
