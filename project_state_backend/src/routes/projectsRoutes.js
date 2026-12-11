import { Router } from 'express';
import { createProjectsController } from '../controllers/projectsController.js';

export function createProjectsRouter(projectModel) {
  const router = Router();
  router.get('/', createProjectsController(projectModel));
  return router;
}
