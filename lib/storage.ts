// Sufi App — MMKV Storage Layer
// Native: react-native-mmkv | Web: localStorage fallback
// Uygulama silindiğinde veriler otomatik sıfırlanır.

import { Platform } from 'react-native';
import type {
  UserProfile,
  TaskCompletion,
  MoodLog,
  PrayerLog,
  NotificationSettings,
} from '@/types';

// ============ MMKV / WEB ADAPTER ============
// Web'de MMKV çalışmaz — localStorage ile aynı API'yi sağlayan bir wrapper.
interface StorageEngine {
  getString(key: string): string | undefined;
  set(key: string, value: string | number | boolean): void;
  getNumber(key: string): number | undefined;
  getBoolean(key: string): boolean | undefined;
  delete(key: string): void;
  getAllKeys(): string[];
  clearAll(): void;
}

function hasLocalStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function createStorage(): StorageEngine {
  if (Platform.OS !== 'web') {
    // Native — gerçek MMKV
    try {
      const { MMKV } = require('react-native-mmkv');
      return new MMKV({ id: 'sufi-app' });
    } catch {
      // Fallback — eğer native build yoksa (Expo Go vb.)
      console.warn('MMKV yüklenemedi, web fallback kullanılıyor');
    }
  }

  // Web fallback — localStorage ile MMKV API'si
  return {
    getString(key: string): string | undefined {
      if (!hasLocalStorage()) return undefined;
      const v = window.localStorage.getItem(`sufi:${key}`);
      return v !== null ? v : undefined;
    },
    set(key: string, value: string | number | boolean): void {
      if (!hasLocalStorage()) return;
      window.localStorage.setItem(`sufi:${key}`, String(value));
    },
    getNumber(key: string): number | undefined {
      const v = this.getString(key);
      return v !== undefined ? Number(v) : undefined;
    },
    getBoolean(key: string): boolean | undefined {
      const v = this.getString(key);
      if (v === 'true') return true;
      if (v === 'false') return false;
      return undefined;
    },
    delete(key: string): void {
      if (!hasLocalStorage()) return;
      window.localStorage.removeItem(`sufi:${key}`);
    },
    getAllKeys(): string[] {
      if (!hasLocalStorage()) return [];
      return Object.keys(window.localStorage)
        .filter(k => k.startsWith('sufi:'))
        .map(k => k.replace('sufi:', ''));
    },
    clearAll(): void {
      if (!hasLocalStorage()) return;
      this.getAllKeys().forEach(k => window.localStorage.removeItem(`sufi:${k}`));
    },
  };
}

export const storage = createStorage();

// ============ TİP GÜVENLİ STORE ============
export const Store = {
  // --- Kullanıcı profili ---
  getUser: (): UserProfile | null => {
    const data = storage.getString('user');
    return data ? JSON.parse(data) : null;
  },
  setUser: (user: UserProfile) =>
    storage.set('user', JSON.stringify(user)),

  // --- Görev tamamlamaları ---
  getTaskCompletions: (): TaskCompletion[] => {
    const data = storage.getString('task_completions');
    return data ? JSON.parse(data) : [];
  },
  addTaskCompletion: (task: TaskCompletion) => {
    const existing = Store.getTaskCompletions();
    const updated = [...existing, task];
    storage.set('task_completions', JSON.stringify(updated));
  },

  // --- Ruh hali kayıtları ---
  getMoodLogs: (): MoodLog[] => {
    const data = storage.getString('mood_logs');
    return data ? JSON.parse(data) : [];
  },
  addMoodLog: (mood: MoodLog) => {
    const existing = Store.getMoodLogs();
    storage.set('mood_logs', JSON.stringify([...existing, mood]));
  },

  // --- Namaz kayıtları ---
  getPrayerLogs: (): PrayerLog[] => {
    const data = storage.getString('prayer_logs');
    return data ? JSON.parse(data) : [];
  },
  addPrayerLog: (log: PrayerLog) => {
    const existing = Store.getPrayerLogs();
    storage.set('prayer_logs', JSON.stringify([...existing, log]));
  },

  // --- Rozetler ---
  getBadges: (): string[] => {
    const data = storage.getString('badges');
    return data ? JSON.parse(data) : [];
  },
  addBadge: (badgeId: string) => {
    const existing = Store.getBadges();
    if (!existing.includes(badgeId)) {
      storage.set('badges', JSON.stringify([...existing, badgeId]));
    }
  },

  // --- Streak ---
  getStreak: (): number => storage.getNumber('streak') ?? 0,
  setStreak: (value: number) => storage.set('streak', value),

  // --- Haftalık sayaç (tamamlanan görev adedi) ---
  getWeeklyCounter: (): number => storage.getNumber('weekly_counter') ?? 0,
  setWeeklyCounter: (value: number) => storage.set('weekly_counter', value),
  incrementWeeklyCounter: () => {
    const current = Store.getWeeklyCounter();
    const next = current + 1;
    Store.setWeeklyCounter(next);
    return next;
  },
  getWeeklyCounterWeekId: (): string => storage.getString('weekly_counter_week_id') ?? '',
  setWeeklyCounterWeekId: (weekId: string) => storage.set('weekly_counter_week_id', weekId),

  // --- Son aktif gün ---
  getLastActiveDate: (): string =>
    storage.getString('last_active_date') ?? '',
  setLastActiveDate: (date: string) =>
    storage.set('last_active_date', date),

  // --- Görev reset günü ---
  getTaskResetDate: (): string => storage.getString('task_reset_date') ?? '',
  setTaskResetDate: (date: string) => storage.set('task_reset_date', date),

  // --- Onboarding tamamlandı mı ---
  isOnboardingDone: (): boolean =>
    storage.getBoolean('onboarding_done') ?? false,
  setOnboardingDone: () =>
    storage.set('onboarding_done', true),

  // --- Bağış ziyaretleri ---
  getDonationVisits: (): string[] => {
    const data = storage.getString('donation_visits');
    return data ? JSON.parse(data) : [];
  },
  addDonationVisit: () => {
    const today = new Date().toISOString().split('T')[0];
    const existing = Store.getDonationVisits();
    if (!existing.includes(today)) {
      storage.set('donation_visits', JSON.stringify([...existing, today]));
    }
  },

  // --- Bildirim ayarları ---
  getNotificationSettings: (): NotificationSettings => {
    const data = storage.getString('notification_settings');
    return data ? JSON.parse(data) : {
      adhan: true,
      dailyTask: true,
      dailyTaskTime: '08:00',
      morningMotivation: true,
      morningMotivationTime: '07:00',
      eveningReflection: true,
      eveningReflectionTime: '21:00',
    };
  },
  setNotificationSettings: (settings: NotificationSettings) =>
    storage.set('notification_settings', JSON.stringify(settings)),

  // --- Tüm veriyi sil (çıkış için) ---
  clearAll: () => storage.clearAll(),
};
