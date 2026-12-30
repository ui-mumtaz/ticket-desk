import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import { startup } from './app/core/startup';

startup.push('main.ts runs');

bootstrapApplication(App, appConfig).catch((error) => console.error(error));
