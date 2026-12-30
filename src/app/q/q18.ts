import { Component, InjectionToken, Service, inject } from '@angular/core';

export interface MailConfig { server: string; retries: number }
export const MAIL_CONFIG = new InjectionToken<MailConfig>('mail config');
export const FOOTER = new InjectionToken<string>('footer');

@Service() export class Logger { name = 'console logger'; }
@Service() export class RemoteLogger extends Logger { override name = 'remote logger'; }
export abstract class Audit { abstract name: string; }
export abstract class Copy { abstract name: string; }

@Component({
  providers: [
    { provide: MAIL_CONFIG, useValue: { server: 'mail.test', retries: 3 } },
    { provide: Logger, useClass: RemoteLogger },
    { provide: Audit, useExisting: Logger },
    { provide: Copy, useClass: RemoteLogger },
    { provide: FOOTER, useFactory: () => `sent by ${inject(MAIL_CONFIG).server}` },
  ],
  template: `
    <h1>Four ways to provide something</h1>
    <table class="card">
      <tr><td><code>useValue</code></td><td>{{ config.server }}, {{ config.retries }} retries</td></tr>
      <tr><td><code>useClass</code></td><td>I ask for Logger, I get the {{ logger.name }}</td></tr>
      <tr><td><code>useExisting</code></td><td>same object as Logger: <b id="same">{{ audit === logger }}</b></td></tr>
      <tr><td><code>useClass</code> again</td><td>same object as Logger: <b id="copy">{{ copy === logger }}</b></td></tr>
      <tr><td><code>useFactory</code></td><td>{{ footer }}</td></tr>
    </table>`,
})
export default class Q18 {
  protected readonly config = inject(MAIL_CONFIG);
  protected readonly logger = inject(Logger);
  protected readonly audit: unknown = inject(Audit);
  protected readonly copy: unknown = inject(Copy);
  protected readonly footer = inject(FOOTER);
}
