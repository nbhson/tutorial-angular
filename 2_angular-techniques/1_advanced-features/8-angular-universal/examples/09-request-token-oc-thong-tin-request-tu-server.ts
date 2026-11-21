import { REQUEST } from '@angular/ssr'; // hoặc REQUEST_CONTEXT

export class SeoComponent {
  private request = inject(REQUEST);
  userAgent = this.request.headers.get('user-agent');
}
