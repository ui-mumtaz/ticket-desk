import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { catchError, of, tap } from 'rxjs';
import { startup } from './startup';

interface AppSettings { company: string }

@Service()
export class Config {
  private readonly http = inject(HttpClient);
  settings: AppSettings = { company: 'unknown' };

  load() {
    startup.push('initializer starts');
    const url = location.search.includes('broken') || location.search.includes('safe') ? '/api/missing' : '/api/config';
    const request = this.http.get<AppSettings>(url).pipe(
      tap((s) => { this.settings = s; startup.push('initializer is done'); }),
    );
    if (location.search.includes('broken')) return request;   // nobody handles the error
    return request.pipe(catchError(() => { startup.push('initializer failed, use defaults'); return of(null); }));
  }
}
