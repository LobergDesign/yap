import { useDocumentVisibility, useIntervalFn } from '@vueuse/core';

// Same window as the /api/weather ISR cache: polling faster only gets the cached response back
const REFRESH_INTERVAL = 5 * 60 * 1000;

export const useWeather = () => {
  const weather = useLazyFetch('/api/weather', { server: false });
  const visibility = useDocumentVisibility();

  useIntervalFn(() => {
    if (visibility.value === 'visible') weather.refresh();
  }, REFRESH_INTERVAL);

  watch(visibility, (state) => {
    if (state === 'visible') weather.refresh();
  });

  return weather;
};
