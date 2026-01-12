import { Router } from 'express';
import { devRoutes } from '../modules/dev/dev.route';
import { testRoutes } from '../modules/test/test.route';

const router = Router();

const moduleRoutes = [
  {
    path: '/test',
    route: testRoutes,
  },
  {
    path: '/dev',
    route: devRoutes,
  },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
