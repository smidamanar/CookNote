import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useMMKVString } from 'react-native-mmkv';
import { storage } from '@/store/storage';
import { useAuthStore } from '@/store/useAuthStore';
import { darkColors, lightColors, type Colors } from '@/theme';
type ThemeValue = { isDark: boolean; colors: Colors; toggleTheme: () => void };
const ThemeContext = createContext<ThemeValue | null>(null);
export function ThemeProvider({ children }: { children: ReactNode }) {
  const userId = useAuthStore(state => state.sessionUserId);
  const themeKey = userId ? `theme:${userId}` : 'theme';
  const [mode, setMode] = useMMKVString(themeKey, storage);
  const isDark = mode === 'dark';
  const value = useMemo<ThemeValue>(
    () => ({
      isDark,
      colors: isDark ? darkColors : lightColors,
      toggleTheme: () => setMode(isDark ? 'light' : 'dark'),
    }),
    [isDark, setMode],
  );
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
export function useTheme(): ThemeValue {
  const ctx = useContext(ThemeContext);
  if (ctx === null)
    throw new Error('useTheme doit être utilisé dans ThemeProvider');
  return ctx;
}
