/**
 * Sample records bundled with the app. There is no backend in phase 1.
 * Every value here comes from the Figma design, which labels them
 * "Illustrative Example" on screen.
 */
import type { IconName } from '@/components/ui/Icon';

export type Currency = 'USD' | 'USDC' | 'USDT';
export type Network = 'Ethereum' | 'Tron' | 'Polygon';

export type Balance = {
  currency: Currency;
  whole: string;
  cents: string;
  sub: string;
  gradient: string;
};

export const balances: Balance[] = [
  { currency: 'USD', whole: '$4,820', cents: '.50', sub: '@zach.dac', gradient: '#1F5E53 0%, #184E45 40%, #0F302B 100%' },
  { currency: 'USDC', whole: '1,250', cents: '.00', sub: 'Blockchain payments', gradient: '#1B574D 0%, #14443C 45%, #0C2924 100%' },
  { currency: 'USDT', whole: '600', cents: '.00', sub: 'Blockchain payments', gradient: '#1B574D 0%, #14443C 45%, #0C2924 100%' },
];

export const balanceLabel: Record<Currency, string> = {
  USD: 'USD balance $4,820.50',
  USDC: 'USDC balance 1,250.00',
  USDT: 'USDT balance 600.00',
};

export type Tx = {
  id: string;
  icon: IconName;
  name: string;
  desc: string;
  amount: string;
  currency: Currency;
  incoming: boolean;
  /** Activity groups. 'older' records are not listed on the Activity screen sample. */
  week: 'this' | 'last' | 'older';
  /** extra detail rows shown on the payment details screen */
  detail?: { title: string; kind: string; amount: string; rows: [string, string][] };
};

export const transactions: Tx[] = [
  { id: 'harbor', icon: 'down', name: 'Harbor Trading', desc: 'Received, Dec 3', amount: '+$1,250.00 USD', currency: 'USD', incoming: true, week: 'this' },
  {
    id: 'lakeside',
    icon: 'up',
    name: 'Lakeside Foods',
    desc: 'QR payment, Dec 2',
    amount: '$84.20 USD',
    currency: 'USD',
    incoming: false,
    week: 'this',
    detail: {
      title: 'Lakeside Foods',
      kind: 'QR payment',
      amount: '$84.20',
      rows: [
        ['Date', 'Dec 2, 2026, 6:12 PM'],
        ['Paid from', 'DiPay wallet, USD balance'],
        ['Fee', 'To be confirmed'],
        ['Merchant ID', 'LKF 00921'],
        ['Reference', 'DP 2412 0218 33'],
      ],
    },
  },
  { id: 'anna', icon: 'down', name: 'Anna Kim', desc: 'Received, Dec 1', amount: '+300.00 USDC', currency: 'USDC', incoming: true, week: 'this' },
  { id: 'wallet-7a3f', icon: 'up', name: 'Wallet 0x7a3F...c91', desc: 'Sent on Tron, Nov 30', amount: '150.00 USDT', currency: 'USDT', incoming: false, week: 'this' },
  { id: 'bank-4821', icon: 'plus', name: 'Bank ending 4821', desc: 'Added money, Nov 30', amount: '+$2,000.00 USD', currency: 'USD', incoming: true, week: 'older' },
  { id: 'mesa', icon: 'up', name: 'Mesa Coffee', desc: 'QR payment, Nov 29', amount: '$12.40 USD', currency: 'USD', incoming: false, week: 'last' },
  { id: 'wallet-91bc', icon: 'down', name: 'Wallet 0x91bC...4e7', desc: 'Received on Polygon, Nov 28', amount: '+120.00 USDT', currency: 'USDT', incoming: true, week: 'last' },
  { id: 'maria-sent', icon: 'up', name: 'Maria Santos', desc: 'Sent, Dec 4', amount: '$300.00 USD', currency: 'USD', incoming: false, week: 'older' },
  { id: 'cashout-4821', icon: 'bank', name: 'Bank ending 4821', desc: 'Cash out, Nov 27', amount: '$500.00 USD', currency: 'USD', incoming: false, week: 'older' },
];

export type Payee = {
  id: string;
  init: string;
  name: string;
  sub: string;
  bg: string;
  c: string;
  kind: 'dipay' | 'bank' | 'wallet';
};

export const payees: Payee[] = [
  { id: 'maria', init: 'MS', name: 'Maria Santos', sub: '@maria.s', bg: '#F1F7D9', c: '#184E45', kind: 'dipay' },
  { id: 'lakeside', init: 'LF', name: 'Lakeside Foods', sub: 'Bank account ending 2290', bg: '#DAE3E1', c: '#0F302B', kind: 'bank' },
  { id: 'anna', init: 'AK', name: 'Anna Kim', sub: '@annakim', bg: '#EDF1F0', c: '#38675F', kind: 'dipay' },
  { id: 'wallet', init: 'W', name: 'Saved wallet', sub: '0x7a3F...c91, Tron', bg: '#184E45', c: '#CBE45D', kind: 'wallet' },
  { id: 'lakeside-merchant', init: 'LF', name: 'Lakeside Foods', sub: 'Verified DiPay merchant', bg: '#184E45', c: '#CBE45D', kind: 'dipay' },
  { id: 'jose', init: 'JR', name: 'Jose Reyes', sub: 'DiPay user', bg: '#184E45', c: '#CBE45D', kind: 'dipay' },
];

