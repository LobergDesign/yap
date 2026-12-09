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
    light: { primary: '#eaeaea', secondary: '#121212', accent: '#5b724f' },
    dark: { primary: '#121212', secondary: '#eaeaea', accent: '#5b724f' },
  },
  'theme-1': {
    label: 'Theme 1',
    light: { primary: '#e4f1de', secondary: '#141412', accent: '#5b724f' },
    dark: { primary: '#141412', secondary: '#e4f1de', accent: '#5b724f' },
  },
  'theme-2': {
    label: 'Theme 2',
    light: { primary: '#c9d6e2', secondary: '#064e3b', accent: '#064e3b' },
    dark: { primary: '#064e3b', secondary: '#c9d6e2', accent: '#c9d6e2' },
  },
  'theme-3': {
    label: 'Theme 3',
    light: { primary: '#fff7ed', secondary: '#7c2d12', accent: '#f97316' },
    dark: { primary: '#7c2d12', secondary: '#fff7ed', accent: '#fb923c' },
  },
  'theme-4': {
    label: 'Theme 4',
    light: { primary: '#f5f5f5', secondary: '#0a0a0a', accent: '#737373' },
    dark: { primary: '#0a0a0a', secondary: '#f5f5f5', accent: '#a3a3a3' },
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
