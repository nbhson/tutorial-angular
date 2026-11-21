// Preload cho priority images là tự động khi SSR, không có options
// preloadHintTags/imageLinkTags trong provideImgixLoader là KHÔNG tồn tại – đã xóa ví dụ sai.
import { provideImgixLoader } from '@angular/common';

bootstrapApplication(AppComponent, {
  providers: [
    provideImgixLoader('https://my-site.imgix.net')
  ]
});
