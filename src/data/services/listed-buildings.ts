import type { ServiceData } from '../../types';

export const listedBuildings: ServiceData = {

  hero: {
    image:       { src: '/images/services/listed-buildings-hero.jpg', alt: '' },
    title:       'Listed Buildings',
    description: 'Sensitive electrical work for protected properties.',
  },

  overview: 'Your listed buildings overview copy here.',

  subServices: [
    // Add your listed buildings sub-services here following the same shape as domestic.ts
    // Each needs: id, title, bannerImage, content, testimonial
  ],

};
