import { ErrorHandler, Service, inject } from '@angular/core';
import { Toast } from './toast';

@Service({ autoProvided: false })
export class AppErrorHandler implements ErrorHandler {
  private readonly toast = inject(Toast);

  handleError(error: unknown) {
    const id = crypto.randomUUID().slice(0, 8);
    console.error(`[${id}]`, error);                       // details for the team
    this.toast.show('Something went wrong.', `Error ID ${id}`); // a safe text for the user
  }
}
