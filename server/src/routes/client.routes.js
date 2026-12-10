// Client routes।
import { Router } from 'express';
import * as clientController from '../controllers/client.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { requirePermission } from '../middleware/role.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { validateClient } from '../validators/client.validator.js';

const router = Router();
router.use(requireAuth);
router.get('/', clientController.list);
router.get('/:id', clientController.get);
router.post('/', requirePermission('client:create'), validate(validateClient), clientController.create);
router.put('/:id', requirePermission('client:edit'), validate(validateClient), clientController.update);
router.delete('/:id', requirePermission('client:delete'), clientController.remove);
export default router;
