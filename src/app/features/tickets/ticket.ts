export interface Ticket { id: number; title: string; hours: number; status: 'open' | 'closed' }

export const TICKETS: Ticket[] = [
  { id: 1, title: 'Printer is offline', hours: 30, status: 'open' },
  { id: 2, title: 'Cannot log in', hours: 2, status: 'open' },
  { id: 3, title: 'Wrong invoice', hours: 8, status: 'open' },
];
