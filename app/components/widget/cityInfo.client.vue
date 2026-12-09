<script lang="ts" setup>
const { data, status } = useWeather();
const setNowTime = ref(Date.now());
let timeInterval: NodeJS.Timeout | null = null;

onMounted(() => {
  timeInterval = setInterval(() => {
    setNowTime.value = Date.now();
  }, 30 * 1000);
});
onUnmounted(() => {
  if (timeInterval) clearInterval(timeInterval);
});
</script>

<template>
  <Widget title="Copenhagen">
    <div class="city-info">
      <NuxtTime
        :datetime="setNowTime"
        locale="da-DK"
        time-zone="Europe/Copenhagen"
        hour="2-digit"
        minute="2-digit"
      />
      <div class="justify-center">
        <nuxt-icon
          v-if="data"
          class="city-info__weather"
          :name="`weather/${data.icon}`"
        />
        <p v-else-if="status === 'pending'">Getting weather report...</p>
      </div>
    </div>
  </Widget>
</template>

<style lang="scss" scoped>
.city-info {
  time {
    font-size: 10px;
    opacity: 0.5;
    margin-bottom: 5px;
  }
  ::v-deep(.city-info__weather) svg {
    height: clamp(8rem, 8vw, 10rem);
    width: clamp(8rem, 8vw, 10rem);
  }
}
</style>
