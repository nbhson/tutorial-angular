// app.config.server.ts
import { provideServerRendering, withRoutes } from '@angular/ssr';
const serverConfig: ApplicationConfig = {
  providers: [provideServerRendering(withRoutes(serverRoutes))],
};
