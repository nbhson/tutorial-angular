@Component({
  selector: 'app-products',
  template: `
    <select (change)="onCategoryChange($event)">
      @for (cat of categories; track cat) {
        <option [value]="cat">{{ cat }}</option>
      }
    </select>
    @for (product of products.value(); track product.id) {
      <div>{{ product.name }} - ${{ product.price }}</div>
    }
  `
})
export class ProductsComponent {
  category = signal('all');
  categories = ['all', 'electronics', 'clothing', 'food'];

  products = httpResource<Product[]>(() => ({
    url: `/api/products?category=${this.category()}`
  }));

  onCategoryChange(event: Event) {
    this.category.set((event.target as HTMLSelectElement).value);
  }
}
