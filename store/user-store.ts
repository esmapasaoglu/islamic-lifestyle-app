import { create } from 'zustand';

interface UserState {
  name: string;
  gender: 'male' | 'female';
  madhab: string;
  city: string;
  latitude: number;
  longitude: number;
  streak: number;
  totalTasksCompleted: number;
  isOnboarded: boolean;
  setName: (name: string) => void;
  setGender: (gender: 'male' | 'female') => void;
  setMadhab: (madhab: string) => void;
  setLocation: (city: string, lat: number, lon: number) => void;
  setOnboarded: (value: boolean) => void;
}

export const useUserStore = create<UserState>((set) => ({
  name: 'Kullanıcı',
  gender: 'male',
  madhab: 'hanafi',
  city: 'İstanbul',
  latitude: 41.0082,
  longitude: 28.9784,
  streak: 0,
  totalTasksCompleted: 0,
  isOnboarded: false,
  setName: (name) => set({ name }),
  setGender: (gender) => set({ gender }),
  setMadhab: (madhab) => set({ madhab }),
  setLocation: (city, latitude, longitude) => set({ city, latitude, longitude }),
  setOnboarded: (value) => set({ isOnboarded: value }),
}));
