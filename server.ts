import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { expressApp } from './src/server/app';

dotenv.config();

const PORT = process.env.PORT || 3001;
const distPath = path.resolve(import.meta.dirname ?? '.', 'dist');

// Serve static assets in production if dist exists
expressApp.use(express.static(distPath));

// Fallback to index.html for SPA client-side routing
expressApp.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  res.sendFile(path.join(distPath, 'index.html'));
});

expressApp.listen(PORT, () => {
  console.log(`🚀 LuminaLearn Express Server with NVIDIA Nemotron running on http://localhost:${PORT}`);
});
