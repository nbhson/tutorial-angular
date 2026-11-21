// app.component.ts
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgOptimizedImage],
  template: `
    <img ngSrc="/assets/hero.jpg" width="800" height="600" priority>
    <img ngSrc="/assets/product-1.jpg" width="400" height="300">
    <img ngSrc="/assets/product-2.jpg" width="400" height="300">
  `
})
export class AppComponent { }
