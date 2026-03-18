'use client';

import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { ConfigProvider, theme as antdTheme } from 'antd';
import viVN from 'antd/locale/vi_VN';
import enUS from 'antd/locale/en_US';
import { lightTheme, darkTheme } from '@/config/theme';

type ThemeMode = 'light' | 'dark';
type LocaleKey = 'vi' | 'en';

interface ThemeContextValue {
  mode: ThemeMode;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  mode: 'light',
  toggleTheme: () => {},
  setThemeMode: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

const localeMap = {
  vi: viVN,
  en: enUS,
};

interface ThemeProviderProps {
  children: React.ReactNode;
  locale?: LocaleKey;
}

export function ThemeProvider({ children, locale = 'vi' }: ThemeProviderProps) {
  const [mode, setMode] = useState<ThemeMode>('light');

  const toggleTheme = useCallback(() => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const setThemeMode = useCallback((newMode: ThemeMode) => {
    setMode(newMode);
  }, []);

  const themeConfig = useMemo(() => {
    const baseTheme = mode === 'light' ? lightTheme : darkTheme;
    return {
      ...baseTheme,
      algorithm: mode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    };
  }, [mode]);

  const contextValue = useMemo(
    () => ({ mode, toggleTheme, setThemeMode }),
    [mode, toggleTheme, setThemeMode],
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      <ConfigProvider theme={themeConfig} locale={localeMap[locale]}>
        {children}
      </ConfigProvider>
    </ThemeContext.Provider>
  );
}
