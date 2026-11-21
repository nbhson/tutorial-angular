# Tạo Service: `@Service` và `injectAsync`

## Tổng quan

Mục này nói về 2 API mới quanh việc tạo service trong Angular 22. Đọc để phân biệt đúng cái nào mới thật (`@Service`, `injectAsync`) và cái nào chỉ là nền cũ (`inject()`).

Angular 22 giới thiệu 2 thứ mới cho services: decorator `@Service` và helper `injectAsync()`. Lưu ý: `inject()` **không phải mới** — đã có từ v14. Điểm mới ở v22 là `@Service` (cách gọn hơn `@Injectable`) và `injectAsync` (inject lazy bất đồng bộ). Ví von: `@Injectable` là form khai báo đầy đủ như điền hồ sơ giấy, còn `@Service` là khai báo qua app — cùng giá trị pháp lý nhưng ít dòng chữ hơn.

## Tính năng chính

Mục này tách 3 điểm cần nhớ: `@Service` mới thế nào, `injectAsync` trả về gì, và `inject()` có từ bao giờ. Đọc để tránh nhầm lẫn phổ biến nhất của feature này.

- **`@Service()` mới (v22, stable)**: Alternative gọn nhẹ cho `@Injectable`. Mặc định `providedIn: 'root'`, chỉ cho phép `inject()` (không cho constructor injection), hỗ trợ duy nhất option `factory`/`autoProvided`
- **`injectAsync()` mới (v22)**: Lazy-load service bất đồng bộ. Trả về `() => Promise<T>` — phải **gọi hàm rồi mới `await`**
- **`inject()` có từ v14**: Không phải API mới v22, chỉ là nền tảng mà `@Service` dựa vào

## Ví dụ Code

### `@Service` thay cho `@Injectable`

> 📄 **Code ví dụ:** [`examples/01-service-thay-cho-injectable.ts`](examples/01-service-thay-cho-injectable.ts)

> 📄 **Code ví dụ:** [`examples/02-service-thay-cho-injectable.ts`](examples/02-service-thay-cho-injectable.ts)

> ℹ️ `@Service` không cho constructor-based injection, chỉ dùng `inject()`. Muốn tự provide (không auto root) thì đặt `autoProvided: false`. Không hỗ trợ `useClass`/`useValue` phức tạp như `@Injectable` — chỉ hỗ trợ `factory` đơn.

### `injectAsync()` cho Dependencies Lazy

> 📄 **Code ví dụ:** [`examples/03-injectasync-cho-dependencies-lazy.ts`](examples/03-injectasync-cho-dependencies-lazy.ts)

> ⚠️ Đính chính: `injectAsync(...)` trả về **hàm** `() => Promise<T>`, không phải `Promise` trực tiếp. Sai: `this.tracker.then(...)`. Đúng: `await this.tracker()`.

### Service với Nhiều Dependencies + Prefetch

> 📄 **Code ví dụ:** [`examples/04-service-voi-nhieu-dependencies-prefetch.ts`](examples/04-service-voi-nhieu-dependencies-prefetch.ts)

### So Sánh: Trước vs Sau

> 📄 **Code ví dụ:** [`examples/05-so-sanh-truoc-vs-sau.ts`](examples/05-so-sanh-truoc-vs-sau.ts)

## Lợi Ích

| Khía cạnh | `@Injectable` + constructor | `@Service` + `inject()` |
|--------|------------|-----------|
| **Boilerplate** | Dài dòng hơn | Ít code hơn, mặc định root |
| **Lazy loading** | Thủ công | `injectAsync()` tích hợp sẵn, có `prefetch` |
| **Type safety** | Hỗ trợ đầy đủ | Hỗ trợ đầy đủ |
| **Lưu ý** | Hỗ trợ `useClass`/`useValue` đầy đủ | Chỉ `factory`, không constructor injection |

> **Cách đọc bảng này:** so sánh theo từng hàng giữa cách cũ (`@Injectable` + constructor) và cách mới (`@Service` + `inject()`) — hàng Lưu ý là chỗ hai cách khác nhau về giới hạn.

> **Tóm gọn 1 câu:** `@Service` + `inject()` đổi boilerplate lấy sự gọn gàng, còn lazy loading thì `injectAsync()` lo sẵn kèm cả `prefetch`.

> ℹ️ Service lazy-load qua `injectAsync` yêu cầu service được auto-provided (`@Injectable({providedIn: 'root'})` hoặc `@Service()`).

## Tham khảo
- [Angular v22 changelog — introduce `@Service` decorator, Add `injectAsync` helper, mark service decorator as stable](https://github.com/angular/angular/releases/tag/v22.0.0)
- [Angular 22 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v22-c52bb83a4664)
