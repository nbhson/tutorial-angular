// auth.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, retry, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');

  // Clone request va them header
  const authReq = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(authReq);
};

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    retry(2), // thu lai 2 lan khi loi mang
    catchError((err) => {
      if (err.status === 401) {
        console.log('Unauthorized, redirect to login');
      }
      return throwError(() => err);
    })
  );
};

// Dang ky trong app.config.ts
// provideHttpClient(withInterceptors([authInterceptor, errorInterceptor]))
