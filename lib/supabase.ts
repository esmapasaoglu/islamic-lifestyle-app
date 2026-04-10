// Sufi App — Supabase Client
// Mock modda çalışır: env değişkenleri sağlanmadığında auth fonksiyonları
// yerel AsyncStorage ile fallback yapar.

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

// SecureStore web'de mevcut değil — Platform kontrolü ile import
let SecureStore: any = null;
if (Platform.OS !== 'web') {
  SecureStore = require('expo-secure-store');
}

// ============ SECURE STORE ADAPTER ============
// Supabase auth tokenlarını SecureStore'da (native) veya localStorage'da (web) saklar
const SecureStoreAdapter = {
  getItem: async (key: string): Promise<string | null> => {
    if (Platform.OS === 'web') {
      if (typeof window === 'undefined') return null;
      return localStorage.getItem(key);
    }
    try {
      return await SecureStore?.getItemAsync(key);
    } catch {
      return null;
    }
  },
  setItem: async (key: string, value: string): Promise<void> => {
    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined') {
        localStorage.setItem(key, value);
      }
      return;
    }
    try {
      await SecureStore?.setItemAsync(key, value);
    } catch {
      // Silently fail — token persist hatası kritik değil
    }
  },
  removeItem: async (key: string): Promise<void> => {
    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(key);
      }
      return;
    }
    try {
      await SecureStore?.deleteItemAsync(key);
    } catch {
      // Silently fail
    }
  },
};

// ============ SUPABASE CLIENT ============
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

// Mock modu: URL veya Key boşsa Supabase devre dışı
export const IS_SUPABASE_CONFIGURED = !!(SUPABASE_URL && SUPABASE_ANON_KEY);

let supabase: SupabaseClient | null = null;

if (IS_SUPABASE_CONFIGURED) {
  supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    /* auth: {
      storage: SecureStoreAdapter,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true, // OAuth yönergeleri için web'de true olmalı
    }, */
  });
}

export { supabase };
export default supabase;
