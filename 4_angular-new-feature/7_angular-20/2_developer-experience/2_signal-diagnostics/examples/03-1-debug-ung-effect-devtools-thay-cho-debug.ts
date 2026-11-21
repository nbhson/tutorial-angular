import { signal, computed, effect } from '@angular/core';

const count = signal(0);
const doubled = computed(() => count() * 2);

effect(() => {
  console.log('count:', count(), 'doubled:', doubled());
});
// + Mở Angular DevTools → Components tab → xem signal graph.
