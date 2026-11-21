// loadRemoteModule (đối với Angular cũ + webpack MF plugin của angular-architects)
import { loadRemoteModule } from '@angular-architects/module-federation';

const routes = await loadRemoteModule({
  remoteName: 'mfe1',
  exposedModule: './Module',
}).then((m) => m.routes);
