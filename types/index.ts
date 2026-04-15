// Sufi App — Tip Tanımları

// ============ KULLANICI ============
export interface UserProfile {
  id: string;
  name: string;
  gender: 'male' | 'female';
  madhab: 'hanafi' | 'shafii' | 'maliki' | 'hanbali' | 'general';
  contentLevel: 'beginner' | 'intermediate' | 'advanced';
  city?: string;
  latitude?: number;
  longitude?: number;
  timezone: string;
  createdAt: Date;
}

export interface OnboardingData {
  name: string;
  gender: 'male' | 'female';
  madhab: 'hanafi' | 'shafii' | 'maliki' | 'hanbali' | 'general';
  notifications: {
    adhan: boolean;
    dailyTask: boolean;
    dailyTaskTime: string;
    morningMotivation: boolean;
    morningMotivationTime: string;
    eveningReflection: boolean;
    eveningReflectionTime: string;
  };
  location: {
    type: 'gps' | 'city';
    coordinates?: { lat: number; lon: number };
    city?: string;
    country?: string;
  };
}

// ============ RUH HALİ ============
export type MoodType = 'great' | 'good' | 'okay' | 'difficult' | 'struggling';

export interface MoodCheckIn {
  mood: MoodType;
  moodEmoji: string;
  note?: string;
  timestamp: Date;
}

// ============ İÇERİK ============
export interface DailyContent {
  id: string;
  type: 'ayah' | 'hadith' | 'wisdom';
  arabicText?: string;
  turkishText: string;
  source: string;
  sourceVerified: boolean;
  tags: string[];
  mood: string[];
}

// ============ DUA ARŞİVİ ============
export type DuaCategory =
  | 'cevsenul-kebir'
  | 'peygamber-dualari'
  | 'esma-zikirleri'
  | 'zor-zaman-dualari';

export interface DuaEntry {
  id: string;
  title: string;
  category: DuaCategory;
  arabicText: string;
  transcription: string;
  deepMeaning: string;
  source: string;
  useCases: string[];
  keywords: string[];
}

// ============ GÖREVLER ============
export type TaskCategory =
  | 'namaz'
  | 'yemek'
  | 'uyku'
  | 'temizlik'
  | 'sosyal'
  | 'zikir'
  | 'sadaka'
  | 'ilim';

export interface DailyTask {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  difficulty: 'easy' | 'medium' | 'advanced';
  estimatedMinutes: number;
  evidence: string;
  isCompleted: boolean;
  completedAt?: Date;
}

export interface TaskCard {
  checkbox: boolean;
  title: string;
  description: string;
  category: TaskCategory;
  difficulty: string;
  estimatedTime: string;
  evidence: string;
  isStreak: boolean;
  completedDays: boolean[];
}

// ============ NAMAZ ============
export interface PrayerTime {
  name: string;
  nameEn: string;
  time: string;
  icon: string;
  isActive: boolean;
  isCompleted: boolean;
}

export interface PrayerLog {
  prayer: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
  date: string;
  performed: boolean;
  type: 'mosque' | 'home' | 'work' | 'travel';
  includesSunnah: boolean;
}

// ============ BAĞIŞ ============
export interface DonationOrganization {
  id: string;
  name: string;
  logo?: string;
  description: string;
  categories: string[];
  isVerified: boolean;
  websiteUrl: string;
  iban?: string;
}

export interface ZakatCalculation {
  gold: number;
  silver: number;
  cash: number;
  receivables: number;
  tradeGoods: number;
  debts: number;
  nisabGold: number;
  nisabSilver: number;
  totalWealth: number;
  zakatAmount: number;
  isNisabReached: boolean;
}

// ============ ROZETLER ============
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  category: string;
  rarity: 'common' | 'rare' | 'legendary';
}

// ============ AI ============
export interface AISuggestion {
  text: string;
  generatedAt: Date;
  mood: string;
}

// ============ AUTH ============
export interface AuthSession {
  userId: string;
  isGuest: boolean;
  provider: 'apple' | 'google' | 'guest' | null;
  createdAt: string;
}

export interface GuestData {
  streak: number;
  completedTasks: DailyTask[];
  badges: Badge[];
  onboardingData: OnboardingData | null;
}

// ============ USER STATS ============
export interface UserStats {
  currentStreak: number;
  totalTasks: number;
  donateVisitDays: number;
  thisMonth: {
    totalTasks: number;
    ayahsRead: number;
    donationDays: number;
    avgMood: string | null;
  };
  badges: Badge[];
  categoryTotals: Record<string, number>;
  morningTaskStreak: number;
}

// ============ MMKV STORE TİPLERİ ============
export interface TaskCompletion {
  taskId: string;
  category: string;
  date: string; // YYYY-MM-DD
  completedAt: string; // ISO string
}

export interface MoodLog {
  mood: MoodType;
  note?: string;
  logged_at: string; // ISO string
}

export interface NotificationSettings {
  adhan: boolean;
  dailyTask: boolean;
  dailyTaskTime: string;
  morningMotivation: boolean;
  morningMotivationTime: string;
  eveningReflection: boolean;
  eveningReflectionTime: string;
}
