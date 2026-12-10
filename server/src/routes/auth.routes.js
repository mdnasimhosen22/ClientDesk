// Auth routes: login (public), me/logout (protected)।
import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { validateLogin } from '../validators/auth.validator.js';

const router = Router();
router.post('/login', validate(validateLogin), authController.login);
router.get('/me', requireAuth, authController.me);
router.post('/logout', requireAuth, authController.logout);
export default router;
