import express, { Application, NextFunction, Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';
import albumRoutes from './routes/albums';
import artistRoutes from './routes/artist';
import authRoutes from './routes/auth';
import { env } from './config/env';
import { AppError } from './utils/apperrors';
import { authenticateKey } from './middleware/auth.middleware';
import { logRequest } from './middleware/log.middleware';
import { swaggerSpec } from './config/swagger';

export const app: Application = express();

// Cookies are credentials, so the origin must be named exactly (never '*') and credentials enabled
app.use(
  cors({
    origin: env.corsOrigin,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'x-api-key', 'Authorization'],
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use(logRequest);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// auth routes are public (register/login) or use their own token checks, so no API key here
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/albums', authenticateKey, albumRoutes);
app.use('/api/v1/artists', authenticateKey, artistRoutes);

// unknown route -> JSON 404 instead of Express's default HTML page
app.use((_req: Request, res: Response) => {
  res.status(404).json({ message: 'Route not found' });
});

// last-resort error handler (e.g. malformed JSON body) -> JSON instead of an HTML stack trace
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  // errors we threw on purpose (401, 409, ...) carry their own status and message
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ message: err.message });
    return;
  }
  const status =
    typeof err === 'object' && err !== null && 'status' in err && typeof err.status === 'number'
      ? err.status
      : 500;
  res.status(status).json({ message: status === 500 ? 'Internal server error' : 'Bad request' });
});
