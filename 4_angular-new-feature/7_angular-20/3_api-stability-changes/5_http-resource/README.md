# 5. httpResource (EXPERIMENTAL trong v20, stable v22 — đã hiệu chỉnh)

> Đính chính: `httpResource()` trong v20 vẫn là **experimental** (stable v22).
> `request` bắt buộc là **reactive function** `() => HttpResourceRequest | undefined`;
> transform response bằng **`parse`** (không phải `map`).
> Xem https://angular.dev/api/common/http/httpResource.

## API đúng (v20 experimental)

Mục này giới thiệu `httpResource()` — phiên bản `resource()` chuyên cho HTTP, cài sẵn trong Angular. Nhớ 2 đính chính: `request` phải là reactive function, transform bằng `parse` chứ không phải `map`.

> 📄 **Code ví dụ:** [`examples/01-api-ung-v20-experimental.ts`](examples/01-api-ung-v20-experimental.ts)

## Tại sao cần feature này?

Mục này so `httpResource()` với `resource()` thuần. Đọc để biết khi nào nên chọn HTTP phiên bản nào.

| `resource()` | `httpResource()` |
|---|---|
| Generic async loader | Tích hợp HttpClient |
| Không có DI | Có DI support |
| Manual fetch | Auto interceptors |
| Không có retry | Built-in retry logic |

> **Cách đọc bảng này:** cột trái là `resource()` thuần (generic), cột phải là `httpResource()` — điểm cộng lớn nhất là tự ăn theo cả hệ sinh thái HttpClient (interceptors, retry) sẵn có.

> **Tóm gọn 1 câu:** `httpResource()` = `resource()` mặc áo HttpClient: được DI, interceptors và retry miễn phí.

## Ví dụ thực tế

Các ví dụ dưới đây đi từ GET, POST, headers tới phần quan trọng nhất: transform response bằng `parse` đúng chuẩn.

### 1. Basic Usage

> 📄 **Code ví dụ:** [`examples/02-1-basic-usage.ts`](examples/02-1-basic-usage.ts)

### 2. POST Request

> 📄 **Code ví dụ:** [`examples/03-2-post-request.ts`](examples/03-2-post-request.ts)

### 3. With Headers

> 📄 **Code ví dụ:** [`examples/04-3-with-headers.ts`](examples/04-3-with-headers.ts)

### 4. Transform Data bằng `parse` (không phải `map()`)

> **Đính chính:** `httpResource()` transform bằng **`parse`** trong request options,
> không phải `map`. `computed()` vẫn dùng được cho derived display values,
> nhưng transform raw response đúng là `parse`.

#### RxJS cũ (`map()`):

> 📄 **Code ví dụ:** [`examples/05-rxjs-cu-map.ts`](examples/05-rxjs-cu-map.ts)

#### httpResource đúng (`parse`):

> 📄 **Code ví dụ:** [`examples/06-httpresource-ung-parse.ts`](examples/06-httpresource-ung-parse.ts)

#### So sánh RxJS `map()` vs `parse` + `computed()`

| | RxJS `map()` | `parse` (httpResource) + `computed()` |
|---|---|---|
| **Khi chạy** | Mỗi lần HTTP response về | `parse`: khi response về; `computed()`: khi signal đổi |
| **Nơi viết** | Trong `.pipe()` | `parse` trong request fn; `computed()` ngoài |

> **Cách đọc bảng này:** hai cột là hai "trường phái" transform dữ liệu — dòng "Khi chạy" cho biết thời điểm transform diễn ra, dòng "Nơi viết" cho biết code đặt ở đâu.

#### Kết luận (đúng)

- **`httpResource()` dùng `parse`** để transform raw response — không phải `map`.
- **Dùng `computed()`** cho derived display values — đây là cách "Angular way".
- Nếu cần transform **trước khi request** (ví dụ: transform URL params), viết logic trong callback của `httpResource()`:

> 📄 **Code ví dụ:** [`examples/07-ket-luan-ung.ts`](examples/07-ket-luan-ung.ts)

> **Tóm gọn 1 câu:** Với `httpResource()`, transform ngay lúc response về dùng `parse`, còn biến tính toán để hiển thị dùng `computed()` — khỏi nhầm với `map()` của thời RxJS.

---

### 5. Combined Signals

Ví dụ này ghép nhiều signals lại — kiểu dữ liệu kết hợp từ nhiều nguồn trở nên tự nhiên với signal system.

> 📄 **Code ví dụ:** [`examples/08-5-combined-signals.ts`](examples/08-5-combined-signals.ts)

## Best practices

Mục này là 5 quy tắc dùng `httpResource()` — vẫn nhớ API còn experimental tới v22.

1. **Dùng `httpResource()`** cho HTTP calls thay manual `HttpClient`
2. **Type-safe** response với generic
3. **Handle errors** với `.error()`
4. **Retry logic** tự động
5. **Cache** qua signal dependency

> **Tóm gọn 1 câu:** `httpResource()` giúp HTTP call thành signal reactive trọn gói — generic type-safe, retry tự động, chỉ cần nhớ `parse` thay `map`.

## Chạy thử

Mục này hướng dẫn kiểm chứng `httpResource()`. **Lưu ý:** folder chỉ chứa `examples/` (snippet), **không có `package.json`** — hãy chép code vào một project Angular 20 để chạy (API còn experimental tới v22).

- Lệnh chạy: tạo project Angular 20, chép snippet từ `examples/` vào rồi `npm install` + `ng serve`.

> 📄 **Code ví dụ:** [`examples/09-chay-thu.sh`](examples/09-chay-thu.sh)

> **Tóm gọn 1 câu:** `httpResource()` vẫn experimental trong v20 — folder chỉ có `examples/` để chép vào project, không chạy `ng serve` trực tiếp.

## Reference URL chính thức

- [`httpResource()` — Angular API](https://angular.dev/api/common/http/httpResource)
- [`resource()` — Angular API](https://angular.dev/api/core/resource)
- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0)
