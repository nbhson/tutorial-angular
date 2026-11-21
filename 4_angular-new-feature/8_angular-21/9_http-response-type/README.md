# 9. HttpResponse / HttpErrorResponse thêm `responseType` (Angular 21)

## Tổng quan

> ⚠️ Đính chính: generic `http.get<T>()` **đã có từ lâu** (không phải feature v21). Feature thật của Angular 21 là `HttpResponse` và `HttpErrorResponse` được bổ sung thuộc tính **`responseType`**, giúp **debug CORS / opaque responses** dễ hơn.

Khi browser chặn response do CORS (opaque response), trước đây developer chỉ thấy status `0` và body `null` mà không biết vì sao. Từ Angular 21, `responseType` cho biết response thuộc loại nào: `basic` | `cors` | `opaque` | `opaqueredirect` | `error` (theo Fetch spec).

Ví von: trước đây bưu điện trả về kiện hàng rỗng kèm dòng chữ "không giao được" — bạn không biết tại sao; giờ kiện hàng có tem lý do rõ ràng: "bị hải quan chặn (opaque)", "giao chéo bưu cục (cors)", hay "đường sập (error)".

> **Tóm gọn 1 câu:** `responseType` là cái tem lý do trên kiện hàng bị trả về — nhìn phát biết response bị chặn vì CORS hay do lỗi mạng, khỏi đoán mò.

## Tại sao cần thay đổi?

Mục này cho thấy sự mù mờ trước đây qua code: cùng một lỗi CORS nhưng giờ có dữ liệu để chẩn đoán.

> 📄 **Code ví dụ:** [`examples/01-tai-sao-can-thay-oi.ts`](examples/01-tai-sao-can-thay-oi.ts)

> 📄 **Code ví dụ:** [`examples/02-tai-sao-can-thay-oi.ts`](examples/02-tai-sao-can-thay-oi.ts)

## Ví dụ chi tiết

Mục này gồm code debug CORS và bảng giải nghĩa từng giá trị `responseType`.

### Component — Debug CORS bằng responseType

> 📄 **Code ví dụ:** [`examples/03-component-debug-cors-bang-responsetype.ts`](examples/03-component-debug-cors-bang-responsetype.ts)

### Các giá trị responseType (theo Fetch spec)

| Giá trị | Ý nghĩa |
|---------|---------|
| `basic` | Cùng origin — response đầy đủ |
| `cors` | Cross-origin hợp lệ (server có ACAO header) |
| `opaque` | Bị chặn — browser giấu body/status vì thiếu CORS header |
| `opaqueredirect` | Redirect tới opaque response |
| `error` | Lỗi mạng (network error) |

> **Cách đọc bảng này:** đây là "từ điển 5 loại tem" — khi debug, đọc giá trị `responseType` của response rồi tra ý nghĩa tại đây; quan trọng nhất là phân biệt `opaque` (bị chặn CORS) với `error` (lỗi mạng thật sự).

> **Tóm gọn 1 câu:** Nắm 5 giá trị `responseType` là đủ chẩn đoán: `opaque` = bị CORS chặn, `error` = mạng hỏng, còn lại là các dạng giao hàng bình thường.

## Best Practices

Mục này là 3 quy tắc debug CORS với `responseType` — nhớ bật `observe: 'response'` thì mới đọc được nó.

1. **Dùng `observe: 'response'`** khi cần debug CORS — mới đọc được `responseType`
2. **Phân biệt `opaque` vs network error** trước khi báo lỗi cho user
3. **`get<T>` generic vẫn dùng như cũ** — không có gì thay đổi ở v21

> **Tóm gọn 1 câu:** Debug CORS: bật `observe: 'response'` để đọc `responseType`, phân biệt `opaque` với lỗi mạng, còn `get<T>` dùng y như cũ.

## Tham khảo

- [Angular 21 — What's New — angular.love](https://angular.love/angular-21-whats-new)
- [Angular 21 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Angular HttpClient Guide](https://angular.dev/guide/http/making-requests)
