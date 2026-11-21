const count: WritableSignal<number> = signal(0);
const doubleCount: Signal<number> = computed(() => count() * 2);

// count = 1 → doubleCount = 2
// count = 5 → doubleCount = 10
