// =================================================================
// USER ROUTES
// =================================================================
// ⚠️ EKHANE EKTA BUG CHILO (ar seta thik kora hoyeche):
//
// PROBLEM:
//   Age sob route e `requirePermission('users:manage')` chilo, mane shudhu
//   ADMIN e /users access korte parto.
//
//   Kintu frontend er TASK LIST page (TaskList.jsx) ar ADD CLIENT page
//   (ClientAddEdit.jsx) e "assignee dropdown" bhorar jonno `listUsers()`
//   call kore - jate manager/admin task ba client KAKe assign korbe seta
//   choose korte pare.
//
//   Manager er "task:assign" permission ache, tai frontend manager ke
//   listUsers() call korte bole. Kintu backend GET /users ADMIN-ONLY chilo,
//   tai manager 403 Forbidden pelo -> Promise.all fail -> puro TASK PAGE
//   error dekhalo -> manager task DEKHTEI parlo na.
//
// FIX:
//   - GET /users      -> admin + manager (task:assign permission duijoner-i ache)
//   - POST/PUT/DELETE -> shudhu admin (users:manage) - user create/edit/delete
//                        manager korte pare na, etai thik
// =================================================================
import { Router } from 'express';
import * as userController from '../controllers/user.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { requirePermission } from '../middleware/role.middleware.js';

const router = Router();
router.use(requireAuth);

// List: admin + manager (task:assign permission admin ar manager duijoner-i ache)
router.get('/', requirePermission('task:assign'), userController.list);

// Create/Update/Delete: shudhu admin
router.post('/', requirePermission('users:manage'), userController.create);
router.put('/:id', requirePermission('users:manage'), userController.update);
router.delete('/:id', requirePermission('users:manage'), userController.remove);

export default router;
