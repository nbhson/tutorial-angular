import { linkedSignal, signal } from '@angular/core';

const items = signal(['Angular', 'React', 'Vue']);
const selectedIndex = signal(0);

// linkedSignal: reset khi items thay đổi
const currentItem = linkedSignal(() => {
  // Reset index khi items thay đổi
  if (selectedIndex() >= items().length) {
    selectedIndex.set(0);
  }
  return items()[selectedIndex()];
});

console.log(currentItem()); // "Angular"
