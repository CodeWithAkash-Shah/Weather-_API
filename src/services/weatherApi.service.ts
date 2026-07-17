import axios from 'axios';
import { config } from '../config/env';

const API_KEY = config.weather.apiKey;
const BASE_URL = config.weather.baseUrl;

export const fetchWeather = async (city: string) => {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: { q: city, appid: API_KEY, units: 'metric' },
    });

    const { main, weather, name } = response.data;
    return {
      city: name,
      temperature: main.temp,
      feels_like: main.feels_like,
      temp_min: main.temp_min,
      temp_max: main.temp_max,
      humidity: main.humidity,
      description: weather[0].description,
    };
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Error(`City '${city}' not found`);
    }
    throw new Error(`Weather API error: ${error.message}`);
  }
};

export const fetchForecast = async (city: string) => {
  const response = await axios.get(`${BASE_URL}/forecast`, {
    params: { q: city, appid: API_KEY, units: 'metric' },
  });

  const grouped: any = {};
  
  response.data.list.forEach((item: any) => {
    const date = item.dt_txt.split(' ')[0];
    if (!grouped[date]) {
      grouped[date] = { temps: [], desc: item.weather[0].description };
    }
    grouped[date].temps.push(item.main.temp);
  });

  return Object.entries(grouped)
    .slice(0, 5)
    .map(([date, data]: any) => ({
      date,
      minTemp: Math.min(...data.temps),
      maxTemp: Math.max(...data.temps),
      description: data.desc,
    }));
};
