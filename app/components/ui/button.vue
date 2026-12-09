<script lang="ts" setup>
defineProps<{
  text: string;
}>();
</script>
<template>
  <button type="button" class="button">
    {{ text }}

    <nuxt-icon name="arrow" />
  </button>
</template>

<style lang="scss" scoped>
$svg-size: 1.4rem;
.button {
  margin-bottom: 1rem;
  display: inline-flex;
  align-items: center;
  font-size: 1.4rem;
  padding: 0.8rem 3rem;
  position: relative;
  vertical-align: middle;
  color: theme-color('primary');
  font-variation-settings: 'wght' 500;
  transition:
    color $transition,
    padding $transition;
  &:after,
  &:before {
    content: '';
    background-color: theme-color('secondary');
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    opacity: 0.8;
    border-radius: 10px;
    z-index: -1;
    transition:
      transform $transition,
      opacity $transition;
  }

  &:before {
    background-color: theme-color('accent');
  }

  ::v-deep(.nuxt-icon svg) {
    position: absolute;
    right: 10px;
    top: 10px;
    width: $svg-size;
    height: $svg-size;
    color: theme-color('secondary');
    transform: rotate(200deg) scale(0);
    transition: transform $transition;
  }
  &:hover {
    padding-right: 3.8rem;
    color: theme-color('secondary');
    ::v-deep(.nuxt-icon svg) {
      transition-delay: 0.15s;
      transform: rotate(-90deg) scale(1.2);
    }

    &:after {
      opacity: 0;
      transform: scale(0.8);
    }
    &:before {
      transition-delay: 0.15s;
      opacity: 1;
      transform: scale(1.1);
    }
  }
}
</style>
