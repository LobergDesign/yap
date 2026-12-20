import { defineHandler } from 'nuxt/server';
import { $fetch } from 'ofetch';

interface OpenMeteoCurrent {
  current: {
    temperature_2m: number;
    weather_code: number;
    is_day: number;
  };
}

const COPENHAGEN = { latitude: 55.676098, longitude: 12.568337 };

export default defineHandler(async () => {
  const { current } = await $fetch<OpenMeteoCurrent>(
    'https://api.open-meteo.com/v1/forecast',
    {
      query: { ...COPENHAGEN, current: 'temperature_2m,weather_code,is_day' },
      timeout: 5000,
    },
  );

  return {
    temperature: current.temperature_2m,
    icon: weatherIcon(current.weather_code, current.is_day === 1),
  };
});
