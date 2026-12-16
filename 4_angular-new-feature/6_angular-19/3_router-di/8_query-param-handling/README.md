# 8. Default Query Params Handling Strategy

## Mô tả

Angular 19 giới thiệu **default query params handling strategy** — cho phép set mặc định cách xử lý query parameters (preserve, merge, hoặc replace) cho tất cả routes trong `provideRouter()` config. Trước đây, strategy này chỉ có thể set riêng lẻ cho mỗi navigation.

Ví von: trước đây mỗi lần đưa khách lên xe bạn phải dặn riêng tài xế "giữ đồ cũ" hay "dọn hết đồ". Giờ bạn dặn một lần ở tổng đài (`provideRouter()`) — mọi chuyến sau tự động theo đúng quy trình đó.

## Vấn đề giải quyết

Mục này nói về vấn đề lặp đi lặp lại khi set `queryParamsHandling` cho từng lần navigate, và cách gom nó về một chỗ duy nhất.

> 📄 **Code ví dụ:** [`examples/01-van-e-giai-quyet.ts`](examples/01-van-e-giai-quyet.ts)

> 📄 **Code ví dụ:** [`examples/02-van-e-giai-quyet.ts`](examples/02-van-e-giai-quyet.ts)

> **Tóm gọn 1 câu:** `withRouterConfig()` cho bạn đặt "quy trình xử lý query params mặc định" một lần — khỏi lặp lại ở từng navigation.

## Cú pháp

> 📄 **Code ví dụ:** [`examples/03-cu-phap.ts`](examples/03-cu-phap.ts)

## Query Params Handling Options

Mục này giải nghĩa từng strategy một bằng ví dụ URL cụ thể — đọc để biết khi nào dùng preserve, merge hay replace.

### queryParamsHandling: 'preserve'

Giữ nguyên TOÀN BỘ query parameters hiện tại và **bỏ qua `queryParams` mới** truyền vào navigation (params mới bị ignore).

- `preserve`: `/products?page=1&sort=asc` + navigate `/details` với `queryParams: { page: 2 }` → `/details?page=1&sort=asc` (params mới bị bỏ qua).

> 📄 **Sơ đồ:** [`examples/08-vi-du-url-preserve.txt`](examples/08-vi-du-url-preserve.txt)

### queryParamsHandling: 'merge'

Kết hợp params hiện tại với params mới. Nếu trùng tên → giá trị mới ghi đè.

- `merge`: `/products?page=1&sort=asc` + navigate `/details` với `queryParams: { sort: 'desc' }` → `/details?page=1&sort=desc` (param trùng tên ghi đè, param khác giữ).

> 📄 **Sơ đồ:** [`examples/09-vi-du-url-merge.txt`](examples/09-vi-du-url-merge.txt)

### queryParamsHandling: 'replace' (default)

Thay thế hoàn toàn — chỉ giữ params mới truyền vào.

- `replace` (mặc định): `/products?page=1&sort=asc` + navigate `/details` với `queryParams: { page: 2 }` → `/details?page=2` (`sort` bị mất).

> 📄 **Sơ đồ:** [`examples/10-vi-du-url-replace.txt`](examples/10-vi-du-url-replace.txt)

## Files trong project

### `src/app/app.config.ts`

> 📄 **Code ví dụ:** [`examples/04-src-app-app-config-ts.ts`](examples/04-src-app-app-config-ts.ts)

## So sánh chi tiết

| Feature | preserve | merge | replace (default) |
|---------|----------|-------|-------------------|
| Giữ params hiện tại | ✅ | ✅ (trừ trùng tên) | ❌ |
| Thêm params mới | ❌ | ✅ | ✅ |
| Ghi đè params trùng tên | ❌ | ✅ | ✅ |
| Xóa params cũ | ❌ | ❌ | ✅ |

> **Cách đọc bảng này:** mỗi dòng là một hành vi, ba cột là ba strategy; đọc ngang từng dòng để chọn đúng strategy — ví dụ cần "giữ đồ cũ mà vẫn thêm đồ mới" thì chọn `merge`.

## Use Cases phổ biến

### preserve — Pagination filter
> 📄 **Code ví dụ:** [`examples/05-preserve-pagination-filter.ts`](examples/05-preserve-pagination-filter.ts)

### merge — Update sort
> 📄 **Code ví dụ:** [`examples/06-merge-update-sort.ts`](examples/06-merge-update-sort.ts)

### Default config — Most common pattern
> 📄 **Code ví dụ:** [`examples/07-default-config-most-common-pattern.ts`](examples/07-default-config-most-common-pattern.ts)

## Lưu ý

- **Default strategy**: `replace` — Angular mặc định replace, KHÔNG giữ params cũ
- **Override per-navigation**: Vẫn có thể override default bằng cách set `queryParamsHandling` trong navigation options
- **Backward compatible**: Không ảnh hưởng code hiện có — chỉ thêm option mới

> **Tóm gọn 1 câu:** Default là `replace` (mất params cũ — dễ bất ngờ!), nhưng bạn đặt lại mặc định bằng `withRouterConfig()` và vẫn override được từng lần navigate.

## Reference

- [Angular Router Query Params](https://angular.dev/guide/routing/read-route-params)
- [withRouterConfig API](https://angular.dev/api/router/withRouterConfig)
- [Angular 19 Release Notes](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84)
- [Angular 19 — Query Params Handling](https://angular.love/angular-19-whats-new)