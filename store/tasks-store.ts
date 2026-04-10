import { create } from 'zustand';
import { DailyTask } from '@/types';
import { DAILY_TASKS } from '@/constants/mock-data';

interface TasksState {
  tasks: DailyTask[];
  completedToday: number;
  totalToday: number;
  weeklyCompleted: number;
  weeklyTotal: number;
  toggleTask: (taskId: string) => void;
  getCompletionRate: () => number;
}

export const useTasksStore = create<TasksState>((set, get) => ({
  tasks: DAILY_TASKS,
  completedToday: 0,
  totalToday: DAILY_TASKS.length,
  weeklyCompleted: 18,
  weeklyTotal: 35,
  toggleTask: (taskId) =>
    set((state) => {
      const updatedTasks = state.tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              isCompleted: !task.isCompleted,
              completedAt: !task.isCompleted ? new Date() : undefined,
            }
          : task
      );
      const completedToday = updatedTasks.filter((t) => t.isCompleted).length;
      return { tasks: updatedTasks, completedToday };
    }),
  getCompletionRate: () => {
    const state = get();
    if (state.totalToday === 0) return 0;
    return Math.round((state.completedToday / state.totalToday) * 100);
  },
}));
