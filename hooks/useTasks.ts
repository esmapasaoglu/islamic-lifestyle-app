// Sufi App — useTasks Hook (MMKV tabanlı)
// Görev tamamlama mantığı — Store'a kaydeder, streak günceller.

import { useTasksStore, useUserStore } from '@/store';
import { Store } from '@/lib/storage';
import { updateStreak } from '@/lib/streak-calculator';
import { getUserStats } from '@/lib/user-stats';
// Eski importlar (yorum satırında):
// import { supabase, IS_SUPABASE_CONFIGURED } from '@/lib/supabase';
// import { useAuthStore } from '@/store';
// import { checkAndAwardBadges } from '@/lib/badge-checker';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { STORAGE_KEYS } from '@/lib/auth';

export function useTasks() {
  const { toggleTask } = useTasksStore();

  const completeTask = (taskId: string, category: string) => {
    // 1. Optimistic toggle in UI
    toggleTask(taskId);

    const today = new Date().toISOString().split('T')[0];
    
    // 2. MMKV Store'a kaydet
    Store.addTaskCompletion({
      taskId,
      category,
      date: today,
      completedAt: new Date().toISOString(),
    });

    // 3. Streak'i güncelle
    const newStreak = updateStreak();
    useUserStore.setState({ streak: newStreak });

    // 4. Rozet kontrolü (basit)
    const stats = getUserStats();
    const badgeIds = Store.getBadges();
    
    // İlk görev rozeti
    if (stats.totalTasks >= 1 && !badgeIds.includes('ilk_adim')) {
      Store.addBadge('ilk_adim');
    }
    // 7 günlük streak
    if (newStreak >= 7 && !badgeIds.includes('hafta_tamam')) {
      Store.addBadge('hafta_tamam');
    }
    // 10 görev
    if (stats.totalTasks >= 10 && !badgeIds.includes('tasks_10')) {
      Store.addBadge('tasks_10');
    }
  };

  return { completeTask };
}
