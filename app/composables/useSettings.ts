export const useSettings = () => {
  const font = useState('settings-font', () => 'zt-nature');
  const theme = useState<ThemeName>('settings-theme', () => 'default');
  const mode = useState<ThemeMode>('settings-mode', () => 'dark');

  const fonts = [
    { value: 'zt-nature', label: 'ZT Nature' },
    { value: 'nunito', label: 'Nunito Sans' },
  ];

  const themes = Object.entries(themePalettes).map(([value, { label }]) => ({
    value,
    label,
  }));

  const saveSettings = () => {
    if (import.meta.client) {
      localStorage.setItem('settings-font', font.value);
      localStorage.setItem('settings-theme', theme.value);
      localStorage.setItem('settings-mode', mode.value);
    }
  };

  const loadSettings = () => {
    if (import.meta.client) {
      const savedFont = localStorage.getItem('settings-font');
      const savedTheme = localStorage.getItem('settings-theme');
      const savedMode = localStorage.getItem('settings-mode');

      if (savedFont && fonts.some((f) => f.value === savedFont)) {
        font.value = savedFont;
      }
      if (savedTheme && isThemeName(savedTheme)) {
        theme.value = savedTheme;
      }
      if (savedMode && isThemeMode(savedMode)) {
        mode.value = savedMode;
      }
    }
  };

  return {
    font,
    theme,
    mode,
    fonts,
    themes,
    saveSettings,
    loadSettings,
  };
};
