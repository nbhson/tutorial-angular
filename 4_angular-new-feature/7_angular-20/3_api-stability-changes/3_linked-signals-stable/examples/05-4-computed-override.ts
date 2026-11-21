const source = signal(10);
const derived = linkedSignal(() => source() * 2);

console.log(derived()); // 20

source.set(15);
console.log(derived()); // 30

derived.set(100); // Override!
console.log(derived()); // 100

source.set(5);
console.log(derived()); // 10 (quay lại reactive mode)
