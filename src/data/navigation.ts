import type { NavService } from '../types';

// Add or reorder services here — Nav and Footer both pull from this list
export const services: NavService[] = [
  { title: 'Listed Buildings', slug: 'listed-buildings' },
  { title: 'Agriculture',      slug: 'agriculture' },
  { title: 'Renewables',       slug: 'renewables' },
  { title: 'Commercial',       slug: 'commercial' },
  { title: 'Domestic',         slug: 'domestic' },
];
