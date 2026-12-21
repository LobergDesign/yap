<script lang="ts" setup>
defineProps<{
  title?: string;
}>();

const emit = defineEmits<{
  close: [];
}>();
</script>

<template>
  <div class="widget place-c-c">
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
  position: absolute;
  top: 0;
  right: 0;
  overflow: hidden;
  border-radius: 6px;
  box-shadow: 0 0 20px rgba(255, 255, 255, 0.1);
  padding: 0 10px;
  height: 31px;
  display: flex;
  button {
    margin-left: 1rem;
    padding: 0.6rem;
    ::v-deep(.nuxt-icon svg) {
      width: $svg-size;
      height: $svg-size;
    }
  }
  &::before {
    position: absolute;
    top: 0;
    left: 0;
    content: '';
    opacity: 0.6;
    width: 100%;
    height: 100%;
    background-color: theme-color('primary');
    z-index: -1;
    border-radius: 6px;
  }
}
</style>
