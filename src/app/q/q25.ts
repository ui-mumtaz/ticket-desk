import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Observable, Subscription } from 'rxjs';

@Component({
  template: `
    <h1>When is the request sent?</h1>
    <div class="cols">
      <div class="card"><h2>Observable</h2><div class="row">
        <button class="main" (click)="create()">Create</button>
        <button (click)="start()">Subscribe</button>
        <button (click)="running?.unsubscribe()">Unsubscribe</button></div></div>
      <div class="card"><h2>Promise</h2><div class="row"><button class="main" (click)="promise()">Create</button></div></div>
    </div><p class="big">{{ state() }}</p>`,
})
export default class Q25 {
  private readonly http = inject(HttpClient);
  private request$?: Observable<unknown>;
  protected running?: Subscription;
  protected readonly state = signal('');

  protected create() {
    this.request$ = this.http.get('/api/tickets/1');    // nothing is sent
    this.state.set('observable created');
  }
  protected start() {
    this.running = this.request$?.subscribe(() => this.state.set('answer is here'));   // now it is sent
  }
  protected promise() {
    const answer = fetch('/api/tickets/2');             // sent immediately
    this.state.set('promise created');
    answer.then(() => this.state.set('answer is here'));
  }
}
