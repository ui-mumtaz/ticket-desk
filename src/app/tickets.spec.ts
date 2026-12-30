import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Auth } from './core/auth';
import { activateRole } from './core/guards';
import { Ticket } from './features/tickets/ticket';
import { TicketApi } from './features/tickets/ticket-api';
import { TicketRow } from './features/tickets/ticket-row';
import { Forbidden } from './q/outside';

const ticket: Ticket = { id: 7, title: 'No sound', hours: 3, status: 'open' };

describe('TicketApi', () => {
  let api: TicketApi, http: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    api = TestBed.inject(TicketApi);
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());        // no open requests

  it('loads one ticket', () => {
    let result: Ticket | undefined;
    api.get(7).subscribe((t) => (result = t));
    http.expectOne('/api/tickets/7').flush(ticket);
    expect(result?.title).toBe('No sound');
  });

  it('gives the error to the page', () => {
    let status = 0;
    api.get(7).subscribe({ error: (e) => (status = e.status) });
    http.expectOne('/api/tickets/7').flush({}, { status: 404, statusText: 'Not Found' });
    expect(status).toBe(404);
  });
});

describe('TicketRow', () => {
  it('shows the title and reports the click', async () => {
    const fixture = TestBed.createComponent(TicketRow), closed: number[] = [];
    fixture.componentRef.setInput('ticket', ticket);
    fixture.componentInstance.done.subscribe((id) => closed.push(id));
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    expect(page.textContent).toContain('#7 No sound');
    page.querySelector('button')!.click();
    expect(closed).toEqual([7]);
  });
});

describe('Role guard', () => {
  it('sends an agent to the forbidden page', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([
        { path: 'admin', canActivate: [activateRole('admin')], component: TicketRow },
        { path: 'forbidden', component: Forbidden }])],
    });
    TestBed.inject(Auth).roles.set(['agent']);
    await RouterTestingHarness.create('/admin');
    expect(TestBed.inject(Router).url).toBe('/forbidden');
  });
});
