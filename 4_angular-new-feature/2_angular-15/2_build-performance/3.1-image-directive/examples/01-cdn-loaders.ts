// Imgix
import { provideImgixLoader } from '@angular/common';

bootstrapApplication(AppComponent, {
  providers: [
    provideImgixLoader('https://my-site.imgix.net')
  ]
});

// Usage - URL tự động optimize
<img ngSrc="hero.jpg" width="800" height="600">
// → https://my-site.imgix.net/hero.jpg?w=800&h=600
