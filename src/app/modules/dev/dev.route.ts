import { Router } from 'express';
import { auth } from '../../../middlewares/auth';
import { validateHeaders } from '../../../middlewares/validate-headers';
import { validateRequest } from '../../../middlewares/validate-request';
import { UserRoles } from '../../../utils/roles';
import { devControllers } from './dev.controller';
import { devValidation } from './dev.validation';

const router = Router();

router.get('/', devControllers.getAllDevs);

router.post(
  '/',
  validateHeaders,
  validateRequest(devValidation.createDevValidation),
  auth(UserRoles.ADMIN, UserRoles.DEV),
  devControllers.createDev,
);

export const devRoutes = router;
