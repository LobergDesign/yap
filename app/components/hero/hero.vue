<script lang="ts" setup>
import type { HeroFragmentFragment } from '#shared/types/generated/graphql';
const { hero } = defineProps<{
  hero: HeroFragmentFragment;
}>();

const themeColors = useThemeColors();

// Primary twice so the base color dominates and the text on top stays readable
const gradientColors = computed(() => {
  const c = themeColors.value;
  return c ? [c.primary, c.accent, c.primary, c.secondary] : undefined;
});
</script>
<template>
  <div class="hero place-c-c">
    <div>
      <LazyMeshGradient
        v-if="gradientColors"
        :colors="gradientColors"
        :speed="0.5"
        :grain-overlay="0.1"
      />
      <h1>
        <Logo size="large" />
      </h1>
      <p v-if="hero.text">
        {{ hero.text }}
      </p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.hero {
  height: 100vh;
  p {
    font-size: clamp(12px, 2vw, 13px);
    max-width: clamp(180px, 30vw, 400px);
  }
}
</style>
