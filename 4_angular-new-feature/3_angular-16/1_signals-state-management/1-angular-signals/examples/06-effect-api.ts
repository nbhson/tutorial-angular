counter = signal(0);
derivedCounter = computed(() => this.counter() * 10);

effect(() => {
  const currentCount = this.counter();
  const derived = this.derivedCounter();
  console.log(`values: ${currentCount} ${derived}`);
});
