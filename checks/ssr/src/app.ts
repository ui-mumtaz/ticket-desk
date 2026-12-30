import { Component, PLATFORM_ID, TransferState, inject, makeStateKey, signal } from '@angular/core';
import { isPlatformServer } from '@angular/common';
import { Router, RouterOutlet, Routes } from '@angular/router';

const TIME = makeStateKey<string>('time');

/** The time when the HTML was made. The browser takes over the value of the server. */
function injectBuiltAt() {
  const state = inject(TransferState), server = isPlatformServer(inject(PLATFORM_ID));
  const time = state.get(TIME, new Date().toLocaleTimeString('en-GB'));
  if (server) state.set(TIME, time);
  return time;
}

@Component({
  template: `<h1>{{ title }}</h1><p>This HTML was made at</p><div class="big">{{ time }}</div>
    <p><button class="main" (click)="likes.set(likes() + 1)">Like {{ likes() }}</button></p>`,
})
export class Page {
  protected readonly title = inject(Router).url.slice(1) + ' page';
  protected readonly time = injectBuiltAt();
  protected readonly likes = signal(0);
}

export const routes: Routes = [
  { path: 'help', component: Page },
  { path: 'ticket', component: Page },
  { path: 'admin', component: Page },
];

@Component({ selector: 'app-root', imports: [RouterOutlet], template: `<header>Ticket Desk</header><main><router-outlet /></main>` })
export class App {}
