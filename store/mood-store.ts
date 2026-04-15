import { create } from 'zustand';
import { MoodType } from '@/types';
import { AI_SUGGESTIONS } from '@/constants/mock-data';

interface MoodState {
  currentMood: MoodType | null;
  moodNote: string;
  isMoodCheckedIn: boolean;
  guidanceRequestVersion: number;
  setMood: (mood: MoodType) => void;
  setMoodNote: (note: string) => void;
  requestGuidance: () => void;
  resetMood: () => void;
}

export const useMoodStore = create<MoodState>((set) => ({
  currentMood: null,
  moodNote: '',
  isMoodCheckedIn: false,
  guidanceRequestVersion: 0,
  setMood: (mood) =>
    set((state) => ({
      currentMood: mood,
      isMoodCheckedIn: true,
      guidanceRequestVersion: state.guidanceRequestVersion + 1,
    })),
  setMoodNote: (note) => set({ moodNote: note }),
  requestGuidance: () =>
    set((state) => ({ guidanceRequestVersion: state.guidanceRequestVersion + 1 })),
  resetMood: () =>
    set({ currentMood: null, moodNote: '', isMoodCheckedIn: false, guidanceRequestVersion: 0 }),
}));

export function getAISuggestion(mood: MoodType | null): string {
  if (!mood) return AI_SUGGESTIONS.okay;
  return AI_SUGGESTIONS[mood] || AI_SUGGESTIONS.okay;
}
