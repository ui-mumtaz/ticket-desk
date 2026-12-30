import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { topics } from './topics';

@Component({ selector: 'app-not-found', template: `<h1>Page not found</h1>` })
export class NotFound {}

@Component({ selector: 'app-forbidden', template: `<h1>You may not open this area</h1>` })
export class Forbidden {}

@Component({
  imports: [RouterLink],
  template: `
    <h1>60 Angular interview questions, live</h1>
    <p>Question 16 stops here: <a class="link" routerLink="/q16">Counters</a></p>
    <table>
      @for (topic of topics; track topic.name) {
        <tr><td>{{ topic.name }}</td><td>
          @if (topic.path) { <a class="link" [routerLink]="topic.path">{{ topic.title }}</a> }
          @else { {{ topic.title }} <span class="muted">in the repository: {{ topic.code }}</span> }
        </td></tr>
      }
    </table>`,
})
export class Start {
  protected readonly topics = topics;
}
