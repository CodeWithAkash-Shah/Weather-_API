import { Pool } from 'pg';
import { config } from './env';

let db: Pool;

export const setupDB = async () => {
  const adminPool = new Pool({
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    database: 'postgres',
  });

  try {
    const res = await adminPool.query(
      `SELECT 1 FROM pg_database WHERE datname = $1`,
      [config.db.name]
    );

    if (res.rowCount === 0) {
      await adminPool.query(`CREATE DATABASE ${config.db.name}`);
      console.log(`Database ${config.db.name} created`);
    }
  } catch (err: any) {
    console.error('Database setup error:', err.message);
  } finally {
    await adminPool.end();
  }

  db = new Pool({
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    database: config.db.name,
  });

  await db.query(`
    CREATE TABLE IF NOT EXISTS weather_records (
      id SERIAL PRIMARY KEY,
      city VARCHAR(255) NOT NULL,
      temperature DECIMAL(5,2) NOT NULL,
      feels_like DECIMAL(5,2),
      temp_min DECIMAL(5,2),
      temp_max DECIMAL(5,2),
      humidity INTEGER,
      description VARCHAR(255),
      fetched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
    CREATE INDEX IF NOT EXISTS idx_city 
    ON weather_records(city, fetched_at DESC)
  `);
};

export const getDB = () => {
  if (!db) {
    throw new Error('Database not initialized');
  }
  return db;
};

export default getDB;
