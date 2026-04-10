// Sufi App — Streak Hesaplayıcı (MMKV tabanlı)
// Tüm hesaplama local Store üzerinden yapılır.

import { Store } from './storage';

/**
 * Streak'i günceller ve yeni değeri döner.
 * Bugün zaten sayıldıysa mevcut değeri döner.
 */
export function updateStreak(): number {
  const today = new Date().toISOString().split('T')[0];
  const lastActive = Store.getLastActiveDate();
  const currentStreak = Store.getStreak();

  if (lastActive === today) {
    // Bugün zaten sayıldı
    return currentStreak;
  }

  const yesterday = new Date(Date.now() - 86400000)
    .toISOString().split('T')[0];

  let newStreak: number;

  if (lastActive === yesterday) {
    // Dün aktifti, streak devam ediyor
    newStreak = currentStreak + 1;
  } else {
    // Ara verildi, streak sıfırlandı
    newStreak = 1;
  }

  Store.setStreak(newStreak);
  Store.setLastActiveDate(today);
  return newStreak;
}

/**
 * Mevcut streak'i döner.
 * Son aktif gün bugün veya dün değilse streak sıfırlanır.
 */
export function getStreak(): number {
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000)
    .toISOString().split('T')[0];
  const lastActive = Store.getLastActiveDate();

  // Son aktif gün bugün veya dün değilse streak sıfır
  if (lastActive !== today && lastActive !== yesterday) {
    Store.setStreak(0);
    return 0;
  }

  return Store.getStreak();
}

// ============ ESKİ SUPABASE TABANLI FONKSİYON (YORUM SATIRINDA) ============
// import { supabase, IS_SUPABASE_CONFIGURED } from './supabase';
// import { STORAGE_KEYS } from './auth';
// import AsyncStorage from '@react-native-async-storage/async-storage';
//
// export async function calculateStreak(userId: string, isGuest: boolean): Promise<number> {
//   // ... eski Supabase tabanlı streak hesaplama kodu
//   // Bu fonksiyon artık kullanılmıyor. Yerine updateStreak() ve getStreak() kullanılıyor.
// }
