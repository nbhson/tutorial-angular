# Tạo Service: `@Service` và `injectAsync`

## Mục này là gì?

Mục này giới thiệu 2 API mới quanh việc tạo service trong Angular 22 và đính chính luôn những nhầm lẫn phổ biến. Đọc để phân biệt đúng cái nào mới thật (`@Service`, `injectAsync`) và cái nào chỉ là nền cũ (`inject()`).

Angular 22 thêm decorator `@Service` — viết tắt thuận tiện cho `@Injectable({providedIn: 'root'})` — và helper `injectAsync()` để lazy-load service bất đồng bộ. Lưu ý: `inject()` **không phải mới**, đã có từ v14. Ví von: `@Injectable` là form khai báo đầy đủ như điền hồ sơ giấy, còn `@Service` là khai báo qua app — cùng giá trị pháp lý nhưng ít dòng chữ hơn.

> **Tóm gọn 1 câu:** V22 cho bạn `@Service()` thay cho `@Injectable({providedIn:'root'})` và `injectAsync()` để "service nặng chỉ tải khi cần" — còn `inject()` vẫn là đồ cũ từ v14.

## Vấn đề giải quyết

Mục này nói cái gì đau trong code service cũ mà hai API này cắt bớt.

| Đau (cách cũ) | Giải pháp v22 |
|---|---|
| Mỗi service đều lặp `@Injectable({ providedIn: 'root' })` | `@Service()` — mặc định auto-provided |
| Service nặng (PDF, chart engine) bị load theo bundle trang đầu dù ít ai dùng | `injectAsync(() => import('./x'))` — bundler tách chunk, tải khi gọi lần đầu |
| Muốn tải sẵn lúc rảnh phải tự viết `requestIdleCallback` + race handling | Option `{ prefetch: onIdle }` dựng sẵn |

Hậu quả nếu cứ dùng cách cũ: bundle ban đầu phình vì dependency ít dùng, và boilerplate decorator lặp vô ích cả trăm file.

> **Cách đọc bảng này:** mỗi hàng là một nỗi đau — cột giữa nêu triệu chứng, cột phải nêu thuốc của v22.

> **Tóm gọn 1 câu:** `@Service` cắt boilerplate khai báo, `injectAsync` cắt code tay khi lazy-load service — hai bài toán khác nhau, tình cờ ra mắt cùng bản.

## Cú pháp

Mục này trích code thật từ `examples/` của demo.

### `@Service()` thay `@Injectable({providedIn:'root'})`

> 📄 **Code ví dụ:** [`examples/01-service-thay-cho-injectable.ts`](examples/01-service-thay-cho-injectable.ts) (cách cũ) và [`examples/02-service-thay-cho-injectable.ts`](examples/02-service-thay-cho-injectable.ts) (cách mới)

- Cùng một service dùng `HttpClient`: cũ ghi `@Injectable({ providedIn: 'root' })`, v22 chỉ cần `@Service()` — mặc định auto-provided.

Toàn bộ chữ ký API của `@Service`:

- Ba dạng gọi: `@Service()` trần (≡ `@Injectable({providedIn: 'root'})`), `{ autoProvided: false }` để tự quản providers, và kèm `factory` để tùy biến cách tạo instance.

> 📄 **Code ví dụ:** [`examples/06-cac-dang-goi-dich-vu-service.ts`](examples/06-cac-dang-goi-dich-vu-service.ts)

### `injectAsync()` — lazy-load service bất đồng bộ

> 📄 **Code ví dụ:** [`examples/03-injectasync-cho-dependencies-lazy.ts`](examples/03-injectasync-cho-dependencies-lazy.ts)

- `private tracker = injectAsync(() => import('./analytics-tracker').then(m => m.Tracker))` rồi `await this.tracker()` trong method — dynamic import tách chunk, chỉ tải khi gọi.

Chữ ký: `injectAsync<T>(loader: () => Promise<T>, options?): () => Promise<T>` — **trả về HÀM**, không phải Promise.

### Prefetch khi browser idle

> 📄 **Code ví dụ:** [`examples/04-service-voi-nhieu-dependencies-prefetch.ts`](examples/04-service-voi-nhieu-dependencies-prefetch.ts)

- Thêm options `{ prefetch: onIdle() }` vào `injectAsync` — browser rảnh là chunk được tải trước, lần gọi đầu không chờ.

