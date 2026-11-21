counter = signal(0);
multiplier = signal(10);
derivedCounter = computed(() => {
  return this.counter() * this.multiplier();
});
