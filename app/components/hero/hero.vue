<script lang="ts" setup>
import type { HeroFragmentFragment } from '#shared/types/generated/graphql';
const { hero } = defineProps<{
  hero: HeroFragmentFragment;
}>();

const themeColors = useThemeColors();

// Primary twice so the base color dominates and the text on top stays readable
const gradientColors = computed(() => {
  const c = themeColors.value;
  return [c.primary, c.accent, c.primary, c.accent];
});
</script>
<template>
  <div class="hero place-c-c">
    <LazyMeshGradient
      :colors="gradientColors"
      :speed="0.5"
      :grain-overlay="0.1"
    />
    <div class="grid-w grid-r">
      <h1 class="hero__title grid-r-subgrid">
        <span class="grid-c-8 grid-c-md-1">Yet</span>
        <span class="grid-c-8 grid-c-md-2">Another</span>
        <span class="grid-c-8 grid-c-md-2">Portfolio</span>
        <span class="hero__year grid-c-8 grid-c-md-2 grid-c-start-md-7"
          >(2027)</span
        >
      </h1>
      <p
        v-if="hero.text"
        class="hero__text grid-c-8 grid-c-md-2 grid-c-start-md-4"
      >
        {{ hero.text }}
      </p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.hero {
  height: 100vh;

  &__title {
    margin: 0;
    row-gap: 0;
    line-height: 1.1;
  }

  &__text {
    opacity: 0.7;
    max-width: 300px;
    margin: 0;
    font-size: 1rem;
  }

  &__title {
    grid-row: 1;
    align-self: baseline;
    font-size: 4cqi;
  }

  &__year {
    text-align: right;
  }
}
</style>
