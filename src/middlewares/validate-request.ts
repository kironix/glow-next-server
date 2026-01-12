import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { z } from 'zod';

export function validateRequest<T extends z.ZodType>(
  schema: T,
): RequestHandler {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync(req.body);
      next();
    } catch (err) {
      next(err);
    }
  };
}
