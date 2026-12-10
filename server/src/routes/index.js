// সব route এক জায়গায় mount করা।
import { Router } from 'express';
import authRoutes from './auth.routes.js';
import userRoutes from './user.routes.js';
import organizationRoutes from './organization.routes.js';
import clientRoutes from './client.routes.js';
import taskRoutes from './task.routes.js';
import interactionRoutes from './interaction.routes.js';
import documentRoutes from './document.routes.js';
import dashboardRoutes from './dashboard.routes.js';

const router = Router();
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/organizations', organizationRoutes);
router.use('/clients', clientRoutes);
router.use('/tasks', taskRoutes);
router.use('/interactions', interactionRoutes);
router.use('/documents', documentRoutes);
router.use('/dashboard', dashboardRoutes);
export default router;
