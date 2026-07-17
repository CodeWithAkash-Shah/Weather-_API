import getDB from '../config/database';

export const saveWeather = async (data: any) => {
  const db = getDB();
  await db.query(
    `INSERT INTO weather_records 
     (city, temperature, feels_like, temp_min, temp_max, humidity, description)
     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    [data.city, data.temperature, data.feels_like, data.temp_min, data.temp_max, data.humidity, data.description]
  );
};

export const getHistory = async (city: string, limit = 10) => {
  const db = getDB();
  const result = await db.query(
    `SELECT temperature FROM weather_records 
     WHERE city = $1 ORDER BY fetched_at DESC LIMIT $2`,
    [city, limit]
  );
  return result.rows;
};
