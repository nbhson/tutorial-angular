@Component({
  selector: 'app-product',
  template: `
    <h2>{{ title() }}</h2>
    <p>{{ formatPrice() }}</p>
  `
})
export class ProductComponent {
  title = input.required<string>();
  price = input.required<number>();

  formatPrice = computed(() => `$${this.price().toFixed(2)}`);
}
