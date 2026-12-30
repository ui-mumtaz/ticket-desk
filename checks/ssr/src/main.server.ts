import { mergeApplicationConfig } from '@angular/core';
import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { App } from './app';
import { config } from './config';
import { serverRoutes } from './routes.server';
const server = mergeApplicationConfig(config, { providers: [provideServerRendering(withRoutes(serverRoutes))] });
export default (context: BootstrapContext) => bootstrapApplication(App, server, context);
