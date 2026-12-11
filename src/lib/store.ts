import { create } from 'zustand';
import type { Currency, Network } from './api';

type Theme = 'light' | 'dark';

type SendDraft = {
  payeeId: string;
  currency: Currency;
  /** typed amount, digits and one dot, for example "300" or "12.5" */
  amount: string;
  note: string;
  network: Network;
  /** where the payment started, for the review copy */
  source: 'send' | 'qr' | 'request';
};

const emptyDraft: SendDraft = { payeeId: 'maria', currency: 'USD', amount: '', note: '', network: 'Tron', source: 'send' };

type AppState = {
  theme: Theme;
  setTheme: (t: Theme) => void;
  hideBalance: boolean;
  toggleHideBalance: () => void;
  draft: SendDraft;
  startSend: (patch?: Partial<SendDraft>) => void;
  updateDraft: (patch: Partial<SendDraft>) => void;
  declinedRequests: string[];
  declineRequest: (id: string) => void;
  notify: Record<string, boolean>;
  toggleNotify: (key: string) => void;
  security: { faceId: boolean; twoStep: boolean };
  setSecurity: (patch: Partial<AppState['security']>) => void;
};

export const useApp = create<AppState>((set) => ({
  theme: 'light',
  setTheme: (theme) => set({ theme }),
  hideBalance: false,
  toggleHideBalance: () => set((s) => ({ hideBalance: !s.hideBalance })),
  draft: emptyDraft,
  startSend: (patch) => set({ draft: { ...emptyDraft, ...patch } }),
  updateDraft: (patch) => set((s) => ({ draft: { ...s.draft, ...patch } })),
  declinedRequests: [],
  declineRequest: (id) => set((s) => ({ declinedRequests: [...s.declinedRequests, id] })),
  notify: {},
  toggleNotify: (key) => set((s) => ({ notify: { ...s.notify, [key]: !s.notify[key] } })),
  security: { faceId: true, twoStep: true },
  setSecurity: (patch) => set((s) => ({ security: { ...s.security, ...patch } })),
}));

/** "300" -> { whole: "300", cents: ".00" }, "12.5" -> { whole: "12.5", cents: "0" } for the big amount display. */
export function splitAmount(raw: string): { whole: string; cents: string } {
  const value = raw === '' ? '0' : raw;
  const [int, dec] = value.split('.');
  const whole = Number(int || '0').toLocaleString('en-US');
  if (dec === undefined) return { whole, cents: '.00' };
  return { whole: `${whole}.${dec}`, cents: '00'.slice(dec.length) };
}

/** "300" -> "300.00" */
export function fixed(raw: string): string {
  const n = Number(raw || '0');
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function pressKey(raw: string, key: string): string {
  if (key === 'back') return raw.slice(0, -1);
  if (key === '.') return raw.includes('.') ? raw : (raw || '0') + '.';
  const [, dec] = raw.split('.');
  if (dec !== undefined && dec.length >= 2) return raw;
  if (raw === '0') return key;
  if (raw.replace('.', '').length >= 9) return raw;
  return raw + key;
}
