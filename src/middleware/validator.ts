import { Request, Response, NextFunction } from 'express';

export const validateCities = (req: Request, res: Response, next: NextFunction) => {
  const { cities } = req.body;

  if (!cities || !Array.isArray(cities) || cities.length === 0) {
    return res.status(400).json({ error: 'Cities array required' });
  }

  if (cities.some(c => !c || typeof c !== 'string' || !c.trim())) {
    return res.status(400).json({ error: 'Invalid city names' });
  }

  next();
};
