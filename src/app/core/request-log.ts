import { Service } from '@angular/core';

@Service()
export class RequestLog {
  readonly lines: string[] = [];
  add(line: string) { this.lines.push(line); }
}
