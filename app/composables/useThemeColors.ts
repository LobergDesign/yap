import { useMutationObserver } from '@vueuse/core';

type ThemeColors = { primary: string; secondary: string; accent: string };

// WebGL can't read var(), so resolve the theme vars and follow the settings widget's attribute changes
export const useThemeColors = () => {
  const colors = ref<ThemeColors>();

  const read = () => {
    const css = getComputedStyle(document.documentElement);
    const v = (name: string) => css.getPropertyValue(name).trim();
    colors.value = {
      primary: v('--primary'),
      secondary: v('--secondary'),
      accent: v('--accent'),
    };
  };

  onMounted(read);
  useMutationObserver(
    () => (import.meta.client ? document.documentElement : undefined),
    read,
    { attributes: true, attributeFilter: ['data-theme', 'data-mode'] },
  );

  return colors;
};
