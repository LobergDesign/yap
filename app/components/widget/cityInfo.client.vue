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
      <div class="city-info__time">
        <h4>Copenhagen</h4>
        <NuxtTime
          :datetime="setNowTime"
          locale="da-DK"
          time-zone="Europe/Copenhagen"
          time-zone-name="short"
          hour="2-digit"
          minute="2-digit"
          second="2-digit"
        />
      </div>
    </div>
  </Widget>
</template>

<style lang="scss" scoped>
$size: clamp(3.2rem, 3vw, 3.8rem);
.city-info {
  display: flex;
  gap: 1rem;
  &__time {
    h4 {
      font-size: 10px;
    }

    time {
      font-size: 10px;
      opacity: 0.6;
      margin-bottom: 5px;
    }
  }

  ::v-deep(.city-info__weather) svg {
    height: $size;
    width: $size;
  }
}
</style>
