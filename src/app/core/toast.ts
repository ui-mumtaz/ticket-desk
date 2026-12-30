import { Service, signal } from '@angular/core';

@Service()
export class Toast {
  readonly message = signal<{ text: string; detail: string } | null>(null);
  show(text: string, detail = '') {
    this.message.set({ text, detail });
    setTimeout(() => this.message.set(null), 6000);
  }
}
