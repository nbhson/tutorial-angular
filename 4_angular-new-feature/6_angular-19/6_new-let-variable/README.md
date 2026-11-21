# 6. `@let` Template Variable Syntax

## Mô tả

`@let` là syntax mới trong Angular templates để **khai báo biến cục bộ** trực tiếp trong template. Tính năng này được giới thiệu ở Angular 18.1 và trở nên **stable** từ Angular 19.

Ví von: trước đây muốn "đặt tên cho một kết quả" trong template, bạn phải vòng qua cửa sau (getter trong class, `*ngIf as`...). `@let` cho bạn đặt tên ngay tại chỗ — như ghi chú sticky dán ngay trên bản vẽ, ai đi ngang cũng đọc được.

## Vấn đề giải quyết

Mục này kể lại ba "đường vòng" người dùng phải đi trước khi có `@let`, để bạn thấy được gì khi không còn phải đi vòng nữa.

Trước đây, để tái sử dụng giá trị trong template, developers phải:
- Dùng `*ngIf="expr as variable"` (verbose)
- Tạo getter property trong component class
- Dùng `ng-container` phức tạp

> 📄 **Code ví dụ:** [`examples/01-van-e-giai-quyet.ts`](examples/01-van-e-giai-quyet.ts)

> 📄 **Code ví dụ:** [`examples/02-van-e-giai-quyet.html`](examples/02-van-e-giai-quyet.html)

> 📄 **Code ví dụ:** [`examples/03-van-e-giai-quyet.html`](examples/03-van-e-giai-quyet.html)

> **Tóm gọn 1 câu:** `@let` thay ba cách vòng vèo cũ (ngIf-as, getter, ng-container) bằng một dòng khai báo ngay trong template.

## Cú pháp

> 📄 **Code ví dụ:** [`examples/04-cu-phap.html`](examples/04-cu-phap.html)

## Files trong project

### `src/app/app.component.ts` — Component minh họa

> 📄 **Code ví dụ:** [`examples/05-src-app-app-component-ts-component-minh-hoa.ts`](examples/05-src-app-app-component-ts-component-minh-hoa.ts)

## Đặc điểm quan trọng

| Đặc điểm | Mô tả |
|-----------|-------|
| **Read-only** | Không thể gán lại giá trị sau khi khai báo |
| **Scoped** | Chỉ accessible trong template hiện tại và descendants |
| **Immutable** | Không thay đổi được giá trị |
| **Lazy evaluation** | Chỉ evaluate khi needed |
| **Type inference** | Angular tự infer type từ expression |

> **Cách đọc bảng này:** mỗi dòng là một "tính cách" của biến `@let`; hai dòng đầu (Read-only, Scoped) là quy tắc bạn gặp thường nhất khi viết template.

> **Tóm gọn 1 câu:** Biến `@let` giống ghi chú sticky: dán một chỗ, chỉ đọc được, không sửa nổi — nhưng Angular tự biết kiểu dữ liệu và chỉ tính khi cần.

## So sánh với approaches khác

> 📄 **Code ví dụ:** [`examples/06-so-sanh-voi-approaches-khac.html`](examples/06-so-sanh-voi-approaches-khac.html)

## Use Cases phổ biến

Mục này liệt kê các tình huống thực tế mà `@let` phát huy tác dụng nhất — mỗi use case kèm một code ví dụ riêng.

### Async data trong loop
> 📄 **Code ví dụ:** [`examples/07-async-data-trong-loop.html`](examples/07-async-data-trong-loop.html)

### Derived values
> 📄 **Code ví dụ:** [`examples/08-derived-values.html`](examples/08-derived-values.html)

### Template reference variables
> 📄 **Code ví dụ:** [`examples/09-template-reference-variables.html`](examples/09-template-reference-variables.html)

## Khi nào dùng @let?

- **Async pipe** — tái sử dụng giá trị async mà không cần subscribe
- **Complex expressions** — tránh repeat expression nhiều lần
- **Conditional templates** — kết hợp `@if` / `@for`
- **Performance** — tránh evaluate expression nhiều lần

> Lưu ý v19: `standalone: true` là default từ v19 cho component/directive/pipe mới tạo (xem [Angular 19 Release Blog](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84)). Demo trên vẫn ghi `standalone: true` explicit để tương thích ngược, nhưng với project v19+ bạn có thể bỏ field này.

> **Tóm gọn 1 câu:** `@let` là "biến cục bộ của template" — dùng cho async pipe, expression dài, và kết hợp với `@if`/`@for` để template sạch hơn hẳn.

## Reference

- [Angular @let Template Syntax](https://angular.dev/guide/templates/variables)
- [Angular 19 Release Notes](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84)
- [Template Syntax Guide](https://angular.dev/guide/templates)