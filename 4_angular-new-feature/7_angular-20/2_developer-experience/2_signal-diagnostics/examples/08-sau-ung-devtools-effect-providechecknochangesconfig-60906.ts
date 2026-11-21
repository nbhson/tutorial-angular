const count = signal(0);

effect(() => {
  console.log('count changed:', count());
});
// + DevTools signals graph + error message cải thiện.
