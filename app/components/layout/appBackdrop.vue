<script lang="ts" setup>
const { isActive, ease, duration } = useMenuLayout();

const backdrop = useTemplateRef('backdrop');

watch(isActive, (active) => {
  gsap.to(backdrop.value, {
    autoAlpha: active ? 1 : 0,
    duration,
    ease,
    overwrite: true,
  });
});
</script>
<template>
  <div ref="backdrop" class="backdrop" @click="isActive = false"></div>
</template>

<style lang="scss" scoped>
.backdrop {
  position: fixed;
  inset: 0;
  z-index: 19;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(15px);
  opacity: 0;
  visibility: hidden;
  will-change: opacity, visibility;
}
</style>
