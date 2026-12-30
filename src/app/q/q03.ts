import { Component, signal } from '@angular/core';

@Component({
  template: `<h1>Hello {{ user().name }}</h1>`,
})
export default class Q03 {
  protected readonly user = signal({ name: 'Ann' });
}
