import { Router } from 'express';

import { identifyTenant } from '@middlewares/identify-tenant.middleware';
import { checkAuth } from '@middlewares/check-auth.middleware';

import { recordsController } from './records.controller';

const router = Router();

router.use(identifyTenant);
router.use(checkAuth());

router.get('/', recordsController.getRecords);
router.post('/', recordsController.createRecord);

export { router as recordsRouter };
