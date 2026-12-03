import { Router } from 'express';
import {
  adminOverview,
  login,
  logout,
  me,
  refresh,
  register,
} from '../controllers/authController.ts';
import { createRateLimiter, requireSafeApiRequest } from '../lib/security.ts';
import { authenticate, requireRole } from '../middleware/authMiddleware.ts';

export const authRouter = Router();

const authLimiter = createRateLimiter(30, 10 * 60 * 1000);

authRouter.post('/auth/register', requireSafeApiRequest, authLimiter, register);
authRouter.post('/auth/login', requireSafeApiRequest, authLimiter, login);
authRouter.post('/auth/refresh', requireSafeApiRequest, authLimiter, refresh);
authRouter.post('/auth/logout', requireSafeApiRequest, logout);
authRouter.get('/auth/me', authenticate, me);
authRouter.get(
  '/auth/admin/stats',
  authenticate,
  requireRole('admin'),
  adminOverview
);
