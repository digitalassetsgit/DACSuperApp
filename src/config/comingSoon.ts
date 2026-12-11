import type { PlatformKey } from './platforms';

export type ComingSoonPage = {
  title: string;
  hero: number;
  heroTitle: string;
  intro: string;
  items: { name: string; desc: string; image: number }[];
};

/**
 * RWA Exchange copy is verbatim from Figma frame 10. The Figma file has no
 * Coming soon frame for Digital Booking or Digital Insurance, so those pages
 * reuse the frame 10 layout with their intro slide image and text.
 */
export const comingSoon: Record<Exclude<PlatformKey, 'dipay'>, ComingSoonPage> = {
  rwa: {
    title: 'RWA Exchange',
    hero: require('@assets/design/gold.webp'),
    heroTitle: 'Tokenized real world assets',
    intro: 'The exchange is being prepared for the app. Here is what it will cover.',
    items: [
      { name: 'Gold', desc: 'Tokenized gold holdings', image: require('@assets/design/gold.webp') },
      { name: 'Stocks', desc: 'Tokenized equities', image: require('@assets/design/stocks.webp') },
      { name: 'Real Estate', desc: 'Property backed tokens', image: require('@assets/design/real-estate.webp') },
      { name: 'Funds', desc: 'Fund units on chain', image: require('@assets/design/obj-custody.webp') },
      { name: 'Credit', desc: 'Private credit offerings', image: require('@assets/design/private-credit.webp') },
    ],
  },
  booking: {
    title: 'Digital Booking',
    hero: require('@assets/design/ill-booking-render.jpg'),
    heroTitle: 'Book what you need, digitally',
    intro: 'Reserve services and manage your bookings without the paperwork.',
    items: [],
  },
  insurance: {
    title: 'Digital Insurance',
    hero: require('@assets/design/ill-insurance-render.jpg'),
    heroTitle: 'Cover that lives in your app',
    intro: 'Find a plan, keep your policy close and track a claim from your phone.',
    items: [],
  },
};
