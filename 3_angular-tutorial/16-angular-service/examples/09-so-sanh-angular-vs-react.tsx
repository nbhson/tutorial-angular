// React equivalent: Zustand store
import { create } from 'zustand';

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'qty'>) => void;
  removeItem: (productId: number) => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  addItem: (item) =>
    set((state) => {
      const existing = state.items.find(i => i.productId === item.productId);
      if (existing) {
        return {
          items: state.items.map(i =>
            i.productId === item.productId ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { ...item, qty: 1 }] };
    }),
  removeItem: (productId) =>
    set((state) => ({ items: state.items.filter(i => i.productId !== productId) })),
}));

// Su dung trong component: const items = useCartStore(s => s.items);
