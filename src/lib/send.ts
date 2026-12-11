import { findPayee, type Currency, type Payee } from './api';
import { fixed } from './store';

/** Big amount text for review and receipt. USD shows a dollar sign, stablecoins show the code. */
export function amountText(raw: string, currency: Currency) {
  return currency === 'USD' ? `$${fixed(raw)}` : `${fixed(raw)} ${currency}`;
}

export function amountWithCode(raw: string, currency: Currency) {
  return currency === 'USD' ? `$${fixed(raw)} USD` : `${fixed(raw)} ${currency}`;
}

/** How the recipient card reads on the amount and network screens. */
export function recipientCard(p: Payee) {
  if (p.kind === 'wallet') return { title: 'Wallet address', sub: '0x7a3F...c91d (sample)' };
  return { title: p.name, sub: p.sub };
}

export function paymentType(p: Payee, source: 'send' | 'qr' | 'request', network: string, currency: Currency) {
  if (source === 'qr') return 'QR payment';
  if (p.kind === 'wallet') return `Wallet transfer, ${network}`;
  if (p.kind === 'bank') return 'Bank transfer';
  return currency === 'USD' ? 'DiPay to DiPay' : `DiPay to DiPay, ${currency}`;
}

export { findPayee };
