// Sufi App — Kullanıcı İstatistikleri (MMKV tabanlı)
// Tüm istatistikler local Store üzerinden hesaplanır.

import { Store } from './storage';
import { getStreak } from './streak-calculator';
import { UserStats, Badge } from '@/types';
import { BADGES } from '@/constants/mock-data';

function groupByCategory(tasks: { category: string }[]): Record<string, number> {
  return tasks.reduce((acc, task) => {
    const cat = task.category || 'genel';
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
}

/**
 * Kullanıcı istatistiklerini hesaplar.
 * Tüm veri lokal MMKV Store'dan gelir.
 */
export function getUserStats(): UserStats {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
    .toISOString().split('T')[0];

  const allTasks = Store.getTaskCompletions();
  const allMoods = Store.getMoodLogs();
  const donationVisits = Store.getDonationVisits();
  const badgeIds = Store.getBadges();

  // Bu ayki veriler
  const monthTasks = allTasks.filter(t => t.date >= monthStart);
  const monthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const monthMoods = allMoods.filter(m => m.logged_at.startsWith(monthPrefix));
  const monthDonations = donationVisits.filter(d => d >= monthStart);

  // Ortalama ruh hali skoru
  const moodScores: Record<string, number> = {
    great: 5, good: 4, okay: 3, difficult: 2, struggling: 1,
  };
  const moodLabels: Record<number, string> = {
    5: 'Harika', 4: 'İyi', 3: 'Orta', 2: 'Zor', 1: 'Çok Zor',
  };

  let avgMoodLabel: string | null = null;
  if (monthMoods.length > 0) {
    const validMoods = monthMoods.filter(m => moodScores[m.mood] !== undefined);
    if (validMoods.length > 0) {
      const avgScore = validMoods.reduce((s, m) => s + moodScores[m.mood], 0) / validMoods.length;
      avgMoodLabel = moodLabels[Math.round(avgScore)] || null;
    }
  }

  // Rozet bilgilerini metadata ile eşleştir
  const badges: Badge[] = badgeIds.map(id => {
    const meta = BADGES.find(b => b.id === id);
    return {
      id,
      name: meta?.name || 'Gizli Rozet',
      description: meta?.description || '',
      icon: meta?.icon || '🏅',
      category: meta?.category || 'genel',
      rarity: (meta?.rarity as 'common' | 'rare' | 'legendary') || 'common',
    };
  });

  return {
    currentStreak: getStreak(),
    totalTasks: allTasks.length,
    donateVisitDays: donationVisits.length,
    thisMonth: {
      totalTasks: monthTasks.length,
      ayahsRead: monthTasks.filter(t => t.category === 'ilim').length,
      donationDays: monthDonations.length,
      avgMood: avgMoodLabel,
    },
    badges,
    categoryTotals: groupByCategory(allTasks),
    morningTaskStreak: 0, // Gelecekte eklenecek
  };
}

// ============ ESKİ SUPABASE TABANLI FONKSİYON (YORUM SATIRINDA) ============
// import { supabase, IS_SUPABASE_CONFIGURED } from './supabase';
// import { STORAGE_KEYS } from './auth';
// import AsyncStorage from '@react-native-async-storage/async-storage';
//
// export async function getUserStats(userId: string, isGuest: boolean): Promise<UserStats> {
//   // ... eski async Supabase tabanlı istatistik hesaplama
//   // Bu fonksiyon artık kullanılmıyor. Yerine senkron getUserStats() kullanılıyor.
// }
