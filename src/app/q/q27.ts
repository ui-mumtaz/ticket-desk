import { Component, signal } from '@angular/core';
import { AsyncSubject, BehaviorSubject, ReplaySubject, Subject } from 'rxjs';

@Component({
  template: `
    <h1>Who comes late, gets what?</h1>
    <div class="row bar">
      <button class="main" (click)="send('A')">Send A</button><button class="main" (click)="send('B')">Send B</button>
      <button (click)="join()">A late subscriber comes</button>
      <button class="main" (click)="send('C')">Send C</button><button (click)="end()">Complete</button>
    </div>
    @for (s of all; track s.name) {
      <div class="card row" style="margin-bottom:10px;padding:12px 20px"><b style="width:190px">{{ s.name }}</b>
        @for (v of s.got(); track $index) { <span class="chip">{{ v }}</span> }</div>
    }`,
})
export default class Q27 {
  protected readonly all = [
    { name: 'Subject', subject: new Subject<string>(), got: signal<string[]>([]) },
    { name: 'BehaviorSubject', subject: new BehaviorSubject('start'), got: signal<string[]>([]) },
    { name: 'ReplaySubject(2)', subject: new ReplaySubject<string>(2), got: signal<string[]>([]) },
    { name: 'AsyncSubject', subject: new AsyncSubject<string>(), got: signal<string[]>([]) },
  ];
  protected send(value: string) { for (const s of this.all) s.subject.next(value); }
  protected end() { for (const s of this.all) s.subject.complete(); }
  protected join() { for (const s of this.all) s.subject.subscribe((v) => s.got.update((g) => [...g, v])); }
}
