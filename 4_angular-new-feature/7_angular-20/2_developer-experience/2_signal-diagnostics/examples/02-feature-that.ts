// 3. Debug đúng cách: dùng effect() để log (runtime) + DevTools để inspect:
import { signal, computed, effect } from '@angular/core';

const count = signal(0);
const doubled = computed(() => count() * 2);

effect(() => {
  console.log('count changed:', count(), 'doubled:', doubled());
});
