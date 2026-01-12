import type { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';
import jwt, { type JwtPayload, type Secret } from 'jsonwebtoken';
import { AppError } from '../errors/app-error';

const SECRET = '1234567890' as Secret;
const EXPIRE_TIME = '7d';

const generateToken = async (
  payload: Record<string, unknown>,
  secret: Secret,
  expireTime?: string,
): Promise<string> => {
  // @ts-ignore
  return jwt.sign(payload, secret, { expiresIn: expireTime || EXPIRE_TIME });
};

const verifyToken = (token: string, secret: Secret): JwtPayload => {
  return jwt.verify(token, secret) as JwtPayload;
};

export const tokenManager = { generateToken, verifyToken };

export const auth =
  (...requiredRoles: string[]) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) {
        throw new AppError(
          httpStatus.UNAUTHORIZED,
          'Hey, you are not authorized to access this resource. Please contact the admin',
        );
      }
      let verifiedUser: JwtPayload | null = null;
      verifiedUser = verifyToken(token, SECRET as Secret);
      // @ts-ignore
      req.user = verifiedUser;
      if (requiredRoles.length && !requiredRoles.includes(verifiedUser.role)) {
        throw new AppError(
          httpStatus.FORBIDDEN,
          'Hey, you are not authorized to access this resource. Please contact the admin',
        );
      }
      next();
    } catch (error) {
      next(error);
    }
  };
