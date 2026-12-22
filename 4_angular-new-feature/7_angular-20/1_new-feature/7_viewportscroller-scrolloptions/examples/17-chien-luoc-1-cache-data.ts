// Chiến lược 1 — Bất biến layout: cache data để frame đầu đã đủ DOM, restore pixel trúng 100%.
// Vì sao được: back → component tạo lại nhưng store ĐÃ có data → @if render đủ chiều cao
// ngay change detection đầu tiên → navigation kết thúc với layout hoàn chỉnh →
// 'enabled' + timing #60086 (scroll ngay sau CD) đáp trúng y cũ, không còn "trang cụt" để clamp.

@Injectable({ providedIn: 'root' })
export class ArticleListStore {
  private http = inject(HttpClient);
  readonly items = signal<Article[] | null>(null); // sống lâu hơn component

  load(): void {
    if (this.items()) return; // back về → cache có sẵn, KHÔNG fetch lại
    this.http.get<Article[]>('/api/articles').subscribe(this.items.set);
  }
}

@Component({
  selector: 'app-articles',
  template: `
    <ul>
      @for (a of store.items(); track a.id) {
        <li>
          <!-- Ảnh PHẢI khai kích thước, không có → cao thêm sau restore = drift -->
          <img [src]="a.thumb" width="400" height="225" [alt]="a.title" />
          <h3>{{ a.title }}</h3>
        </li>
      } @empty {
        <!-- skeleton cũng nên dành trước chiều cao (min-height) nếu lần đầu load -->
        <li class="skeleton"></li>
      }
    </ul>
  `,
})
export class ArticleListComponent {
  store = inject(ArticleListStore);
  constructor() { this.store.load(); }
}

// 2 kẻ phá cuối (không thuộc router — hết clamp vẫn còn drift):
// 1. font swap muộn  → preload font + font-display: optional|block
// 2. lazy media     → aspect-ratio cho mọi placeholder
