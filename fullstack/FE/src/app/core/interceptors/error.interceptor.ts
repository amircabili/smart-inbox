import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { NotificationService } from '../services/notification.service';
import { LoggerService } from '../services/logger.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notificationService = inject(NotificationService);
  const logger = inject(LoggerService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      logger.error('HTTP Error', error);

      let message = 'An error occurred';
      if (error.error?.error?.message) {
        message = error.error.error.message;
      } else if (error.message) {
        message = error.message;
      }

      notificationService.error(message, 'Request Failed');

      return throwError(() => error);
    })
  );
};

