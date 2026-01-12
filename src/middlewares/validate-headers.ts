import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';

const defaultHeadersSchema = z.object({
  authorization: z.string().min(1, 'Authorization header is required'),
});

export async function validateHeaders(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    await defaultHeadersSchema.parseAsync(req.headers);
    next();
  } catch (error) {
    next(error);
  }
}
