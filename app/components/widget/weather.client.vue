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
        <div v-if="data" class="flex flex-vertical-center">
          <nuxt-icon
            class="city-info__weather"
            :name="`weather/${data.icon}`"
          />
          <div>
            {{ Math.round(data?.temperature) }}
          </div>
        </div>
        <p v-else-if="status === 'pending'">Getting weather report...</p>
      </div>
    </div>
  </Widget>
</template>

<style lang="scss" scoped>
$size: clamp(4rem, 4vw, 5rem);
.city-info {
  display: flex;
  &__time {
    margin-left: 2rem;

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
