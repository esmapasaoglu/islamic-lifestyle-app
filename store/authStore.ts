// Sufi App — Auth State (Zustand) — DEVRE DIŞI
import { create } from 'zustand';

export type AuthProvider = 'apple' | 'google' | 'guest' | null;

interface AuthState {
  isAuthenticated: boolean;
  isGuest: boolean;
  userId: string | null;
  authProvider: AuthProvider;
  nudgeDismissedAt: number | null;
  isLoading: boolean;
  setAuth: (data: any) => void;
  setGuest: (userId: string) => void;
  setNudgeDismissed: (timestamp: number) => void;
  setLoading: (loading: boolean) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: true, // Her zaman açık
  isGuest: true,
  userId: 'local-user',
  authProvider: 'guest',
  nudgeDismissedAt: null,
  isLoading: false,

  setAuth: () => {},
  setGuest: () => {},
  setNudgeDismissed: () => {},
  setLoading: () => {},
  clearAuth: () => {},
}));
