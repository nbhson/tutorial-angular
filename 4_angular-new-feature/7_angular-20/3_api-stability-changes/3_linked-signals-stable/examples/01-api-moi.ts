import { linkedSignal, signal } from '@angular/core';

const source = signal('hello');
const derived = linkedSignal(() => source().toUpperCase());

derived(); // "HELLO"
source.set('world');
derived(); // "WORLD"

// Có thể ghi đè độc lập!
derived.set('CUSTOM'); // source vẫn là 'world'
