<script setup lang="ts">
import { useWindowScroll } from '@vueuse/core';
const { isActive } = useMenuLayout();
const { font, mode } = useSettings();
const colors = useThemeColors();
const { y } = useWindowScroll();
let openedAt = 0;

watch(y, (scrollY) => {
  if (isActive.value && Math.abs(scrollY - openedAt) > 80) {
    isActive.value = false;
  }
});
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
