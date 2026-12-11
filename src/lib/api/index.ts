/**
 * The only place screens get data from. Phase 1 reads bundled sample data.
 * A real backend can replace these functions later without touching screens.
 */
import * as data from './data';
import type { Currency, Network } from './data';

export * from './data';

const wait = <T,>(value: T) => Promise.resolve(value);

export const api = {
  balances: () => wait(data.balances),
  transactions: () => wait(data.transactions),
  transaction: (id: string) => wait(data.transactions.find((t) => t.id === id) ?? null),
  payees: () => wait(data.payees),
  requests: () => wait(data.paymentRequests),
  receipts: () => wait(data.receipts),
  supportThreads: () => wait(data.supportThreads),
  supportChat: () => wait(data.supportChat),
  /** Mock payment. Always succeeds and returns the sample receipt fields. */
  sendPayment: (_input: { payeeId: string; amount: string; currency: Currency; network?: Network; note?: string }) =>
    wait({ ok: true as const, ...data.sampleReceipt }),
  /** Mock support message. */
  sendSupportMessage: (text: string) => wait({ ok: true as const, text }),
};

/** Synchronous lookups for screens that render from bundled data. */
export const findPayee = (id: string) => data.payees.find((p) => p.id === id) ?? data.payees[0];
export const findTx = (id: string) => data.transactions.find((t) => t.id === id) ?? null;
