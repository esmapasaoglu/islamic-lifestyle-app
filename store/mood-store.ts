import { create } from 'zustand';
import { MoodType } from '@/types';
import { AI_SUGGESTIONS } from '@/constants/mock-data';

interface MoodState {
  currentMood: MoodType | null;
  moodNote: string;
  isMoodCheckedIn: boolean;
  setMood: (mood: MoodType) => void;
  setMoodNote: (note: string) => void;
  resetMood: () => void;
}

export const useMoodStore = create<MoodState>((set) => ({
  currentMood: null,
  moodNote: '',
  isMoodCheckedIn: false,
  setMood: (mood) => set({ currentMood: mood, isMoodCheckedIn: true }),
  setMoodNote: (note) => set({ moodNote: note }),
  resetMood: () => set({ currentMood: null, moodNote: '', isMoodCheckedIn: false }),
}));

export function getAISuggestion(mood: MoodType | null): string {
  if (!mood) return AI_SUGGESTIONS.okay;
  return AI_SUGGESTIONS[mood] || AI_SUGGESTIONS.okay;
}