> ℹ️ Guide chính thức viết gọn `{ prefetch: onIdle }` (không ngoặc); muốn chỉnh tham số (ví dụ thời gian chờ tối đa) thì gọi `onIdle(...)`. Demo dùng dạng gọi hàm.

So sánh đầy đủ trước/sau:

> 📄 **Code ví dụ:** [`examples/05-so-sanh-truoc-vs-sau.ts`](examples/05-so-sanh-truoc-vs-sau.ts)

> **Tóm gọn 1 câu:** `@Service()` đặt đầu class, `injectAsync` đặt trong class và luôn nhớ `await this.xxx()` — có cặp ngoặc gọi hàm.

## Flow hoạt động từng bước

Mục này mô tả điều gì xảy ra với chunk của service lazy — đọc để hiểu vì sao cách này giảm bundle ban đầu.

- Bốn bước chunk lazy: boot app không chạy loader (bundler đã tách chunk, UI render nhẹ) → prefetch lúc browser rảnh tải chunk + resolve service qua DI → lần gọi đầu `await this.chartEngine()` trả ngay nếu prefetch xong, chưa thì chờ chunk → các lần sau trả cùng instance singleton, không tải lại.

> 📄 **Kịch bản:** [`examples/07-kich-ban-lifecycle-chunk-injectasync.txt`](examples/07-kich-ban-lifecycle-chunk-injectasync.txt)

> **Tóm gọn 1 câu:** Boot không tải → idle prefetch tải trước → lần gọi đầu chờ nếu chưa prefetch → từ đó dùng singleton như service thường.

## Khi nào dùng?

Mục này chốt phạm vi áp dụng của `@Service` và `injectAsync`. Đọc để biết bao giờ nên chuyển, bao giờ nên ở lại `@Injectable`.

**Nên dùng:**

- Service phụ thuộc thư viện nặng chỉ dùng ở một luồng hiếm (export PDF, chart engine, analytics) → `injectAsync` + `onIdle`
- Service auto-provided mới tinh → `@Service()` cho gọn (CLI `ng generate service` từ v22 cũng sinh `@Service()` sẵn)

**Không cần dùng:**

- Service cần provider đặc biệt (`useClass`/`useValue`/`useFactory` token phức tạp) → ở lại `@Injectable`, vì `@Service` chỉ hỗ trợ `autoProvided`/`factory`
- Service nhỏ, dùng ngay ở màn đầu → `injectAsync` thêm một tầng await vô ích

> **Tóm gọn 1 câu:** Dùng `@Service` cho service root-provided tiêu chuẩn, `injectAsync` cho dependency nặng ít dùng; còn DI nâng cao thì `@Injectable` vẫn là công cụ đúng.

## Lưu ý khi dùng (pitfalls)

1. **Quên dấu `()` khi dùng kết quả**: `injectAsync(...)` cho ra hàm. Sai: `this.tracker.then(…)`. Đúng: `await this.tracker()`.
2. **Service được `injectAsync` nạp phải auto-provided** — khai báo `@Injectable({providedIn:'root'})` hoặc `@Service()`; service không auto-provided không có chỗ để resolve.
3. **`@Service` không có `useClass`/`useValue`**: chỉ `autoProvided` và `factory` — đừng tìm options của `@Injectable` ở đây.
4. **Phím tắt CLI/migration**: muốn đổi hàng loạt `@Injectable({providedIn:'root'})` cũ sang `@Service` thì chạy `ng generate @angular/core:service` (tên schematic đầy đủ `service-migration`) — **migration này có từ v22.1**, không phải v22.0.
5. **Constructor injection không bị cấm** về mặt kỹ thuật (`@Service` chỉ là shorthand), nhưng cả guide lẫn style guide v22 đều dùng `inject()` — và đó cũng là điều `ng g s` sinh ra.

> **Tóm gọn 1 câu:** Nhớ `await tracker()` có ngoặc, service phải auto-provided, muốn migrate hàng loạt thì chờ v22.1 với `ng generate @angular/core:service`.

## Reference

- [Angular v22.0.0 changelog — introduce `@Service` decorator, Add `injectAsync` helper](https://github.com/angular/angular/releases/tag/v22.0.0)
- [@Service API](https://angular.dev/api/core/Service)
- [Lazy loading services — guide](https://angular.dev/guide/di/lazy-loading-services)
- [Injectable to Service migration](https://angular.dev/reference/migrations/injectable-to-service)
- [Angular 22 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v22-c52bb83a4664)
