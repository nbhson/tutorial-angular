# Input Value Transforms

## Tổng quan

Angular **Input Value Transforms** — tính năng cho phép transform input values khi chúng được set thông qua `booleanAttribute`/`numberAttribute` hoặc custom transform functions. Giải quyết bài toán common type mismatch khi sử dụng attribute syntax trong templates. Ví von: khách đưa tiền USD hay VND cô thu ngân cũng đổi ra một loại tiền để sổ sách thống nhất.

> Attribution đúng: `@Input({transform})` có từ v16.1. Trong v17 vẫn là decorator-based. Signal `input()` với `transform` option mới là v17.2 developer preview.

Trước đây, nếu component có `@Input() expanded: boolean`, việc sử dụng `<my-expander expanded/>` sẽ lỗi vì Angular truyền string `"expanded"` thay vì boolean `true`.

> **Tóm gọn 1 câu:** Input transforms tự đổi kiểu giá trị ngay lúc gán — giúp component khỏi nhận dữ liệu "lạc quẻ" từ attribute template.

## Cấu trúc files

```
7_input-value-transforms/
├── src/
│   ├── app/
│   │   ├── app.component.html          # Root template — sử dụng boolean attribute
│   │   ├── app.component.ts            # Root component
│   │   ├── app.component.scss          # Styles
│   │   ├── components/
│   │   │   └── child/
│   │   │       ├── child.component.html    # Child template — hiển thị expanded value
│   │   │       ├── child.component.ts      # Child component — @Input với transform
│   │   │       └── child.component.scss    # Styles
│   │   ├── config/
│   │   │   └── app.config.ts           # App configuration
│   │   └── routes/
│   │       └── app.routes.ts           # Routes
│   ├── main.ts
│   ├── styles.scss
│   └── index.html
├── angular.json
└── package.json
```

## Chi tiết từng file

### `src/app/components/child/child.component.ts` — Component với Input Transform

Đây là file chính demo tính năng Input Value Transforms:

> 📄 **Code ví dụ:** [`examples/01-src-app-components-child-child-component-ts-component.ts`](examples/01-src-app-components-child-child-component-ts-component.ts)

**Giải thích:**
- `booleanAttribute` — Transform tự động: có attribute → `true`, không có → `false`
- `<app-child expanded/>` → `expanded = true` (thay vì lỗi type mismatch)
- `<app-child [expanded]="true"/>` → `expanded = true` (vẫn hoạt động như cũ)
- `<app-child/>` → `expanded = false` (mặc định)

### `src/app/components/child/child.component.html` — Child Template

Hiển thị giá trị expanded:

> 📄 **Code ví dụ:** [`examples/02-src-app-components-child-child-component-html-child.html`](examples/02-src-app-components-child-child-component-html-child.html)

### `src/app/app.component.html` — Root Template

Sử dụng boolean attribute syntax — giờ đã hoạt động đúng:

> 📄 **Code ví dụ:** [`examples/03-src-app-app-component-html-root-template.html`](examples/03-src-app-app-component-html-root-template.html)

**Kết quả:** `expanded = true` (string "expanded" được transform thành boolean `true`)

## How it works

Mục này nói về cơ chế chuyển đổi bên dưới — đọc để hiểu vì sao attribute giờ không còn gây lỗi.

```
Cũ syntax:
  <app-child expanded/>  →  expanded = "expanded" (string)  →  LỖI type mismatch

New syntax với transform:
  <app-child expanded/>  →  expanded = true (boolean)  →  Hoạt động đúng!
  <app-child/>           →  expanded = false (boolean) →  Mặc định
  <app-child [expanded]="true"/> → expanded = true       →  Vẫn OK
```

> **Tóm gọn 1 câu:** Transform đứng giữa template và component như phiên dịch: string `"expanded"` được dịch ra boolean `true` trước khi vào component.

## Built-in Transforms

Mục này giới thiệu hai bộ chuyển đổi có sẵn. Đọc để biết Angular đã lo sẵn những kiểu phổ biến nhất.

### `booleanAttribute`

> 📄 **Code ví dụ:** [`examples/04-booleanattribute.ts`](examples/04-booleanattribute.ts)

> 📄 **Code ví dụ:** [`examples/05-booleanattribute.html`](examples/05-booleanattribute.html)

### `numberAttribute`

> 📄 **Code ví dụ:** [`examples/06-numberattribute.ts`](examples/06-numberattribute.ts)

> 📄 **Code ví dụ:** [`examples/07-numberattribute.html`](examples/07-numberattribute.html)

> Note: chỉ có `booleanAttribute` / `numberAttribute` built-in — không có `stringAttribute`.

> **Tóm gọn 1 câu:** Hai bộ chuyển đổi built-in là `booleanAttribute` (có attribute = true) và `numberAttribute` (string → number).

## Custom Transform Functions

Mục này nói về cách tự viết bộ chuyển đổi khi hai cái built-in không đủ.

> 📄 **Code ví dụ:** [`examples/08-custom-transform-functions.ts`](examples/08-custom-transform-functions.ts)

> 📄 **Code ví dụ:** [`examples/09-custom-transform-functions.html`](examples/09-custom-transform-functions.html)

> **Tóm gọn 1 câu:** Tự viết transform cũng đơn giản: nhận value, trả về value đã đổi kiểu — như tự mời phiên dịch riêng.

## Signal Input với Transform (v17.2+ preview)

Mục này nói về cách dùng transform với signal input mới.

> 📄 **Code ví dụ:** [`examples/10-signal-input-voi-transform-v17-2-preview.ts`](examples/10-signal-input-voi-transform-v17-2-preview.ts)

## So sánh Cũ vs Mới

Mục này đặt hai cách khai báo cạnh nhau để đối chiếu nhanh.

| Cũ Syntax | New Syntax với Transform |
|-----------|--------------------------|
| `@Input() expanded = false;` | `@Input({ transform: booleanAttribute }) expanded = false;` |
| `<expander expanded/>` — LỖI | `<expander expanded/>` — Hoạt động |
| `<expander [expanded]="true"/>` | `<expander [expanded]="true"/>` — Vẫn OK |
| Không thể dùng attribute syntax | Dùng được attribute syntax |

> **Cách đọc bảng này:** mỗi dòng là một tình huống viết template — cột trái là hành vi cũ (dòng nào cũng lộ điểm yếu), cột phải là hành vi khi thêm transform.

> **Tóm gọn 1 câu:** Thêm một option `transform` vào `@Input` là attribute syntax dùng được ngay, trong khi property binding vẫn hoạt động như cũ.

## Lưu ý quan trọng

Mục này gom các quy tắc dùng transforms cần nhớ.

1. **`booleanAttribute`** — Attribute có mặt = `true`, không có = `false`
2. **`numberAttribute`** — Convert string sang number, invalid = default value
3. **Custom transforms** — Nhận value, trả về transformed value
4. **Vẫn tương thích Cũ syntax** — `[expanded]="true"` vẫn hoạt động
5. **Signal input style (v17.2+ preview):** `readonly expanded = input(false, { transform: booleanAttribute });`

> **Tóm gọn 1 câu:** Nhớ ba điều: boolean theo sự hiện diện của attribute, number convert với fallback, và cú pháp cũ vẫn chạy ngon.

## Cách sử dụng

> 📄 **Code ví dụ:** [`examples/11-cach-su-dung.sh`](examples/11-cach-su-dung.sh)

## Tài liệu tham khảo

- [Angular Input Transforms](https://angular.dev/guide/components/inputs#transforming-input-values)
- [GitHub Issue #14761](https://github.com/angular/angular/issues/14761)