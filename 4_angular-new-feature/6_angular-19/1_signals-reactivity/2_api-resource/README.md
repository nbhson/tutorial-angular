# 2. Resource API

## Mô tả

`resource()` là API mới trong Angular 19 (Developer Preview) giúp quản lý **async data loading** theo kiểu reactive, thay thế cách dùng `switchMap + httpClient` truyền thống. API này tích hợp liền mạch với Signals.

Ví von dễ hiểu: trước đây bạn phải tự lắp "băng chuyền" từ nhiều phụ kiện RxJS (switchMap, subscribe, các biến loading/error...), còn `resource()` giao thẳng cho Angular một cụm máy đóng gói sẵn — bấm nút là có đủ data, loading, error.

## Vấn đề giải quyết

Mục này so sánh cách "lắp băng chuyền thủ công" trước đây với cụm máy đóng gói sẵn của `resource()`, giúp bạn thấy mình tiết kiệm được bao nhiêu boilerplate.

Trước đây, loading async data trong Angular thường phải:
> 📄 **Code ví dụ:** [`examples/01-van-e-giai-quyet.ts`](examples/01-van-e-giai-quyet.ts)

`resource()` đơn giản hóa:
> 📄 **Code ví dụ:** [`examples/02-van-e-giai-quyet.ts`](examples/02-van-e-giai-quyet.ts)

> **Tóm gọn 1 câu:** `resource()` thay cả đống switchMap/subscribe/loading-flag bằng một API duy nhất, chạy mượt cùng Signals.

## Cú pháp

Mục này giới thiệu cách khai báo `resource()` và những gì bạn nhận lại trong `ResourceRef<T>`.

> 📄 **Code ví dụ:** [`examples/03-cu-phap.ts`](examples/03-cu-phap.ts)

`ResourceRef<T>` cung cấp:
- `.value` — Signal chứa data
- `.status` — Signal `ResourceStatus` (`idle` | `loading` | `reloading` | `resolved` | `error` | `local`)
- `.isLoading` — Signal boolean
- `.error` — Signal chứa error
- `.hasValue()` — kiểm tra đã có giá trị chưa
- `.reload()` — Trigger reload
- `.update()` / `.set()` — Update value locally
- `.id` — định danh instance (hữu ích khi debug nhiều resource)
- `.defaultValue` / `stream` — giá trị mặc định / resource dạng stream (các option mở rộng)

## Files trong project

### `src/app/service/resource.service.ts` — Service chính

> 📄 **Code ví dụ:** [`examples/04-src-app-service-resource-service-ts-service-chinh.ts`](examples/04-src-app-service-resource-service-ts-service-chinh.ts)

### `src/app/app.component.ts` — Component sử dụng

> 📄 **Code ví dụ:** [`examples/05-src-app-app-component-ts-component-su-dung.ts`](examples/05-src-app-app-component-ts-component-su-dung.ts)

## Flow diagram

Mục này vẽ lại toàn bộ vòng đời một lần fetch bằng `resource()` — từ lúc signal thay đổi đến lúc data về.

- Vòng đời một lần fetch bằng `resource()`: `todoId` đổi → loader chạy (fetch) → `isLoading = true` → response về → `todo.value = data` + `isLoading = false`.

> 📄 **Sơ đồ:** [`examples/06-flow-vong-doi-mot-lan-fetch.txt`](examples/06-flow-vong-doi-mot-lan-fetch.txt)

Hãy hình dung `resource()` như một chú bồi bàn: nghe khách gọi món (signal thay đổi) → vào bếp (loader chạy) → đứng cạnh chờ (isLoading) → bưng món ra và hạ tay (value cập nhật, isLoading tắt).

## So sánh với approaches khác

| Feature | RxJS + switchMap | resource() | httpResource() (v20) |
|---------|-----------------|------------|---------------------|
| Reactive | ✅ | ✅ | ✅ |
| Abort signal | Manual | Built-in | Built-in |
| Loading state | Manual tracking | `.isLoading` | `.isLoading` |
| Error handling | subscribe/error | `.error` | `.error` |
| Cache | Manual | reload() | Built-in |
| Boilerplate | Nhiều | Ít | Ít nhất |

> **Cách đọc bảng này:** mỗi dòng là một tiêu chí so sánh (abort, loading, error, cache, boilerplate); đọc ngang từng dòng để thấy `resource()`/`httpResource()` tự lo sẵn những gì bạn phải viết tay với RxJS + switchMap.

## Khi nào dùng resource()?

- **Data fetching** dựa trên reactive inputs (signals)
- **REST API calls** cần automatic refetch
- **Search functionality** cần debounce + abort
- **Dashboard widgets** cần periodic refresh

> **Tóm gọn 1 câu:** Khi data của bạn phụ thuộc signal và cần auto-refetch/abort/loading state — `resource()` là lựa chọn gọn nhất.

## Lưu ý

⚠️ `resource()` đang ở giai đoạn **Developer Preview** trong Angular 19 — API có thể thay đổi ở phiên bản stable.

- Key `request:` chỉ đúng cho **v19**. Từ **v20** đổi thành **`params:`** (`params.request` → `params.params`). Khi đọc guide mới, nhớ map lại tên.
- Đừng quên các member hay bị bỏ sót: `.status`, `.hasValue()`, `.set()`, `.id`, `defaultValue`, `stream`.
- Họ `*Resource`: `resource()` (generic) → `rxResource()` (wrap Observable) → `httpResource()` (wrap HttpClient, stable từ v20).

> **Tóm gọn 1 câu:** `resource()` vẫn là Developer Preview — nhớ đổi `request:` thành `params:` từ v20 và đừng quên các member ít người để ý như `.hasValue()`, `.set()`.

## Reference

- [Angular Resource API Docs](https://angular.dev/guide/signals/resource)
- [resource API](https://angular.dev/api/core/resource)
- [rxResource API](https://angular.dev/api/core/rxjs-interop/rxResource)
- [Angular 19 Release Notes](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84)
- [JSONPlaceholder API](https://jsonplaceholder.typicode.com/) — Mock API used in demo