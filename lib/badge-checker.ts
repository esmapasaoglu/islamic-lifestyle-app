import { supabase, IS_SUPABASE_CONFIGURED } from './supabase';
import { STORAGE_KEYS } from './auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Badge, UserStats } from '@/types';
import { BADGES } from '@/constants/mock-data';

interface BadgeRule {
  id: string;
  name: string;
  check: (stats: UserStats) => boolean;
}

const BADGE_RULES: BadgeRule[] = [
  {
    id: 'b1', // Sabah Ereni
    name: 'Sabah Ereni',
    check: (stats) => stats.morningTaskStreak >= 7,
  },
  {
    id: 'b2', // Zikir Ehli
    name: 'Zikir Ehli',
    check: (stats) => (stats.categoryTotals['zikir'] || 0) >= 20 || (stats.categoryTotals['t5'] || 0) >= 20,
  },
  {
    id: 'b3', // Cömert Gönül
    name: 'Cömert Gönül',
    check: (stats) => stats.donateVisitDays >= 3,
  },
  {
    id: 'b4', // Hafız Adayı
    name: 'Hafız Adayı',
    check: (stats) => (stats.categoryTotals['ilim'] || 0) >= 30, // Simplified rule approximation
  },
  {
    id: 'b5', // Sünnet Savaşçısı
    name: 'Sünnet Savaşçısı',
    check: (stats) => stats.currentStreak >= 21,
  },
  // Extra specific rules explicitly requested
  {
    id: 'ilk_adim',
    name: 'İlk Adım',
    check: (stats) => stats.totalTasks >= 1,
  },
  {
    id: 'hafta_tamam',
    name: 'Hafta Tamam',
    check: (stats) => stats.currentStreak >= 7,
  },
];

export async function checkAndAwardBadges(
  userId: string,
  isGuest: boolean,
  stats: UserStats
): Promise<Badge[]> {
  const newAwards: Badge[] = [];

  // ==== GUEST / MOCK MODE ====
  if (isGuest || !IS_SUPABASE_CONFIGURED || !supabase) {
    try {
      const badgesRaw = await AsyncStorage.getItem(STORAGE_KEYS.GUEST_BADGES);
      let existingBadges: any[] = badgesRaw ? JSON.parse(badgesRaw) : [];
      const alreadyEarned = new Set(existingBadges.map(b => b.id || b.badge_id));

      for (const rule of BADGE_RULES) {
        if (!alreadyEarned.has(rule.id) && rule.check(stats)) {
          const badgeMeta = BADGES.find(x => x.id === rule.id);
          const newBadge = {
            id: rule.id,
            badge_id: rule.id,
            name: rule.name,
            unlockedAt: new Date().toISOString(),
            description: badgeMeta?.description || '',
            icon: badgeMeta?.icon || '🏅',
            category: badgeMeta?.category || 'genel',
            rarity: badgeMeta?.rarity || 'common',
          };
          
          existingBadges.push(newBadge);
          newAwards.push(newBadge as Badge);
        }
      }

      if (newAwards.length > 0) {
        await AsyncStorage.setItem(STORAGE_KEYS.GUEST_BADGES, JSON.stringify(existingBadges));
      }
    } catch {
      // sessiz yoksay
    }
  } 
  // ==== SUPABASE MODE ====
  else {
    try {
      const { data: existingBadges } = await supabase
        .from('user_badges')
        .select('badge_id')
        .eq('user_id', userId);

      const alreadyEarned = new Set(existingBadges?.map(b => b.badge_id));

      for (const rule of BADGE_RULES) {
        if (!alreadyEarned.has(rule.id) && rule.check(stats)) {
          await supabase.from('user_badges').insert({
            user_id: userId,
            badge_id: rule.id,
          });
          
          const badgeMeta = BADGES.find(x => x.id === rule.id);
          newAwards.push({
            id: rule.id,
            name: rule.name,
            description: badgeMeta?.description || '',
            icon: badgeMeta?.icon || '🏅',
            category: badgeMeta?.category || 'genel',
            rarity: (badgeMeta?.rarity as any) || 'common',
            unlockedAt: new Date()
          });
        }
      }
    } catch (error) {
       console.warn("Badge check failed:", error);
    }
  }

  return newAwards;
}
