// product-list.component.ts - Chưa import ProductCardComponent
@Component({
  selector: 'app-product-list',
  template: `
    <!-- Gợi ý import tự động -->
    <app-product-card [product]="product"></app-product-card>
  `
})
export class ProductListComponent {
  product = { name: 'Laptop', price: 1500 };
}
