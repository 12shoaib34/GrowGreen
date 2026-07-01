import { createTheme } from '../createTheme';
import { ThemeDefinition } from '../types';

export const summerTheme: ThemeDefinition = {
  id: 'summer',
  name: 'Summer',
  light: createTheme('summer', 'Summer', 'light', {
    background: '#FCFAF3',
    surface: '#FFFFFF',
    surfaceMuted: '#F4F0E3',
    text: '#233128',
    textMuted: '#6B756C',
    primary: '#4F8A3D',
    primarySoft: '#DDEED5',
    accent: '#D9903D',
    border: '#E3DEC9',
    success: '#4F8A3D',
    warning: '#C98228',
    danger: '#C95A4A',
  }),
  dark: createTheme('summer', 'Summer', 'dark', {
    background: '#181B14',
    surface: '#22271C',
    surfaceMuted: '#2C3324',
    text: '#F6F3E8',
    textMuted: '#B8B49F',
    primary: '#A5D86F',
    primarySoft: '#344A29',
    accent: '#F0B35B',
    border: '#39402E',
    success: '#A5D86F',
    warning: '#F0B35B',
    danger: '#E88978',
  }),
};
