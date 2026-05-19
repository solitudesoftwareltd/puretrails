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

// ─── Service pages ────────────────────────────────────────────────────────────

export interface ServiceHero {
  image: Image;
  title: string;
  description: string;
}

export interface SubService {
  id: string;          // used as the anchor, e.g. 'rewiring' → /services/domestic#rewiring
  title: string;
  bannerImage: Image;
  content: string;     // can be plain text or simple HTML string
  testimonial: Testimonial;
}

export interface ServiceData {
  hero: ServiceHero;
  overview: string;    // introductory copy for the service
  subServices: SubService[];
}

// ─── Navigation ───────────────────────────────────────────────────────────────

export interface NavService {
  title: string;
  slug: string;        // matches the page filename, e.g. 'domestic'
}
