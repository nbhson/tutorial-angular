// Sau khi accept suggestion từ Language Service
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'app-product-list',
  imports: [ProductCardComponent],
  template: `
    <app-product-card [product]="product"></app-product-card>
  `
})
export class ProductListComponent { }
