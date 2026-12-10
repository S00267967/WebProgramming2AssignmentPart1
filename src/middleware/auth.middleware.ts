import { Request, Response, NextFunction } from 'express';
import { env } from '../config/env';
import { AuthService, TokenPayload } from '../services/auth';
import { UnauthorizedError } from '../utils/apperrors';


declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
    }
  }
}

const authService = new AuthService();

// API key check (Part 1)
export const authenticateKey = (req: Request, res: Response, next: NextFunction): void => {
  const apiKey = req.headers['x-api-key'];

  if (!apiKey) {
    res.status(401).json({
      status: 'fail',
      message: 'Unauthorized: Missing x-api-key header',
    });
    return;
  }

  if (apiKey !== env.apiKey) {
    res.status(401).json({
      status: 'fail',
      message: 'Unauthorized: Invalid x-api-key',
    });
    return;
  }
  next();
};

// JWT check. Expects the header:  Authorization: Bearer <token>
export const authenticateJWT = (req: Request, _res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    next(new UnauthorizedError('Missing or invalid Authorization header'));
    return;
  }
  const token = authHeader.split(' ')[1];
  try {
    // throws if the signature is wrong or the token has expired
    req.user = authService.verifyToken(token);
    next();
  } catch {
    next(new UnauthorizedError('Invalid or expired token'));
  }
};
