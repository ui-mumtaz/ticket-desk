import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { catchError, debounceTime, distinctUntilChanged, of, switchMap } from 'rxjs';
import { TicketApi } from '../features/tickets/ticket-api';

@Component({
  imports: [ReactiveFormsModule],
  template: `
    <h1>The search shows an old answer</h1>
    <div class="card bar"><label>Search <input [formControl]="search" /></label></div>
    <div class="cols">
      <div class="card"><h2>With the bug</h2><p class="big" id="bug">{{ bug() }}</p></div>
      <div class="card"><h2>Solved</h2><p class="big" id="good">{{ good() }}</p></div>
    </div>`,
})
export default class S1 {
  private readonly api = inject(TicketApi);
  protected readonly search = new FormControl('', { nonNullable: true });
  protected readonly bug = signal('');
  protected readonly good = signal('');

  constructor() {
    // Bug: every letter starts a request, and the last answer wins
    this.search.valueChanges.pipe(takeUntilDestroyed()).subscribe((q) => {
      this.api.search(q).subscribe((rows) => this.bug.set(rows[0]));
    });

    // Solution: switchMap leaves the old request
    this.search.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((q) => this.api.search(q).pipe(catchError(() => of(['error'])))),
      takeUntilDestroyed(),
    ).subscribe((rows) => this.good.set(rows[0]));
  }
}
