// ─── Shared primitives ────────────────────────────────────────────────────────

export interface Image {
  src: string;   // path relative to /public, e.g. '/images/hero.jpg'
  alt: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  location?: string;
}

// ─── Home page ────────────────────────────────────────────────────────────────

export interface HomeHero {
  image: Image;
  title: string;
}

export interface WhatWeBringItem {
  image: Image;
  title: string;
  description: string;
}

export interface HomeIntroduction {
  image: Image;
  text: string;
}

export interface HomeCertifications {
  // Each item is just a logo image — add a name for the alt text
  items: Image[];
}

export interface RootedInSouthWest {
  image: Image;
  text: string;
}

export interface EnquiryStep {
  // icon: path to an SVG or image in /public, or an inline SVG string
  icon: string;
  title: string;
  description: string;
}

export interface HomeData {
  hero: HomeHero;
  whatWeBring: WhatWeBringItem[];
  introduction: HomeIntroduction;
  certifications: HomeCertifications;
  rootedInSouthWest: RootedInSouthWest;
  enquiryToCompletion: EnquiryStep[];  // expects exactly 5 steps
}

// Note: Destinations are managed via the content collection
// (src/content/destinations/*.md + src/content.config.ts), not via
// static types here. See CollectionEntry<'destinations'> for its shape.
