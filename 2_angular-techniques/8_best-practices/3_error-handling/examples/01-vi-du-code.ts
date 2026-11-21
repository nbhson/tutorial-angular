// app.config.ts
import { provideBrowserGlobalErrorListeners } from '@angular/core';
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    { provide: ErrorHandler, useClass: GlobalErrorHandler },
  ],
};

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  handleError(err: unknown) {
    console.error(err); // TODO: gửi lên logging server
  }
}
