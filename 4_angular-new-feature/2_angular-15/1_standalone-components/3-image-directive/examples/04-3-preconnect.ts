// Tự động thêm preconnect cho CDN
import { provideImgixLoader } from '@angular/common';

bootstrapApplication(AppComponent, {
  providers: [
    provideImgixLoader('https://my-site.imgix.net')
  ]
});
