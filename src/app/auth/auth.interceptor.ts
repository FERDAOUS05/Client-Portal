import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { parseProblemDetails } from '../shared/api-error.utils';
import { tap } from 'rxjs/operators';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.token;
  if (!token) {
    return next(req).pipe(
      tap({
        error: (err) => {
          if (err instanceof HttpErrorResponse) {
            const parsed = parseProblemDetails(err);
            console.warn('API error', parsed);
          }
        },
      })
    );
  }
  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });
  return next(authReq).pipe(
    tap({
      error: (err: unknown) => {
        if (err instanceof HttpErrorResponse) {
          const parsed = parseProblemDetails(err);
          console.warn('API error', parsed);
        }
      },
    })
  );
};

