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

## Khi nào dùng @let vs khi nào đẩy xuống .ts?

`@let` không phá vỡ quy tắc "logic ở .ts, display ở .html" — nó chỉ là "biến tạm" trong template. Quy tắc vàng: **`@let` cho expression đơn giản, `computed()` cho business logic**.

### 1. Gọi function trong `.html` — chạy lại mỗi lần re-render

Template re-render mỗi khi **bất kỳ signal nào nó đọc thay đổi** (kể cả không liên quan). Mỗi lần re-render, function trong template chạy lại — kể cả khi dependency không đổi:

```html
<!-- ❌ Function thường — chạy MỖI LẦN template re-render -->
<p>{{ getFullName() }}</p>
```

**Cách tránh:** thay function bằng `computed()` trong class — chỉ tính lại khi signal dependency đổi, có cache:

```ts
// ✅ .ts — computed có cache, chỉ tính lại khi firstName/lastName đổi
fullName = computed(() => this.firstName() + ' ' + this.lastName());
```

```html
<!-- ✅ .html — đọc computed, không gọi function -->
<p>{{ fullName() }}</p>
```

`@let` giảm số lần tính **trong một lần render** (expression chỉ tính 1 lần thay vì mỗi chỗ dùng), nhưng **không có cache giữa các lần render** — khi signal đổi, `@let` vẫn tính lại.

### 2. `@let` có thể gán bằng component/expression reference

Cú pháp chuẩn: `@let <variable_name> = <expression>;` — trong đó `<expression>` có thể là **biến template reference** (template ref variable) hoặc expression bất kỳ:

```html
<!-- Gán từ template reference variable -->
@let btn = submitBtn;
@if (btn) {
  <button>{{ btn.label }}</button>
}

<!-- Gán từ pipe async -->
@let user = user$ | async;
<p>{{ user.name }}</p>

<!-- Gán từ signal -->
@let fullName = firstName() + ' ' + lastName();
<p>{{ fullName }}</p>
```

### 3. `@let` KHÔNG phải là nơi để tính toán

`@let` chỉ nên dùng khi expression **đã đủ đơn giản** và bạn chỉ muốn **đặt tên cho nó để dùng lại trong template**.

```html
<!-- ✅ OK — expression đơn giản, đặt tên để dùng lại -->
@let user = user$ | async;
<p>{{ user.name }}</p>
<p>{{ user.email }}</p>

<!-- ❌ KHÔNG OK — đây là business logic, phải đưa xuống .ts -->
@let total = items().reduce((sum, item) => sum + item.price, 0);
```

### 4. Quy tắc phân biệt: display/naming vs business logic

Yếu tố quyết định **không phải độ dài expression** mà là **mục đích**: `@let` cho việc **đặt tên/tái sử dụng trong display**, `computed()` cho **business logic có thể tái sử dụng và test được**.

| Đưa lên `.html` (`@let`) | Đẩy xuống `.ts` (`computed()`) |
|---|---|
| Đặt tên/tái sử dụng giá trị trong display | Logic có thể tái sử dụng ở nhiều nơi |
| Cần test unit | Cần test unit |
| Pipe `async` cần tái sử dụng | Phép tính toán (reduce, map, filter...) |
| Expression thuần display | Logic có điều kiện/phụ thuộc nghiệp vụ |

### 5. Ví dụ cụ thể

```ts
// ✅ .ts — logic ở đây, có test được, có cache
total = computed(() => 
  this.items().reduce((sum, item) => sum + item.price, 0)
);
```

```html
<!-- ✅ .html — chỉ display -->
<p>Total: {{ total() }}</p>
```

### 6. Tóm gọn

> `@let` = "đặt tên cho expression đơn giản trong template"  
> `computed()` = "tính toán logic trong class"

Nếu bạn thấy mình viết `@let` mà phải dùng `reduce`/`map`/`filter`/điều kiện phức tạp → **đó là dấu hiệu bạn nên đưa xuống `.ts`**. Template chỉ nên làm những gì nó giỏi: **hiển thị**.

## Reference

- [Angular @let Template Syntax](https://angular.dev/guide/templates/variables)
- [Angular 19 Release Notes](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84)
- [Template Syntax Guide](https://angular.dev/guide/templates)