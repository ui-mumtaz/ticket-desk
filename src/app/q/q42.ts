import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Auth } from '../core/auth';

@Component({
  template: `
    <h1>The token has expired</h1>
    <button class="main" (click)="load()">Load my ticket</button>
    <p class="big">{{ title() }}</p>`,
})
export default class Q42 {
  private readonly http = inject(HttpClient);
  protected readonly title = signal('');
  constructor() { inject(Auth).token = 'old'; }

  protected load() {        // this page knows nothing about tokens
    this.http.get<{ title: string }>('/api/secure/ticket').subscribe((t) => this.title.set(t.title));
  }
}
