<script lang="ts" setup>
const { data, status } = useWeather();
const setNowTime = ref(Date.now());
let timeInterval: NodeJS.Timeout | null = null;

onMounted(() => {
  timeInterval = setInterval(() => {
    setNowTime.value = Date.now();
  }, 1000);
});
onUnmounted(() => {
  if (timeInterval) clearInterval(timeInterval);
});
</script>

<template>
  <Widget title="Copenhagen">
    <div class="city-info flex-vertical-center">
      <div>
        <nuxt-icon
          v-if="data"
          class="city-info__weather"
          :name="`weather/${data.icon}`"
        />
        <p v-else-if="status === 'pending'">Getting weather report...</p>
      </div>

      <h4>Copenhagen</h4>
    </div>
  </Widget>
</template>

<style lang="scss" scoped>
$size: 2.5rem;
.city-info {
  display: flex;
  gap: 1rem;

  h4 {
    font-size: 9px;
    opacity: 0.6;
  }

  ::v-deep(.city-info__weather) svg {
    height: $size;
    width: $size;
  }
}
</style>
