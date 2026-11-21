// linkedSignal với set tùy biến (v22)
const celsius = signal(25);
const fahrenheit = linkedSignal({
  source: celsius,
  computation: c => c * 9/5 + 32,
  set: (f, rawSet) => rawSet((f - 32) * 5/9), // viết ngược về source
});
