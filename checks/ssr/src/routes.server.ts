import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'help', renderMode: RenderMode.Prerender },   // one time, during the build
  { path: 'ticket', renderMode: RenderMode.Server },    // for every visit
  { path: '**', renderMode: RenderMode.Client },        // only in the browser
];
