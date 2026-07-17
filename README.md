# Weather Analytics API

A REST API that fetches weather data from OpenWeatherMap and provides analytics for cities.

## Setup

1. Install dependencies
```bash
npm install
```

2. Configure environment variables in `.env`
```
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=weather_analytics
WEATHER_API_KEY=your_api_key_here
```

3. Make sure PostgreSQL is running

4. Start the server
```bash
npm run dev
```

The database will be created automatically on first run.

## API Endpoints

### 1. Analyze Multiple Cities
**POST** `/api/analytics/cities`

**Request:**
```json
{
  "cities": ["London", "New York", "Tokyo"]
}
```

**Response:**
```json
{
  "averageTemperature": 24.5,
  "highestTemperature": { "city": "Tokyo", "temp": 30 },
  "lowestTemperature": { "city": "London", "temp": 18 },
  "hotCities": ["Tokyo"]
}
```

### 2. Get Single City Analytics
**GET** `/api/analytics/city/:name`

Example: `/api/analytics/city/London`

**Response:**
```json
{
  "city": "London",
  "currentTemperature": 18.5,
  "minTemp": 17.2,
  "maxTemp": 20.1,
  "avgTemp": 18.8,
  "humidity": 75,
  "description": "light rain",
  "warning": "Temperature exceeds 35°C",
  "forecast": [
    {
      "date": "2026-07-18",
      "minTemp": 16.5,
      "maxTemp": 21.3,
      "description": "partly cloudy"
    }
  ]
}
```

## Testing

Use any HTTP client (Postman, Thunder Client, curl):

```bash
# Test multiple cities
curl -X POST http://localhost:3000/api/analytics/cities \
  -H "Content-Type: application/json" \
  -d '{"cities": ["London", "Paris", "Tokyo"]}'

# Test single city
curl http://localhost:3000/api/analytics/city/Dubai
```
