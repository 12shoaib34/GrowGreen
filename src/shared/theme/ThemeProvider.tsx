import { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';

import { defaultThemeId, themes } from './themes';
import { AppTheme, ThemeMode } from './types';

type ThemeContextValue = {
  theme: AppTheme;
  themeId: string;
  mode: ThemeMode;
  setThemeId: (themeId: string) => void;
  setMode: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  const [themeId, setThemeId] = useState(defaultThemeId);
  const [mode, setMode] = useState<ThemeMode>('light');

  const value = useMemo<ThemeContextValue>(() => {
    const definition = themes.find((item) => item.id === themeId) ?? themes[0];

    return {
      theme: definition[mode],
      themeId: definition.id,
      mode,
      setThemeId,
      setMode,
    };
  }, [mode, themeId]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const value = useContext(ThemeContext);

  if (!value) {
    throw new Error('useAppTheme must be used inside ThemeProvider');
  }

  return value;
}
