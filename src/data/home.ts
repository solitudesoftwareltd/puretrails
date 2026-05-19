import type { HomeData } from '../types';

export const home: HomeData = {

  hero: {
    image: { src: '/images/home-hero.jpg', alt: '' },
    title: 'Your hero title here',
  },

  whatWeBring: [
    {
      image:       { src: '/images/bring-1.jpg', alt: '' },
      title:       'Item one title',
      description: 'Item one description.',
    },
    {
      image:       { src: '/images/bring-2.jpg', alt: '' },
      title:       'Item two title',
      description: 'Item two description.',
    },
    // Add more items as needed
  ],

  introduction: {
    image: { src: '/images/intro.jpg', alt: '' },
    text:  'Your introduction copy here.',
  },

  certifications: {
    items: [
      { src: '/images/certs/niceic.png',  alt: 'NICEIC Registered' },
      { src: '/images/certs/mcs.png',     alt: 'MCS Certified' },
      { src: '/images/certs/ozev.png',    alt: 'OZEV Approved' },
      // Add further certification logos here
    ],
  },

  rootedInSouthWest: {
    image: { src: '/images/south-west.jpg', alt: '' },
    text:  'Your "rooted in the south west" copy here.',
  },

  enquiryToCompletion: [
    {
      icon:        '/icons/step-1.svg',
      title:       'Step one',
      description: 'Step one description.',
    },
    {
      icon:        '/icons/step-2.svg',
      title:       'Step two',
      description: 'Step two description.',
    },
    {
      icon:        '/icons/step-3.svg',
      title:       'Step three',
      description: 'Step three description.',
    },
    {
      icon:        '/icons/step-4.svg',
      title:       'Step four',
      description: 'Step four description.',
    },
    {
      icon:        '/icons/step-5.svg',
      title:       'Step five',
      description: 'Step five description.',
    },
  ],

};
