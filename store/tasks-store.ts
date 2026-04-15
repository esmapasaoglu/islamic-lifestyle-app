import { create } from 'zustand';
import { DailyTask } from '@/types';
import { DAILY_TASKS } from '@/constants/mock-data';
import { getDayIndex } from '@/lib/daily-content';
import { Store } from '@/lib/storage';

interface TasksState {
  tasks: DailyTask[];
  completedToday: number;
  totalToday: number;
  weeklyCompleted: number;
  weeklyTotal: number;
  toggleTask: (taskId: string) => boolean;
  resetDailyIfNeeded: () => void;
  syncWeeklyCounter: () => void;
  getCompletionRate: () => number;
}

const WEEKLY_TARGET = 35;

function todayIso(): string {
  return new Date().toISOString().split('T')[0];
}

function getWeekId(date: Date): string {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay();
  const diffToMonday = (day + 6) % 7;
  d.setDate(d.getDate() - diffToMonday);
  return d.toISOString().split('T')[0];
}

function getUserDifficultyBand(): 'easy' | 'medium' | 'advanced' {
  const allCompletions = Store.getTaskCompletions();
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(Date.now() - i * 86400000);
    return d.toISOString().split('T')[0];
  });
  const last7Set = new Set(last7Days);
  const weeklyCompletions = allCompletions.filter((c) => last7Set.has(c.date)).length;
  const ratio = weeklyCompletions / (7 * 3); // günlük 3 görev baz alınır

  if (ratio >= 0.75) return 'advanced';
  if (ratio >= 0.4) return 'medium';
  return 'easy';
}

function orderByDay(tasks: DailyTask[]): DailyTask[] {
  if (tasks.length === 0) return [];
  const start = getDayIndex() % tasks.length;
  return [...tasks.slice(start), ...tasks.slice(0, start)];
}

function buildDailyTasks(): DailyTask[] {
  const band = getUserDifficultyBand();

  const normalized = DAILY_TASKS.map((t) => ({
    ...t,
    difficulty: t.difficulty === 'hard' ? 'advanced' : t.difficulty,
    isCompleted: false,
    completedAt: undefined,
  })) as DailyTask[];

  const easyPool = normalized.filter((t) => t.difficulty === 'easy');
  const mediumPool = normalized.filter((t) => t.difficulty === 'medium');
  const advancedPool = normalized.filter((t) => t.difficulty === 'advanced');

  if (band === 'easy') {
    return orderByDay(easyPool).slice(0, 3);
  }
  if (band === 'medium') {
    return [...orderByDay(easyPool).slice(0, 2), ...orderByDay(mediumPool).slice(0, 2)];
  }
  return [
    ...orderByDay(easyPool).slice(0, 2),
    ...orderByDay(mediumPool).slice(0, 2),
    ...orderByDay(advancedPool).slice(0, 1),
  ];
}

function ensureWeeklyCounterWindow(): number {
  const currentWeekId = getWeekId(new Date());
  const savedWeekId = Store.getWeeklyCounterWeekId();
  if (savedWeekId !== currentWeekId) {
    Store.setWeeklyCounter(0);
    Store.setWeeklyCounterWeekId(currentWeekId);
    return 0;
  }
  return Store.getWeeklyCounter();
}

function buildInitialState() {
  const today = todayIso();
  const lastReset = Store.getTaskResetDate();
  const needsReset = lastReset !== today;

  const tasks = needsReset ? buildDailyTasks() : buildDailyTasks();
  if (needsReset) {
    Store.setTaskResetDate(today);
  }
  const weeklyCompleted = ensureWeeklyCounterWindow();
  return {
    tasks,
    completedToday: tasks.filter((t) => t.isCompleted).length,
    totalToday: tasks.length,
    weeklyCompleted,
    weeklyTotal: WEEKLY_TARGET,
  };
}

export const useTasksStore = create<TasksState>((set, get) => ({
  ...buildInitialState(),
  toggleTask: (taskId) => {
    let isNowCompleted = false;
    set((state) => {
      const updatedTasks = state.tasks.map((task) => {
        if (task.id !== taskId) return task;
        isNowCompleted = !task.isCompleted;
        return {
          ...task,
          isCompleted: isNowCompleted,
          completedAt: isNowCompleted ? new Date() : undefined,
        };
      });
      const completedToday = updatedTasks.filter((t) => t.isCompleted).length;
      return { tasks: updatedTasks, completedToday };
    });
    return isNowCompleted;
  },
  resetDailyIfNeeded: () => {
    const today = todayIso();
    const lastReset = Store.getTaskResetDate();
    if (lastReset === today) return;
    const nextTasks = buildDailyTasks();
    Store.setTaskResetDate(today);
    set({
      tasks: nextTasks,
      completedToday: 0,
      totalToday: nextTasks.length,
    });
  },
  syncWeeklyCounter: () => {
    set({ weeklyCompleted: ensureWeeklyCounterWindow() });
  },
  getCompletionRate: () => {
    const state = get();
    if (state.totalToday === 0) return 0;
    return Math.round((state.completedToday / state.totalToday) * 100);
  },
}));
