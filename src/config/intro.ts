/** Intro slides, text verbatim from the Figma frames 02 to 06. */
export type IntroSlide = {
  key: string;
  image: number;
  eyebrow: string;
  title: string;
  desc: string;
  chips?: string[];
  /** fade the bottom of the image into the card (RWA slide) */
  fade?: boolean;
};

export const introSlides: IntroSlide[] = [
  {
    key: 'welcome',
    image: require('@assets/design/ill-welcome-render.jpg'),
    eyebrow: 'DIGITAL ASSETS CAPITAL',
    title: 'One app for everything we build',
    desc: 'Sign in once and reach every DAC platform from the same place.',
  },
  {
    key: 'rwa',
    image: require('@assets/design/gold.webp'),
    eyebrow: 'RWA EXCHANGE',
    title: 'Real world assets, tokenized',
    desc: 'Explore gold, stocks, real estate, funds and credit in one exchange.',
    chips: ['Gold', 'Stocks', 'Real Estate', 'Funds', 'Credit'],
    fade: true,
  },
  {
    key: 'dipay',
    image: require('@assets/design/ill-dipay-coins.jpg'),
    eyebrow: 'DIPAY PAYMENT',
    title: 'Pay and get paid with DiPay',
    desc: 'Send money, scan a QR and pay in USD, USDC or USDT in a few taps.',
  },
  {
    key: 'booking',
    image: require('@assets/design/ill-booking-render.jpg'),
    eyebrow: 'DIGITAL BOOKING',
    title: 'Book what you need, digitally',
    desc: 'Reserve services and manage your bookings without the paperwork.',
  },
  {
    key: 'insurance',
    image: require('@assets/design/ill-insurance-render.jpg'),
    eyebrow: 'DIGITAL INSURANCE',
    title: 'Cover that lives in your app',
    desc: 'Find a plan, keep your policy close and track a claim from your phone.',
  },
];
