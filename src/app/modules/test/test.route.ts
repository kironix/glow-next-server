import { Router } from 'express';
import { auth } from '../../../middlewares/auth';
import { validateHeaders } from '../../../middlewares/validate-headers';
import { validateRequest } from '../../../middlewares/validate-request';
import { UserRoles } from '../../../utils/roles';
import { testControllers } from './test.controller';
import { testValidation } from './test.validation';

const router = Router();

router.get('/', testControllers.getAllTests);

router.post(
  '/',
  validateHeaders,
  validateRequest(testValidation.createTestValidation),
  auth(UserRoles.ADMIN, UserRoles.DEV),
  testControllers.createTest,
);

export const testRoutes = router;
