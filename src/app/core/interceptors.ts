import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, finalize, switchMap, throwError } from 'rxjs';
import { Auth } from './auth';
import { RequestLog } from './request-log';
import { Toast } from './toast';

export const timingInterceptor: HttpInterceptorFn = (request, next) => {
  const log = inject(RequestLog), start = performance.now();
  log.add('timing: request goes out');
  const tagged = request.clone({ setHeaders: { 'X-Correlation-Id': crypto.randomUUID().slice(0, 8) } });
  return next(tagged).pipe(finalize(() => log.add(`timing: back after ${Math.round(performance.now() - start)} ms`)));
};

export const errorInterceptor: HttpInterceptorFn = (request, next) => {
  const toast = inject(Toast);
  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status >= 500) toast.show('The server has a problem.', `Error ID ${request.headers.get('X-Correlation-Id')}`);
      return throwError(() => error);   // the page still gets the error
    }),
  );
};

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const auth = inject(Auth), log = inject(RequestLog);
  if (!request.url.startsWith('/api/secure/')) return next(request);

  const send = (token: string) => {
    log.add('auth: adds the token');
    return next(request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
  };
  const used = auth.token;
  return send(used).pipe(
    catchError((error: HttpErrorResponse) =>
      error.status === 401
        ? auth.refresh(used).pipe(switchMap((token) => send(token)))
        : throwError(() => error)),
    finalize(() => log.add('auth: back')),
  );
};
