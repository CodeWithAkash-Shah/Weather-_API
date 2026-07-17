import { Request, Response, NextFunction } from 'express';
import { analyzeCities, getCityData } from '../services/analytics.service';

export const handleCitiesAnalytics = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { cities } = req.body;
    const data = await analyzeCities(cities);
    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const handleCityAnalytics = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name } = req.params;
    if (!name?.trim()) {
      return res.status(400).json({ error: 'City name required' });
    }
    const data = await getCityData(name);
    res.json(data);
  } catch (error) {
    next(error);
  }
};
