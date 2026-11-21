import { DomSanitizer, SafeHtml, SafeResourceUrl } from '@angular/platform-browser';

@Component({ /* ... */ })
export class VideoComponent {
  private sanitizer = inject(DomSanitizer);

  // URL của video YouTube — cần đánh dấu là ResourceUrl an toàn
  embedUrl(input: string): SafeResourceUrl {
    const allowed = /^https:\/\/www\.youtube(-nocookie)?\.com\/embed\//;
    if (!allowed.test(input)) {
      throw new Error('URL không hợp lệ');
    }
    return this.sanitizer.bypassSecurityTrustResourceUrl(input);
  }
}
