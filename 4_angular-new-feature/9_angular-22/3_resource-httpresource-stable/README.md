# resource() và httpResource() Trở Nên Stable

## resource() là gì?

Mục này giới thiệu nhóm async-signal APIs (`resource()`, `httpResource()`, `rxResource()`) chính thức stable trong Angular 22. Đọc để biết cách giữ dữ liệu bất đồng bộ ngay trong signal graph thay vì xoay qua lại giữa RxJS.

Ba API này tồn tại từ v19 dưới dạng experimental và được Angular liệt kê vào nhóm "Stabilized APIs: Signal Forms, **Asynchronous Signals**, …" của v22 — badge trên trang API là `stable since v22.0`. Chúng bọc một tác vụ async (fetch HTTP, Promise, Observable) thành một object có các **signal trạng thái** (`value()`, `isLoading()`, `error()`…), tự chạy lại khi phụ thuộc đổi. Ví von: trước đây mỗi lần cần dữ liệu bạn phải "đổi tiền" RxJS ↔ signal, giờ một loại tiền dùng chung khắp nơi.

| API | Dành cho | Import từ |
|---|---|---|
| `resource()` | Loader tùy ý (fetch/await, thư viện bất kỳ) | `@angular/core` |
| `httpResource()` | Request HTTP qua `HttpClient` | `@angular/common/http` |
| `rxResource()` | Loader trả về Observable | `@angular/core/rxjs-interop` |

> **Cách đọc bảng này:** chọn theo loại nguồn dữ liệu — Promise/loader tự do dùng `resource`, HTTP thuần dùng `httpResource`, Observable dùng `rxResource`.

> **Tóm gọn 1 câu:** resource = "async task đóng gói thành signal": khai báo params + loader, còn loading/error/value Angular lo hết — và từ v22 bạn dùng chúng production thoải mái.

## Vấn đề giải quyết

Mục này nói về chi phí mà nhóm API này cắt đi so với cách thủ công.

Trước khi có resource, mỗi lần fetch dữ liệu phụ thuộc state là một đặc án riêng:

| Việc phải tự làm (cách cũ) | Có resource() |
|---|---|
| Khai báo `loading`/`error`/`data` signal rồi tự set từng cái | ✅ sinh sẵn |
| Viết `effect()` để re-fetch khi id đổi, tự xử lý race | ✅ params đổi là loader tự chạy |
| Tự hủy request cũ / subscription cũ | ✅ request lỗi thời bị hủy (kèm `abortSignal` cho fetch) |
| Pha trộn RxJS chỉ vì một con HTTP | ✅ giá trị cuối nằm thẳng trong signal graph |

Hậu quả của code cũ: logic loading nằm rải rác, race condition âm thầm (response cũ ghi đè response mới). Resource gom tất cả vào một khai báo khai-triển (declarative).

> **Tóm gọn 1 câu:** Resource xóa ba loại boilerplate — signal trạng thái thủ công, effect re-fetch, và xử lý race/hủy request.

## Cú pháp

Mục này trích code thật từ `examples/` của demo.

### `httpResource()` cơ bản — params là một signal function

> 📄 **Code ví dụ:** [`examples/01-httpresource-co-ban.ts`](examples/01-httpresource-co-ban.ts)

- `user = httpResource<User>(() => \`/api/users/${this.userId()}\`)` — tự động re-fetch mỗi khi signal `userId` thay đổi.
- Template đọc trạng thái như signal thường: `isLoading()` → `hasValue()` → `error()` (cả component lẫn template trong file 01).

### `resource()` với custom loader — khai báo `params` + `loader`

> 📄 **Code ví dụ:** [`examples/02-resource-voi-custom-loader.ts`](examples/02-resource-voi-custom-loader.ts)

- Chỉ hai key: `params: () => ({ authorId: this.authorId() })` và `loader: async ({ params }) => …` — loader trả Promise.

### `rxResource()` — loader trả Observable

> 📄 **Code ví dụ:** [`examples/03-rxresource-dua-tren-rxjs.ts`](examples/03-rxresource-dua-tren-rxjs.ts)

- Cùng khuôn `params`/`loader`, nhưng loader trả thẳng `this.http.get<Product>(…)` (Observable).

> ⚠️ **Đính chính:** key `request:` chỉ đúng cho bản experimental **v19**; từ **v20** renamed thành **`params:`** (loader nhận `{ params }`, không phải `{ request }`). Code cũ v19 phải đổi key khi chạy trên v22.

> **Tóm gọn 1 câu:** Mẫu chung là `{ params: () => …, loader: ({ params, abortSignal }) => … }` — khác nhau mỗi chỗ loader trả Promise, Observable, hay dùng httpResource rút gọn.

## Các member của một resource

Mục này liệt kê nhanh các member trên resource object. Đọc như bảng tra khi viết code.

| Member | Mô tả |
|--------|-------------|
| `value()` | Signal giá trị hiện tại (`undefined`/`defaultValue` khi chưa có) |
| `isLoading()` | Signal `true` khi đang tải |
| `hasValue()` | `true` nếu đã có giá trị |
| `error()` | Signal lỗi nếu có |
| `status()` | Trạng thái tổng hợp: `idle` / `loading` / `resolved` / `local` / `error` |
| `reload()` | Kích hoạt loader chạy lại (trả `true` khi thực sự reload) |
| `set()` / `update()` | Ghi giá trị thủ công (bản writable) |
| `asReadonly()` | Lấy phiên bản chỉ đọc để truyền ra ngoài |
| `destroy()` | Hủy và gỡ resource khỏi hệ thống |
| `snapshot()` | Chụp trạng thái — nền tảng của **resource composition** |

