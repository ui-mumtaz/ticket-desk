import { HttpClient } from '@angular/common/http';
import { Component, inject, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink, Routes } from '@angular/router';
import { debounceTime, switchMap } from 'rxjs';

@Component({
  imports: [ReactiveFormsModule],
  template: `
    <h1>A long form, {{ mode() === 'draft' ? 'with a draft' : 'without a draft' }}</h1>
    <form class="card" [formGroup]="form" style="max-width:640px">
      <label>Title <input formControlName="title" /></label><label>What happened? <input formControlName="text" /></label>
      <button type="button" (click)="router.navigate(['/s6'], { queryParams: { back: mode() } })">The session ends</button>
    </form>`,
})
export class LongForm {
  readonly mode = input.required<string>();
  protected readonly router = inject(Router);
  private readonly http = inject(HttpClient);
  protected readonly form = new FormGroup({
    title: new FormControl('', { nonNullable: true }),
    text: new FormControl('', { nonNullable: true }),
  });

  constructor() {
    this.form.valueChanges.pipe(
      debounceTime(500),
      switchMap((draft) => this.http.put('/api/draft', draft)),     // saved on the server
      takeUntilDestroyed(),
    ).subscribe();
  }
  ngOnInit() {
    if (this.mode() !== 'draft') return;
    this.http.get<{ title: string; text: string }>('/api/draft').subscribe((d) => this.form.patchValue(d, { emitEvent: false }));
  }
}

@Component({
  imports: [RouterLink],
  template: `<h1>{{ back() ? 'Please log in again' : 'Choose a form' }}</h1>
    @if (back()) { <a class="button" [routerLink]="back()">Log in</a> }
    @else { <div class="row"><a class="link" routerLink="plain">Without a draft</a><a class="link" routerLink="draft">With a draft</a></div> }`,
})
export class Login { readonly back = input<string>(); }

export default [{ path: '', component: Login }, { path: ':mode', component: LongForm }] satisfies Routes;
