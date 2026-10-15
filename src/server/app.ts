import express from 'express';
import { aiRouter } from './aiRoutes';

export const expressApp = express();

// Middleware
expressApp.use(express.json({ limit: '1mb' }));

// Mount AI endpoints
expressApp.use('/api/ai', aiRouter);

// Global health check
expressApp.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'LuminaLearn Express AI API',
    timestamp: new Date().toISOString(),
  });
});

export default expressApp;
