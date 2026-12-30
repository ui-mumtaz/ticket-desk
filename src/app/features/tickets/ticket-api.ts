import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Ticket } from './ticket';

@Service()
export class TicketApi {
  private readonly http = inject(HttpClient);

  get(id: number) { return this.http.get<Ticket>(`/api/tickets/${id}`); }
  search(text: string) { return this.http.get<string[]>('/api/search', { params: { q: text } }); }
  emailExists(email: string) { return this.http.get<boolean>('/api/email-exists', { params: { email } }); }
}
