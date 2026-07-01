import { AppTheme, ThemeColors, ThemeMode } from './types';

const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
};

const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export function createTheme(id: string, name: string, mode: ThemeMode, colors: ThemeColors): AppTheme {
  return {
    id,
    name,
    mode,
    colors,
    radius,
    spacing,
    typography: {
      fontFamily: 'System',
    },
  };
}
