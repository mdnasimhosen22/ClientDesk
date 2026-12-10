// Document routes — upload e multer middleware 'file' field parse করে।
import { Router } from 'express';
import * as documentController from '../controllers/document.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { requirePermission } from '../middleware/role.middleware.js';
import { upload } from '../middleware/upload.middleware.js';

const router = Router();
router.use(requireAuth);
router.post('/', requirePermission('document:upload'), upload.single('file'), documentController.upload);
router.delete('/:id', requirePermission('document:delete'), documentController.remove);
export default router;