> **Cách đọc bảng này:** mỗi dòng là một "nút bấm" trên resource — cột Member là tên gọi trong code, cột Mô tả cho biết nút đó làm gì; hai hàng cuối (`snapshot`, composition) là điểm mới được nói đến nhiều ở v22.

> **Tóm gọn 1 câu:** Một resource là gói "tự chạy": `value()/isLoading()/error()` để đọc, `reload()/set()` để điều khiển, `snapshot()` để ghép resource với nhau.

## Flow hoạt động từng bước

Mục này mô tả vòng đời request — đọc để hiểu vì sao không còn race condition.

- Vòng đời 5 bước: params chạy lần đầu → loader → response về → params đổi thì request cũ bị hủy và loader chạy lại → lỗi thì `error()` có giá trị; loader nhận `abortSignal` nên request HTTP thật cũng bị hủy theo.

> 📄 **Kịch bản:** [`examples/06-kich-ban-vong-doi-request.txt`](examples/06-kich-ban-vong-doi-request.txt)

Ghép resource nối tiếp (composition) bằng `chain()` — docs `guide/signals/resource` mô tả trong `ResourceParamsContext`:

- `companyResource` dùng `params: ({ chain }) => chain(userResource)?.companyId` — đọc value của resource kia và **tự lan truyền trạng thái**: userResource đang loading thì companyResource chưa chạy loader.

> 📄 **Code ví dụ:** [`examples/07-resource-composition-voi-chain.ts`](examples/07-resource-composition-voi-chain.ts)

`chain(userResource)` đọc value của resource kia và **tự lan truyền trạng thái**: userResource đang loading thì companyResource cũng chưa chạy loader.

> **Tóm gọn 1 câu:** params đổi → request cũ hủy → loader mới chạy → status/value/error là signals; muốn resource-này-đợi-resource-kia thì dùng `chain()` trong `params`.

## Sửa lỗi & cải tiến ở v22 (theo changelog thật)

Mục này liệt kê những gì thực sự thay đổi với resource APIs ở v22. Đọc để biết app chạy lâu hoặc chuỗi request nối tiếp được lợi gì.

| Mục | Changelog |
|-----|-----------|
| Rò rỉ subscription | `prevent rxResource/httpResource from leaking a subscription` — app chạy lâu không còn tích tụ subscription |
| Trạng thái đặc biệt cho params | `add special return statuses for resource params` (`ResourceParamsStatus.IDLE/LOADING` — params ném status để chuyển resource sang idle/loading thay vì lỗi) |
| Composition | Resource snapshot dùng để ghép resource (`chain()` trong docs) |
| Case-insensitive sanitizer lookup | URL resource qua sanitizer không phân biệt hoa thường |

> **Cách đọc bảng này:** cột trái là vấn đề bạn từng gặp, cột phải là dòng changelog tương ứng — dùng để đối chiếu khi review release notes.

> **Tóm gọn 1 câu:** V22 vừa "nhấc cờ" stable vừa vá đúng hai chỗ đau: subscription leak và điều khiển trạng thái từ params.

## Migration từ v21

Mục này trả lời câu hỏi "đã dùng resource ở v21 thì có phải sửa gì không". Đọc để yên tâm rồi kiểm tra API giống hệt.

Nếu bạn đã dùng resources từ v20 trở đi, API giữ nguyên — chỉ mất cảnh báo experimental:

> 📄 **Code ví dụ:** [`examples/05-migration-tu-v21.ts`](examples/05-migration-tu-v21.ts)

- Cùng một dòng `import { httpResource } from '@angular/common/http';` — từ v22 không còn là experimental, code giữ nguyên.

Riêng code từ **v19**: đổi `request:` → `params:` như đã đính chính ở mục Cú pháp.

> **Tóm gọn 1 câu:** Từ v20 lên v22 không phải sửa gì; từ v19 lên thì đổi `request` thành `params`.

## Khi nào dùng?

Mục này chốt tình huống chọn từng API. Đọc nhanh rồi quay về mục Cú pháp khi code.

- **Fetch dữ liệu theo id/search-term reactive** → `httpResource` (HTTP) hoặc `resource` (custom loader)
- **Nối tiếp nhiều request** → composition với `chain()`
- **Nguồn dữ liệu là Observable** → `rxResource`
- Không cần resource khi: dữ liệu tĩnh, hoặc bạn đã có pipeline RxJS phức tạp hợp hơn — đừng đổi vì đổi.

> Lưu ý version liên quan: `debounced()` (helper chống dồn tín hiệu cho signal) xuất hiện cùng đợt async signals nhưng badge vẫn là **experimental since v22.0** — khác với bộ resource đã stable.

> **Tóm gọn 1 câu:** Dùng resource cho mọi luồng "dữ liệu async phụ thuộc state"; nhưng đừng nhầm `debounced` vào nhóm stable — nó vẫn experimental.

## Reference

- [Angular v22.0.0 changelog](https://github.com/angular/angular/releases/tag/v22.0.0)
- [resource API (stable since v22.0)](https://angular.dev/api/core/resource)
- [httpResource API](https://angular.dev/api/common/http/httpResource)
- [Resource guide — chaining, abortSignal, statuses](https://angular.dev/guide/signals/resource)
- [Angular v22 Release — Stabilized APIs](https://angular.dev/events/v22)
- [Angular 22: Key Features and Changes](https://angular.love/angular-22-key-features-and-changes)
