import { Router } from 'express';

import { identifyTenant } from '@middlewares/identify-tenant.middleware';

import { authController } from './auth.controller';

const router = Router();

router.get('/tenant/:slug', authController.getTenantBySlug);
router.post('/login', identifyTenant, authController.login);

export { router as authRouter };
