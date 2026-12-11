/**
 * Mock sign in for phase 1. There is no backend: Log in, Face ID and
 * Create account always succeed and open the app. Replace signIn,
 * register and signOut with real calls later. Screens only use this file.
 */
import { z } from 'zod';
import { create } from 'zustand';

export const loginSchema = z.object({
  email: z.string().trim(),
  password: z.string(),
});
export type LoginValues = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  fullName: z.string().trim(),
  email: z.string().trim(),
  mobile: z.string().trim(),
  password: z.string(),
  agree: z.boolean(),
});
export type RegisterValues = z.infer<typeof registerSchema>;

type Session = { name: string; email: string } | null;

type AuthState = {
  session: Session;
  signIn: (values: Partial<LoginValues>) => Promise<{ ok: true }>;
  signInWithFaceId: () => Promise<{ ok: true }>;
  register: (values: Partial<RegisterValues>) => Promise<{ ok: true }>;
  signOut: () => void;
};

export const useAuth = create<AuthState>((set) => ({
  session: null,
  // Mock: accept anything, even empty fields.
  signIn: async (values) => {
    set({ session: { name: 'Zach Barbaza', email: values.email || 'zach@example.com' } });
    return { ok: true };
  },
  signInWithFaceId: async () => {
    set({ session: { name: 'Zach Barbaza', email: 'zach@example.com' } });
    return { ok: true };
  },
  register: async (values) => {
    set({ session: { name: values.fullName || 'Zach Barbaza', email: values.email || 'zach@example.com' } });
    return { ok: true };
  },
  signOut: () => set({ session: null }),
}));
