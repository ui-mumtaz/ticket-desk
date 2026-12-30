import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, ErrorHandler, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withNavigationErrorHandler, withPreloading } from '@angular/router';
import { Config } from './core/config';
import { AppErrorHandler } from './core/error-handler';
import { authInterceptor, errorInterceptor, timingInterceptor } from './core/interceptors';
import { MarkedPreload } from './core/preload';
import { onNavigationError } from './core/release';
import { routes } from './routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(
      routes,
      withComponentInputBinding(),
      withPreloading(MarkedPreload),
      withNavigationErrorHandler(onNavigationError),
    ),
    provideHttpClient(withInterceptors([timingInterceptor, errorInterceptor, authInterceptor])),
    provideAppInitializer(() => inject(Config).load()),
    provideBrowserGlobalErrorListeners(),
    { provide: ErrorHandler, useClass: AppErrorHandler },
  ],
};
