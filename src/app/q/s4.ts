import { Component, DestroyRef, inject, signal } from '@angular/core';

/** Stands for a chat library that knows nothing about Angular. */
function connectChat(onMessage: (text: string) => void) {
  let n = 0;
  const timer = setInterval(() => onMessage(`message ${++n}`), 1000);
  return () => clearInterval(timer);
}

@Component({
  selector: 'app-old-chat',
  template: `<div class="card"><h2>With the bug</h2><div class="big">{{ last }}</div><button (click)="like()">Like</button></div>`,
})
export class OldChat {
  protected last = 'nothing';
  constructor() { inject(DestroyRef).onDestroy(connectChat((text) => (this.last = text))); }
  protected like() {}
}

@Component({
  selector: 'app-new-chat',
  template: `<div class="card"><h2>Solved</h2><div class="big">{{ last() }}</div></div>`,
})
export class NewChat {
  protected readonly last = signal('nothing');
  constructor() { inject(DestroyRef).onDestroy(connectChat((text) => this.last.set(text))); }
}

@Component({
  imports: [OldChat, NewChat],
  template: `<h1>The chat is quiet after the update</h1><div class="cols"><app-old-chat /><app-new-chat /></div>`,
})
export default class S4 {}
