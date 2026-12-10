// Organization routes।
import { Router } from 'express';
import * as organizationController from '../controllers/organization.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { requirePermission } from '../middleware/role.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { validateOrganization } from '../validators/organization.validator.js';

const router = Router();
router.use(requireAuth);
router.get('/', organizationController.list);
router.get('/:id', organizationController.get);
router.post('/', requirePermission('org:create'), validate(validateOrganization), organizationController.create);
router.put('/:id', requirePermission('org:edit'), validate(validateOrganization), organizationController.update);
router.delete('/:id', requirePermission('org:delete'), organizationController.remove);
export default router;
