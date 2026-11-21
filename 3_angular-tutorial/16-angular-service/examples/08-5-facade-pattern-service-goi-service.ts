@Injectable({ providedIn: 'root' })
export class CheckoutFacade {
  private cart = inject(CartService);
  private orders = inject(OrderService);

  submitOrder() {
    const items = this.cart.items();
    return this.orders.create({ items }).pipe(
      tap(() => this.cart.clear()),
    );
  }
}
