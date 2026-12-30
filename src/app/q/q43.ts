import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  template: `
    <h1>Three kinds of errors</h1>
    <div class="row bar">
      <button class="main" (click)="close()">Close a closed ticket</button>
      <button class="main" (click)="load()">Server is down</button>
      <button class="main" (click)="bug()">A bug in my code</button>
    </div>
    @if (message()) { <div class="note no">{{ message() }}</div> }`,
})
export default class Q43 {
  private readonly http = inject(HttpClient);
  protected readonly message = signal('');

  protected close() {                                    // 1. expected: the page handles it
    this.http.post('/api/tickets/1/close', {}).subscribe({
      error: (e: HttpErrorResponse) => { if (e.status === 409) this.message.set('This ticket is already closed.'); },
    });
  }
  protected load() {                                     // 2. technical: the interceptor
    this.http.get('/api/down').subscribe({ error: () => this.message.set('') });
  }
  protected bug() {                                      // 3. unexpected: the ErrorHandler
    this.message.set('');
    const ticket = undefined as unknown as { title: string };
    console.log(ticket.title);
  }
}
