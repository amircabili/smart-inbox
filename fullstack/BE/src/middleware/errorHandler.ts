import { Request, Response, NextFunction } from 'express';
import { AppError, isAppError } from '../common/errors';
import { logger } from '../config/logger';

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (isAppError(error)) {
    logger.error(
      {
        code: error.code,
        message: error.message,
        statusCode: error.statusCode,
        details: error.details,
      },
      'Application error'
    );

    res.status(error.statusCode).json({
      error: {
        code: error.code,
        message: error.message,
        ...(error.details && { details: error.details }),
      },
    });
    return;
  }

  if (error instanceof Error) {
    logger.error({ error: error.message, stack: error.stack }, 'Unexpected error');
    res.status(500).json({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'An unexpected error occurred',
      },
    });
    return;
  }

  logger.error({ error }, 'Unknown error type');
  res.status(500).json({
    error: {
      code: 'UNKNOWN_ERROR',
      message: 'An unknown error occurred',
    },
  });
}

