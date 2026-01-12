import { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';

export function notFound(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  res.status(httpStatus.NOT_FOUND).json({
    success: false,
    message:
      'Hey, this route does not exist yet! Please check the URL and try again.',
  });
}
