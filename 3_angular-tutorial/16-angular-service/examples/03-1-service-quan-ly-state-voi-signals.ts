// cart.service.ts
import { Injectable, computed, signal } from '@angular/core';

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  qty: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  // Private signal — chi sua qua method cua service
  private itemsSignal = signal<CartItem[]>([]);

  // Public read-only signals cho component dung
  items = this.itemsSignal.asReadonly();
  total = computed(() =>
    this.itemsSignal().reduce((sum, item) => sum + item.price * item.qty, 0)
  );
  count = computed(() =>
    this.itemsSignal().reduce((sum, item) => sum + item.qty, 0)
  );

  addItem(item: Omit<CartItem, 'qty'>) {
    this.itemsSignal.update(items => {
      const existing = items.find(i => i.productId === item.productId);
      if (existing) {
        // Immutable update — new reference
        return items.map(i =>
          i.productId === item.productId ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...items, { ...item, qty: 1 }];
    });
  }

  removeItem(productId: number) {
    this.itemsSignal.update(items => items.filter(i => i.productId !== productId));
  }

  clear() {
    this.itemsSignal.set([]);
  }
}
