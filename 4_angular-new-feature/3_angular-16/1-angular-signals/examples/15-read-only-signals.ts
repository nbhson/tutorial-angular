counter = signal(0);

// computed() tạo read-only signal
const derived = computed(() => this.counter() * 10);
// derived.set(50);  // ❌ Compile error

// asReadonly() chuyển writable → read-only
const readonlyCounter = this.counter.asReadonly();
// readonlyCounter.set(5);  // ❌ Compile error
