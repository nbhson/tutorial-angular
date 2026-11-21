// src/main.ts — host khai báo remotes lúc runtime
import { initFederation } from '@angular-architects/native-federation';

initFederation({
  'mfe1': 'http://localhost:4201/remoteEntry.json',
})
  .catch((err) => console.error(err))
  .then(() => import('./bootstrap'))
  .catch((err) => console.error(err));
