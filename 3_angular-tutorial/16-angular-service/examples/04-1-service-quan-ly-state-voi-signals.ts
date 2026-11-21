// Su dung trong component
import { Component, inject } from '@angular/core';
import { CartService } from './cart.service';

@Component({
  standalone: true,
  selector: 'app-cart',
  template: `
    <h2>Gio hang ({{ cart.count() }} mon)</h2>
    @for (item of cart.items(); track item.productId) {
      <div>
        {{ item.name }} x{{ item.qty }} = {{ item.price * item.qty | number:'1.0-0' }} VND
        <button (click)="cart.removeItem(item.productId)">Xoa</button>
      </div>
    }
    <p>Tong cong: {{ cart.total() | number:'1.0-0' }} VND</p>
    <button (click)="cart.clear()">Xoa tat ca</button>
  `,
})
export class CartComponent {
  cart = inject(CartService);
}
