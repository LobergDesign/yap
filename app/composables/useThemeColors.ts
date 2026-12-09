export const useThemeColors = () => {
  const { theme, mode } = useSettings();
  return computed(() => themePalettes[theme.value][mode.value]);
};
