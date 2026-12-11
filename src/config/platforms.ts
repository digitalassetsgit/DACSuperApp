/** The four DAC platforms. Phase 1: DiPay is live, the others open a Coming soon page. */
export type PlatformKey = 'dipay' | 'rwa' | 'booking' | 'insurance';

export const platforms: { key: PlatformKey; name: string; desc: string; image: number; live: boolean }[] = [
  { key: 'dipay', name: 'DiPay Payment', desc: 'Wallet, transfers and QR pay', image: require('@assets/design/obj-payments.webp'), live: true },
  { key: 'rwa', name: 'RWA Exchange', desc: 'Gold, stocks, real estate, funds, credit', image: require('@assets/design/obj-coin.webp'), live: false },
  { key: 'booking', name: 'Digital Booking', desc: 'Book and manage services', image: require('@assets/design/obj-apply.webp'), live: false },
  { key: 'insurance', name: 'Digital Insurance', desc: 'Plans, policies and claims', image: require('@assets/design/obj-security.webp'), live: false },
];