/** The four payees shown under "Past payees" in the design. */
export const pastPayees = payees.slice(0, 4);

/** "Send again" row on the wallet home. */
export const favourites = [
  { init: 'MS', name: 'Maria', payee: 'maria', bg: '#F1F7D9', c: '#184E45' },
  { init: 'LF', name: 'Lakeside', payee: 'lakeside', bg: '#DAE3E1', c: '#0F302B' },
  { init: 'JR', name: 'Jose', payee: 'jose', bg: '#184E45', c: '#CBE45D' },
  { init: 'AK', name: 'Anna', payee: 'anna', bg: '#EDF1F0', c: '#38675F' },
] as const;

export const networks: { name: Network; sub: string }[] = [
  { name: 'Ethereum', sub: 'ERC 20' },
  { name: 'Tron', sub: 'TRC 20' },
  { name: 'Polygon', sub: 'Polygon PoS' },
];

export type PayMethod = { id: string; icon: IconName; name: string; sub: string };
export const payMethods: PayMethod[] = [
  { id: 'bank', icon: 'bank', name: 'Bank transfer', sub: 'Linked account ending 4821' },
  { id: 'card', icon: 'card', name: 'Debit card', sub: 'Visa ending 1188' },
  { id: 'crypto', icon: 'swap', name: 'USDC or USDT deposit', sub: 'Get your deposit address and network' },
  { id: 'new', icon: 'plus', name: 'Link a new method', sub: 'Bank, card or wallet' },
];

export type PaymentRequest = { id: string; init: string; name: string; amount: string; note: string; bg: string; c: string; payee: string; currency: Currency; value: string };
export const paymentRequests: PaymentRequest[] = [
  { id: 'r1', init: 'MS', name: 'Maria Santos', amount: '$45.00 USD', note: 'Dinner split, Dec 3', bg: '#F1F7D9', c: '#184E45', payee: 'maria', currency: 'USD', value: '45' },
  { id: 'r2', init: 'AK', name: 'Anna Kim', amount: '100.00 USDC', note: 'Invoice share, Dec 2', bg: '#EDF1F0', c: '#38675F', payee: 'anna', currency: 'USDC', value: '100' },
];
export const earlierRequests = [{ id: 'e1', name: 'Jose Reyes', sub: 'Paid, Nov 28', amount: '$20.00 USD' }];

export const receipts = [
  { id: 'rc1', name: 'Maria Santos', desc: 'Sent, Dec 4', amount: '$300.00 USD', tx: 'maria-sent' },
  { id: 'rc2', name: 'Lakeside Foods', desc: 'QR payment, Dec 2', amount: '$84.20 USD', tx: 'lakeside' },
  { id: 'rc3', name: 'Wallet 0x7a3F...c91', desc: 'Sent on Tron, Nov 30', amount: '150.00 USDT', tx: 'wallet-7a3f' },
  { id: 'rc4', name: 'Anna Kim', desc: 'Received, Dec 1', amount: '+300.00 USDC', tx: 'anna' },
  { id: 'rc5', name: 'Bank ending 4821', desc: 'Added money, Nov 30', amount: '+$2,000.00 USD', tx: 'bank-4821' },
];

export const supportThreads = [
  { id: 's1', title: 'USDC on Tron not showing', last: 'Support: Can you share the reference?', when: 'Today', tint: '#F1F7D9' },
  { id: 's2', title: 'Linking a bank account', last: 'Support: You are all set.', when: 'Nov 26', tint: '#EDF1F0' },
];

export type ChatMessage = { id: string; text: string; me: boolean; time: string };
export const supportChat: ChatMessage[] = [
  { id: 'm1', text: 'Hi Zach, how can we help today?', me: false, time: '9:02 AM' },
  { id: 'm2', text: 'I sent USDC on Tron and the other wallet has not received it yet.', me: true, time: '9:03 AM' },
  { id: 'm3', text: 'Thanks for telling us. Can you share the reference from your receipt?', me: false, time: '9:04 AM' },
  { id: 'm4', text: 'DP 2412 0419 77', me: true, time: '9:04 AM' },
  { id: 'm5', text: 'Got it. We are checking the network now and will update you here.', me: false, time: '9:06 AM' },
];

export const profile = { name: 'Zach Barbaza', first: 'Zach', handle: '@zach.dac', initials: 'ZB', email: 'zach@example.com' };

export const devices = [
  { id: 'd1', name: 'iPhone 15 Pro', sub: 'Manila, active now', current: true },
  { id: 'd2', name: 'iPad Air', sub: 'Manila, Nov 30', current: false },
];
export const loginHistory = [
  { id: 'l1', name: 'Login on iPhone 15 Pro', sub: 'Dec 4, 9:02 AM, Manila' },
  { id: 'l2', name: 'Login on iPad Air', sub: 'Nov 30, 8:15 PM, Manila' },
];

/** Sample results returned by the mock payment call. */
export const sampleReceipt = { date: 'Dec 4, 2026, 10:41 AM', reference: 'DP 2412 0419 77' };
export const sampleMerchant = { init: 'LF', name: 'Lakeside Foods', amount: '84.20', currency: 'USD' as Currency };
export const depositAddress = { short: 'TXq4...9kP (sample address)' };
export const myCode = { link: 'dipay.ai/zach.dac' };
