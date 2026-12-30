import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Auth } from '../core/auth';
import { RequestLog } from '../core/request-log';
import { Lines } from '../shared/lines';

@Component({
  imports: [Lines],
  template: `
    <h1>The way of one request</h1>
    <div class="row bar"><button class="main" (click)="send()">Send</button> The server received the ID <span class="chip">{{ id() }}</span></div>
    <div class="card"><app-lines [of]="log.lines" /></div>`,
})
export default class Q41 {
  private readonly http = inject(HttpClient);
  protected readonly log = inject(RequestLog);
  protected readonly id = signal('-');
  constructor() { inject(Auth).token = 'demo'; this.log.lines.length = 0; }
  protected send() { this.http.get<{ id: string }>('/api/secure/echo').subscribe((a) => this.id.set(a.id)); }
}
