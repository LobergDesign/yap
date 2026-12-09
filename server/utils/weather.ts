type WeatherIcon =
  | 'clear-day'
  | 'clear-night'
  | 'partly-cloudy-day'
  | 'partly-cloudy-night'
  | 'overcast-day'
  | 'overcast-night'
  | 'fog-day'
  | 'fog-night'
  | 'overcast-day-drizzle'
  | 'overcast-night-drizzle'
  | 'extreme-day-sleet'
  | 'extreme-night-sleet'
  | 'overcast-day-rain'
  | 'overcast-night-rain'
  | 'overcast-day-sleet'
  | 'overcast-night-sleet'
  | 'overcast-day-snow'
  | 'overcast-night-snow'
  | 'partly-cloudy-day-rain'
  | 'partly-cloudy-night-rain'
  | 'partly-cloudy-day-snow'
  | 'partly-cloudy-night-snow'
  | 'thunderstorms-day-overcast'
  | 'thunderstorms-night-overcast'
  | 'overcast-day-hail'
  | 'overcast-night-hail';

interface CurrentWeatherDetail {
  day: WeatherIcon;
  night: WeatherIcon;
}

const CLEAR_DAY: CurrentWeatherDetail = {
  day: 'clear-day',
  night: 'clear-night',
};

const PARTLY_CLOUDY: CurrentWeatherDetail = {
  day: 'partly-cloudy-day',
  night: 'partly-cloudy-night',
};

const OVERCAST: CurrentWeatherDetail = {
  day: 'overcast-day',
  night: 'overcast-night',
};

const FOG: CurrentWeatherDetail = {
  day: 'fog-day',
  night: 'fog-night',
};

const DRIZZLE: CurrentWeatherDetail = {
  day: 'overcast-day-drizzle',
  night: 'overcast-night-drizzle',
};

const FREEZING_DRIZZLE: CurrentWeatherDetail = {
  day: 'extreme-day-sleet',
  night: 'extreme-night-sleet',
};

const RAIN: CurrentWeatherDetail = {
  day: 'overcast-day-rain',
  night: 'overcast-night-rain',
};

const FREEZING_RAIN: CurrentWeatherDetail = {
  day: 'overcast-day-sleet',
  night: 'overcast-night-sleet',
};

const SNOW: CurrentWeatherDetail = {
  day: 'overcast-day-snow',
  night: 'overcast-night-snow',
};

const RAIN_SHOWERS: CurrentWeatherDetail = {
  day: 'partly-cloudy-day-rain',
  night: 'partly-cloudy-night-rain',
};

const SNOW_SHOWERS: CurrentWeatherDetail = {
  day: 'partly-cloudy-day-snow',
  night: 'partly-cloudy-night-snow',
};

const THUNDERSTORMS: CurrentWeatherDetail = {
  day: 'thunderstorms-day-overcast',
  night: 'thunderstorms-night-overcast',
};

const THUNDERSTORMS_HAIL: CurrentWeatherDetail = {
  day: 'overcast-day-hail',
  night: 'overcast-night-hail',
};

// WMO weather codes, as Open-Meteo returns them in `weather_code`
const WEATHER_CODE_MAP: Record<number, CurrentWeatherDetail> = {
  0: CLEAR_DAY,
  1: PARTLY_CLOUDY,
  2: PARTLY_CLOUDY,
  3: OVERCAST,
  45: FOG,
  48: FOG,
  51: DRIZZLE,
  53: DRIZZLE,
  55: DRIZZLE,
  56: FREEZING_DRIZZLE,
  57: FREEZING_DRIZZLE,
  61: RAIN,
  63: RAIN,
  65: RAIN,
  66: FREEZING_RAIN,
  67: FREEZING_RAIN,
  71: SNOW,
  73: SNOW,
  75: SNOW,
  77: SNOW,
  80: RAIN_SHOWERS,
  81: RAIN_SHOWERS,
  82: RAIN_SHOWERS,
  85: SNOW_SHOWERS,
  86: SNOW_SHOWERS,
  95: THUNDERSTORMS,
  96: THUNDERSTORMS_HAIL,
  99: THUNDERSTORMS_HAIL,
};

export const weatherIcon = (code: number, isDay: boolean): WeatherIcon => {
  const icons = WEATHER_CODE_MAP[code] ?? PARTLY_CLOUDY;
  return isDay ? icons.day : icons.night;
};
