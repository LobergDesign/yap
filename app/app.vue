<script setup lang="ts">
const { font, mode } = useSettings();
const colors = useThemeColors();

// Rendered server-side so the first paint already has the right colors and attributes
useHead(() => ({
  htmlAttrs: {
    'data-font': font.value,
    'data-mode': mode.value,
  },
  style: [{ key: 'theme-colors', textContent: themeColorsToCss(colors.value) }],
}));
</script>

<template>
  <div>
    <NuxtLayout>
      <LayoutAppHeader />
      <LayoutAppBackdrop />
      <NuxtPage />
      <SettingsWidget />
      <LayoutAppFooter />
    </NuxtLayout>
  </div>
</template>
