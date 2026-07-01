import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from 'react';

import { getSetting, setSetting } from '../storage/settingsStore';
import { defaultThemeId, themes } from './themes';
import { AppTheme, ThemeMode } from './types';

const themeSettingKey = 'themeId';
const modeSettingKey = 'themeMode';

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
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function hydrateTheme() {
      try {
        const [savedThemeId, savedMode] = await Promise.all([
          getSetting(themeSettingKey),
          getSetting(modeSettingKey),
        ]);

        if (!isMounted) {
          return;
        }

        if (savedThemeId && themes.some((item) => item.id === savedThemeId)) {
          setThemeId(savedThemeId);
        }

        if (savedMode === 'light' || savedMode === 'dark') {
          setMode(savedMode);
        }
      } catch (error) {
        console.warn('GrowGreen theme settings warning:', error);
      } finally {
        if (isMounted) {
          setIsHydrated(true);
        }
      }
    }

    hydrateTheme();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    setSetting(themeSettingKey, themeId).catch((error) => {
      console.warn('GrowGreen theme save warning:', error);
    });
  }, [isHydrated, themeId]);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    setSetting(modeSettingKey, mode).catch((error) => {
      console.warn('GrowGreen mode save warning:', error);
    });
  }, [isHydrated, mode]);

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
