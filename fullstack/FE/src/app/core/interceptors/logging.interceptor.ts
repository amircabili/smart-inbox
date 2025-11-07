import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { tap } from 'rxjs';
import { LoggerService } from '../services/logger.service';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  const logger = inject(LoggerService);

  const startTime = Date.now();
  if (logger.isDevelopment()) {
    logger.log(`HTTP Request: ${req.method} ${req.url}`);
  }

  return next(req).pipe(
    tap({
      next: () => {
        if (logger.isDevelopment()) {
          const duration = Date.now() - startTime;
          logger.log(`HTTP Response: ${req.method} ${req.url} (${duration}ms)`);
        }
      },
      error: (error) => {
        const duration = Date.now() - startTime;
        logger.error(`HTTP Error: ${req.method} ${req.url} (${duration}ms)`, error);
      },
    })
  );
};

