import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ColorScheme = 'light' | 'dark';

type ThemeState = {
  colorScheme: ColorScheme;
  setColorScheme: (next: ColorScheme) => void;
  toggleColorScheme: () => void;
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      colorScheme: 'light',
      setColorScheme: (next) => set({ colorScheme: next }),
      toggleColorScheme: () => set({ colorScheme: get().colorScheme === 'dark' ? 'light' : 'dark' }),
    }),
    {
      name: 'colorScheme',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ colorScheme: state.colorScheme }),
    },
  ),
);
