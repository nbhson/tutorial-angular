# 1. linkedSignal

## Mô tả

`linkedSignal` là một Signal mới trong Angular 19 — kết hợp giữa `signal` (có thể ghi) và `computed` (reactive). Nó cho phép tạo một **writable signal** tự động reset giá trị khi source signal thay đổi, nhưng vẫn có thể set thủ công. Ví von: giống như con dấu chấp thuận tạm thời — bạn có thể đóng dấu theo ý mình, nhưng đổi hồ sơ nguồn là con dấu tự "xóa" để bạn đóng lại từ đầu.

> **Tóm gọn 1 câu:** `linkedSignal` là signal có thể ghi nhưng tự reset khi source đổi — "con dấu tạm" giữa `signal` và `computed`.

## Vấn đề giải quyết

Mục này nói về khoảng trống mà `linkedSignal` lấp vào. Đọc để hiểu vì sao cần thêm một API khi đã có signal và computed.

Trước Angular 19, nếu bạn muốn một derived value có thể override:
- `computed()` → **read-only**, không thể set thủ công
- `signal()` → **không tự động recompute** khi source thay đổi

`linkedSignal()` là cầu nối hoàn hảo giữa hai khái niệm này.

> **Tóm gọn 1 câu:** `computed` cứng đầu không cho ghi, `signal` lười không tự tính lại — `linkedSignal` là cây cầu nối hai nhược điểm đó.

## Cú pháp

Mục này nói về cách khai báo `linkedSignal`.

> 📄 **Code ví dụ:** [`examples/01-cu-phap.ts`](examples/01-cu-phap.ts)

> `linkedSignal` ra mắt ở v19 dưới dạng **experimental**, trở thành **stable từ v20**.
> `equal` dùng để custom so sánh (tránh re-emit khi giá trị tương đương), `debugName` dùng cho debugging trong DevTools.

## Files trong project

### `src/app/app.component.ts` — Component chính

> 📄 **Code ví dụ:** [`examples/02-src-app-app-component-ts-component-chinh.ts`](examples/02-src-app-app-component-ts-component-chinh.ts)

### `src/app/app.component.html` — Template

> 📄 **Code ví dụ:** [`examples/03-src-app-app-component-html-template.html`](examples/03-src-app-app-component-html-template.html)

## Cách hoạt động chi tiết

Mục này mô tả kịch bản demo từng bước — đọc để thấy khoảnh khắc "auto reset" xảy ra ở bước nào.

```
Bước 1: colorOptions = [Red(1), Green(2), Blue(3)]
         → favoriteColorId = null (chưa chọn)

Bước 2: onFavoriteColorChange(3) → set Blue
         → favoriteColorId = 3

Bước 3: changeColorOptions() → [Red(1), Yellow(4), Orange(5)]
         → Blue(3) không còn trong source
         → computation() → return null (auto reset!)
```

> **Tóm gọn 1 câu:** Giá trị bạn chọn còn "hợp lệ" với source thì giữ, source đổi làm nó mất chỗ đứng thì tự reset — đúng như ví màu ở bước 3.

## So sánh với các API khác

| Feature | signal() | computed() | linkedSignal() |
|---------|----------|------------|----------------|
| Có thể ghi | ✅ | ❌ | ✅ |
| Tự động recompute | ❌ | ✅ | ✅ |
| Track dependency | ❌ | ✅ | ✅ |
| Override thủ công | ✅ | ❌ | ✅ |

> **Cách đọc bảng này:** quét theo cột `linkedSignal()` — đây là cột duy nhất có đủ bốn dấu ✅, minh chứng nó gộp ưu điểm của hai bên còn lại.

> **Tóm gọn 1 câu:** Trong bảng ba cột, chỉ `linkedSignal` được ✅ cả bốn hàng — ghi được, tự recompute, track dependency và override được.

## Khi nào dùng linkedSignal?

Mục này nói về các tình huống thực tế nên chọn `linkedSignal`.

- **Form state** cần reset khi source thay đổi (ví dụ: danh sách item thay đổi → reset selection)
- **Derived state** cần override thủ công
- **UI state** phụ thuộc data nhưng user có thể customize

> Lưu ý version: `linkedSignal` là **experimental trong v19**, **stable từ v20**. API `previous` luôn có dạng `{ source, value }` — đọc `previous.value` (sau khi check `previous` tồn tại), không dùng `previous?.value` như truthy-check cho `0`/`''` vì sẽ bỏ qua giá trị falsy hợp lệ.

> **Tóm gọn 1 câu:** Dùng `linkedSignal` khi state phái sinh vừa cần tự reset theo source, vừa cần người dùng ghi đè tay.

## Reference

- [Angular 19 Release — linkedSignal](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84)
- [What's New in Angular 19](https://angular.love/angular-19-whats-new)
- [linkedSignal API Docs](https://angular.dev/api/core/linkedSignal)