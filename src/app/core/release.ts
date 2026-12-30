import { Service, inject, signal } from '@angular/core';
import { NavigationError } from '@angular/router';

@Service()
export class Release {
  readonly waitingUrl = signal<string | null>(null);
}

export function onNavigationError(event: NavigationError) {
  if (/dynamically imported module/i.test(String(event.error))) {
    inject(Release).waitingUrl.set(event.url);   // ask the user, do not reload alone
  }
}
