import { Service } from '@angular/core';
import { Ticket } from '../features/tickets/ticket';
import { FONT } from './font-data';

@Service()
export class Exporter {
  private readonly font = FONT;       // a big library that most users never need
  run(tickets: Ticket[]) { return this.font ? `${tickets.length} tickets exported` : ''; }
}
