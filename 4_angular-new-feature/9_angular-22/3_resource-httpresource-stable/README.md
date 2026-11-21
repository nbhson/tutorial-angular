# resource() và httpResource() Trở Nên Stable

## Tổng quan

Mục này nói về hai API fetch dữ liệu dựa trên signal chính thức stable. Đọc để biết cách giữ dữ liệu bất đồng bộ ngay trong signal graph thay vì xoay qua lại giữa RxJS.

`resource()` và `httpResource()` trở thành stable trong Angular 22. Chúng giúp bạn giữ việc fetch bất đồng bộ bên trong signal graph thay vì phải chuyển qua lại giữa RxJS cho mỗi request. Ví von: trước đây mỗi lần cần dữ liệu bạn phải "đổi tiền" RxJS ↔ signal, giờ một loại tiền dùng chung khắp nơi.

## Tính năng chính

Mục này tóm tắt 5 điểm khiến resource dùng sướng hơn. Đọc để biết nó tự lo gì cho bạn (re-fetch, trạng thái loading) và lỗi gì đã được vá.

- **API stable**: Không còn cảnh báo experimental
- **Dựa trên signals**: Dữ liệu bất đồng bộ nằm trong signal graph
- **Tự động re-fetch**: Resources tự fetch lại khi dependencies thay đổi
- **Trạng thái loading/error**: Có sẵn `isLoading()`, `hasValue()`, `error()`, `value()`
- **Sửa lỗi subscription**: `rxResource` không còn rò rỉ subscriptions

## Ví dụ Code

### httpResource cơ bản

> 📄 **Code ví dụ:** [`examples/01-httpresource-co-ban.ts`](examples/01-httpresource-co-ban.ts)

### resource() với custom loader

> 📄 **Code ví dụ:** [`examples/02-resource-voi-custom-loader.ts`](examples/02-resource-voi-custom-loader.ts)

### rxResource (dựa trên RxJS)

> 📄 **Code ví dụ:** [`examples/03-rxresource-dua-tren-rxjs.ts`](examples/03-rxresource-dua-tren-rxjs.ts)

### Resource với xử lý lỗi

> 📄 **Code ví dụ:** [`examples/04-resource-voi-xu-ly-loi.ts`](examples/04-resource-voi-xu-ly-loi.ts)

## Tham Chiếu API Resource

| Phương thức | Mô tả |
|--------|-------------|
| `value()` | Trả về giá trị hiện tại |
| `isLoading()` | Trả về `true` khi đang tải |
| `hasValue()` | Trả về `true` nếu có giá trị |
| `error()` | Trả về lỗi nếu có |
| `reload()` | Kích hoạt fetch lại |
| `cancel()` | Hủy params đang chờ |

> **Cách đọc bảng này:** mỗi dòng là một "nút bấm" trên resource — cột Phương thức là tên gọi trong code, cột Mô tả cho biết nút đó làm gì khi bấm.

> **Tóm gọn 1 câu:** Một resource là một gói "tự chạy": `value()`/`isLoading()`/`error()` đọc trạng thái, `reload()`/`cancel()` điều khiển việc fetch.

## Sửa Lỗi trong Angular 22

Mục này liệt kê 2 lỗi được vá ở v22. Đọc để biết app chạy lâu hoặc URL lạ giờ an toàn hơn cỡ nào.

| Sửa lỗi | Mô tả |
|-----|-------------|
| **Rò rỉ subscription** | `rxResource` không còn rò rỉ subscriptions trong các app chạy lâu |
| **URL sanitizer** | Tra cứu sanitizer URL resource giờ không phân biệt hoa thường |

> **Tóm gọn 1 câu:** Hai vá lỗi này dọn phần "rò rỉ ngầm": subscription không còn chảy tràn khi app chạy lâu, và URL lookup khỏi sai vì khác hoa-thường.

## Migration từ v21

Mục này trả lời câu hỏi "đã dùng resource ở v21 thì có phải sửa gì không". Đọc để yên tâm rồi kiểm tra API giống hệt.

Nếu bạn đã dùng resources ở v21, API giống hệt:

> 📄 **Code ví dụ:** [`examples/05-migration-tu-v21.ts`](examples/05-migration-tu-v21.ts)

## Tham khảo
- [Angular 22: Key Features and Changes](https://angular.love/angular-22-key-features-and-changes)
