import { ApplicationConfig } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from './app';
export const config: ApplicationConfig = { providers: [provideRouter(routes), provideClientHydration(withEventReplay())] };
