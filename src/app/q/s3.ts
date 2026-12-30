import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Auth } from '../core/auth';

@Component({
  template: `
    <h1>Ten requests, one expired token</h1>
    <div class="row bar"><button (click)="run(false)">Everybody refreshes</button><button class="main" (click)="run(true)">One shared refresh</button></div>
    <div class="cols three">
      <div class="card"><h2>Refreshes</h2><div class="big">{{ refreshes() }}</div></div>
      <div class="card"><h2>Answers</h2><div class="big ok">{{ ok() }}</div></div>
      <div class="card"><h2>Failed</h2><div class="big no">{{ failed() }}</div></div>
    </div>`,
})
export default class S3 {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(Auth);
  protected readonly refreshes = signal(0);
  protected readonly ok = signal(0);
  protected readonly failed = signal(0);

  protected run(shared: boolean) {
    this.auth.shareRefresh = shared;
    this.auth.token = 'old';
    this.ok.set(0); this.failed.set(0);
    this.http.post('/api/auth/reset', {}).subscribe(() => {
      for (let i = 0; i < 10; i++) {
        this.http.get('/api/secure/ticket').subscribe({
          next: () => this.ok.update((n) => n + 1),
          error: () => this.failed.update((n) => n + 1),
        });
      }
      setTimeout(() => this.http.get<number>('/api/auth/count').subscribe((n) => this.refreshes.set(n)), 1200);
    });
  }
}
