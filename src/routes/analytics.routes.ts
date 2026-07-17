import { Router } from 'express';
import { handleCitiesAnalytics, handleCityAnalytics } from '../controllers/analytics.controller';
import { validateCities } from '../middleware/validator';

const router = Router();

router.post('/cities', validateCities, handleCitiesAnalytics);
router.get('/city/:name', handleCityAnalytics);

export default router;
