// Interaction routes।
import { Router } from 'express';
import * as interactionController from '../controllers/interaction.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { requirePermission } from '../middleware/role.middleware.js';

const router = Router();
router.use(requireAuth);
router.post('/', requirePermission('interaction:create'), interactionController.create);
router.delete('/:id', requirePermission('interaction:delete'), interactionController.remove);
router.patch('/:id/complete', interactionController.complete);
router.patch('/:id/reopen', interactionController.reopen);
export default router;
