import { HttpClient } from '@angular/common/http';
import { Service, inject, signal } from '@angular/core';
import { Observable, finalize, map, of, shareReplay, tap } from 'rxjs';

@Service()
export class Auth {
  private readonly http = inject(HttpClient);
  readonly roles = signal<string[]>(['agent']);
  token = 'old';          // only in memory, not in localStorage
  shareRefresh = true;    // the switch for our demo
  private running?: Observable<string>;

  /** used: the token that the failed request had */
  refresh(used: string): Observable<string> {
    if (!this.shareRefresh) return this.newToken();
    if (used !== this.token) return of(this.token);   // I am late, there is already a new one

    return (this.running ??= this.newToken().pipe(
      finalize(() => (this.running = undefined)),
      shareReplay({ bufferSize: 1, refCount: false }),
    ));
  }

  private newToken() {
    return this.http.post<{ token: string }>('/api/auth/refresh', {}).pipe(
      map((answer) => answer.token),
      tap((token) => (this.token = token)),
    );
  }
}
