import { fetchWeather, fetchForecast } from './weatherApi.service';
import { saveWeather, getHistory } from './database.service';
import { config } from '../config/env';

const TEMP_THRESHOLD = config.temperatureThreshold;

export const analyzeCities = async (cities: string[]) => {
  const results = await Promise.all(
    cities.map(async (city) => {
      const weather = await fetchWeather(city);
      await saveWeather(weather);
      return weather;
    })
  );

  const temps = results.map(r => r.temperature);
  const avg = temps.reduce((sum, t) => sum + t, 0) / temps.length;
  
  const maxTemp = Math.max(...temps);
  const minTemp = Math.min(...temps);
  
  const hottest = results.find(r => r.temperature === maxTemp)!;
  const coldest = results.find(r => r.temperature === minTemp)!;
  const hot = results.filter(r => r.temperature > TEMP_THRESHOLD).map(r => r.city);

  return {
    averageTemperature: parseFloat(avg.toFixed(2)),
    highestTemperature: { city: hottest.city, temp: maxTemp },
    lowestTemperature: { city: coldest.city, temp: minTemp },
    hotCities: hot,
  };
};

export const getCityData = async (city: string) => {
  const [current, forecast] = await Promise.all([
    fetchWeather(city),
    fetchForecast(city),
  ]);

  await saveWeather(current);

  const history = await getHistory(city, 10);
  const avgTemp = history.length 
    ? history.reduce((sum, h) => sum + h.temperature, 0) / history.length 
    : current.temperature;

  const warning = current.temperature > TEMP_THRESHOLD 
    ? `Temperature exceeds ${TEMP_THRESHOLD}°C` 
    : undefined;

  return {
    city: current.city,
    currentTemperature: current.temperature,
    minTemp: current.temp_min,
    maxTemp: current.temp_max,
    avgTemp: parseFloat(avgTemp.toFixed(2)),
    humidity: current.humidity,
    description: current.description,
    warning,
    forecast,
  };
};
