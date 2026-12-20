export type ThemeMode = 'light' | 'dark';
export type ThemeColors = {
  primary: string;
  secondary: string;
  accent: string;
};

type ThemePalette = { label: string } & Record<ThemeMode, ThemeColors>;

// Single source for theme colors: CSS vars are rendered from here and WebGL/canvas read it directly, since they can't resolve var()
export const themePalettes = {
  default: {
    label: 'Default',
    light: { primary: '#e4f1de', secondary: '#141412', accent: '#5b724f' },
    dark: { primary: '#141412', secondary: '#e4f1de', accent: '#5b724f' },
  },
  'theme-1': {
    label: 'Theme 1',
    light: { primary: '#e4f1de', secondary: '#141412', accent: '#5b724f' },
    dark: { primary: '#141412', secondary: '#e4f1de', accent: '#5b724f' },
  },
  'theme-2': {
    label: 'Theme 2',
    light: { primary: '#bddcd3', secondary: '#064e3b', accent: '#b4d1c8' },
    dark: { primary: '#064e3b', secondary: '#bddcd3', accent: '#b4d1c8' },
  },
  'theme-3': {
    label: 'Theme 3',
    light: { primary: '#dae2c6', secondary: '#08080a', accent: '#e5f6ba' },
    dark: { primary: '#08080a', secondary: '#dae2c6', accent: '#e5f6ba' },
  },
  'theme-4': {
    label: 'Theme 4',
    light: { primary: '#C9D6E2', secondary: '#121212', accent: '#F0A486' },
    dark: { primary: '#121212', secondary: '#C9D6E2', accent: '#F0A486' },
  },
} satisfies Record<string, ThemePalette>;

export type ThemeName = keyof typeof themePalettes;

export const isThemeName = (value: string): value is ThemeName =>
  value in themePalettes;

export const isThemeMode = (value: string): value is ThemeMode =>
  value === 'light' || value === 'dark';

export const themeColorsToCss = (colors: ThemeColors) =>
  `:root{${Object.entries(colors)
    .map(([name, value]) => `--${name}:${value};`)
    .join('')}}`;
