import { signal, linkedSignal } from '@angular/core';

const tempC = signal(0);
// Hiển thị Fahrenheit nhưng source of truth là Celsius
const tempF = linkedSignal(() => (tempC() * 9) / 5 + 32, {
  set: (valF) => tempC.set(((valF - 32) * 5) / 9),
});

console.log(tempF()); // 32

tempF.set(212); // Ghi F → tự convert ngược về C
console.log(tempC()); // 100
console.log(tempF()); // 212
