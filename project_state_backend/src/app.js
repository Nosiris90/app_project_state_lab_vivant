import express from 'express';
import { createProjectsRouter } from './routes/projectsRoutes.js';

export function createApp(projectModel) {
  const app = express();
  app.disable('x-powered-by');
  app.disable('etag');
  app.set('query parser', 'simple');
  app.use('/api/projects', (_req, res, next) => { res.set('Cache-Control', 'no-store'); next(); }, createProjectsRouter(projectModel));
  app.use((_req, res) => res.status(404).json({ error: { message: 'Ressource introuvable.' } }));
  return app;
}
