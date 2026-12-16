import { rxResource } from '@angular/core';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-product',
  template: `
    @if (product.isLoading()) {
      <spinner />
    } @else if (product.hasValue()) {
      <h2>{{ product.value().name }}</h2>
      <p>{{ product.value().price | currency }}</p>
    }
  `
})
export class ProductComponent {
  private http = inject(HttpClient);
  productId = signal(1);
  
  product = rxResource({
    params: () => ({ id: this.productId() }),
    loader: ({ params }) => this.http.get<Product>(`/api/products/${params.id}`)
  });
}
