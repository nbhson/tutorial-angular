import { signal, linkedSignal } from '@angular/core';

const order = signal({ id: 42, shippingMethod: 'Ground' });

const shippingMethod = linkedSignal(() => order().shippingMethod, {
  set: (newMethod) => {
    // Ghi immutable ngược về parent object
    order.update((current) => ({
      ...current,
      shippingMethod: newMethod,
    }));
  },
});

shippingMethod.set('Air'); // Cập nhật parent, không ghi đè local
console.log(order()); // { id: 42, shippingMethod: 'Air' }
