import app from './app';
import { config } from './config/env';
import { setupDB } from './config/database';

const start = async () => {
  try {
    await setupDB();
    console.log('Database ready');
    
    app.listen(config.port, () => {
      console.log(`Server running on http://localhost:${config.port}`);
    });
  } catch (err: any) {
    console.error('Failed to start:', err.message);
    process.exit(1);
  }
};

start();
