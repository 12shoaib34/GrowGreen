import { createTheme } from '../createTheme';
import { ThemeColors, ThemeDefinition } from '../types';

type ThemePair = {
  id: string;
  name: string;
  light: ThemeColors;
  dark: ThemeColors;
};

export function createThemeDefinition({ id, name, light, dark }: ThemePair): ThemeDefinition {
  return {
    id,
    name,
    light: createTheme(id, name, 'light', light),
    dark: createTheme(id, name, 'dark', dark),
  };
}
