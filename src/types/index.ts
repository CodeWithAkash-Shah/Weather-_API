export interface WeatherData {
  city: string;
  temperature: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  humidity: number;
  description: string;
}

export interface CityAnalytics {
  city: string;
  currentTemperature: number;
  minTemp: number;
  maxTemp: number;
  avgTemp: number;
  humidity: number;
  description: string;
  warning?: string;
  forecast: ForecastDay[];
}

export interface ForecastDay {
  date: string;
  minTemp: number;
  maxTemp: number;
  description: string;
}

export interface AggregatedAnalytics {
  averageTemperature: number;
  highestTemperature: {
    city: string;
    temp: number;
  };
  lowestTemperature: {
    city: string;
    temp: number;
  };
  hotCities: string[];
}

export interface CitiesRequest {
  cities: string[];
}
