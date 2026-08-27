import type { HomeData } from '../types';
import kinkate from '../assets/kinkate.jpg';
import newsletterBackground from '../assets/newsletter.jpg';

export const home: HomeData = {

  hero: {
    video: { src: 'https://solitudesoftwareltd.com/puretrails/hero.mp4', alt: '' },
    title: 'Arrive Solo, <br />Leave As Friends.',
  },

  fullWidthImage: {
    src: kinkate.src,
    alt: 'Kinkate landscape',
  },

  newsletterBackground: {
    src: newsletterBackground.src,
    alt: 'Mountain landscape viewed from a trail',
  },

};
