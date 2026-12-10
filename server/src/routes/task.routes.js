// Task routes। Update/toggle এ route-level permission নাই — controller ভেতরে
// assignee-বা-manager check হয় (কারণ নিজের task assignee-ও বদলাতে পারে)।
import { Router } from 'express';
import * as taskController from '../controllers/task.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { requirePermission } from '../middleware/role.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { validateTask } from '../validators/task.validator.js';

const router = Router();
router.use(requireAuth);
router.get('/', taskController.list);
router.post('/', requirePermission('task:create'), validate(validateTask), taskController.create);
router.put('/:id', validate(validateTask), taskController.update);
router.patch('/:id/toggle', taskController.toggle);
router.delete('/:id', requirePermission('task:delete'), taskController.remove);
export default router;
