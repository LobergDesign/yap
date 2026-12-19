<script lang="ts" setup>
defineProps<{
  title?: string;
}>();

const emit = defineEmits<{
  close: [];
}>();
</script>

<template>
  <div class="widget">
    <div class="widget__body">
      <slot />
    </div>
    <button type="button" @click="emit('close')">
      <nuxt-icon name="close" />
    </button>
  </div>
</template>

<style lang="scss" scoped>
$svg-size: 10px;
.widget {
  position: fixed;
  top: 1rem;
  right: 1rem;
  overflow: hidden;
  padding: 6px 5rem 6px 12px;
  box-shadow: 0px 0px 10px 8px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(5px);
  border-radius: 6px;
  display: flex;
  button {
    position: absolute;
    top: 2px;
    right: 2px;
    padding: 0.5rem;
    ::v-deep(.nuxt-icon svg) {
      width: $svg-size;
      height: $svg-size;
    }
  }
  &__body {
    p {
      font-size: 10px;
      opacity: 0.5;
      margin-bottom: 5px;
    }
  }
}
[data-mode='dark'] .widget {
  box-shadow: 0 8px 32px rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.1);
}
</style>
