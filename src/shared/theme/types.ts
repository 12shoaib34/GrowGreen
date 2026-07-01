export type ThemeMode = 'light' | 'dark';

export type ThemeColors = {
  background: string;
  surface: string;
  surfaceMuted: string;
  text: string;
  textMuted: string;
  primary: string;
  primarySoft: string;
  accent: string;
  border: string;
  success: string;
  warning: string;
  danger: string;
};

export type AppTheme = {
  id: string;
  name: string;
  mode: ThemeMode;
  colors: ThemeColors;
  radius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    pill: number;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  typography: {
    fontFamily: string;
  };
};

export type ThemeDefinition = {
  id: string;
  name: string;
  light: AppTheme;
  dark: AppTheme;
};
