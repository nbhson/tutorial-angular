// Angular sẽ detect và warn
const a = computed(() => b() + 1);  // ⚠️ Warning
const b = computed(() => a() + 1);  // Circular dependency!
