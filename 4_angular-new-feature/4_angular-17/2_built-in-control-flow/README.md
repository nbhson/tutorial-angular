# Built-in Control Flow

## Tổng quan

Angular 17 giới thiệu built-in control flow (`@if`, `@for`, `@switch`) — một cú pháp mới trong template giúp thay thế các structural directives cũ (`*ngIf`, `*ngFor`, `*ngSwitch`). Cú pháp mới gọn hơn, performant hơn, và không cần import thêm directives. Ví von: `*ngIf/*ngFor/*ngSwitch` như ba cái điều khiển rời, còn `@if/@for/@switch` là một remote duy nhất với nút rõ ràng, dễ bấm hơn.

> Note: trong v17 control flow là developer preview. Migration tự động: `ng g @angular/core:control-flow` để chuyển `*ngIf/*ngFor/*ngSwitch` sang `@if/@for/@switch`.

> **Tóm gọn 1 câu:** Control flow mới là "remote đa năng" thay ba điều khiển rời — gọn, nhanh, khỏi import directives.

## Cấu trúc files

```
2_built-in-control-flow/
├── src/
│   ├── app/
│   │   ├── app.component.html                    # Root template
│   │   ├── app.component.ts                      # Root component
│   │   ├── app.component.scss                    # Root styles
│   │   ├── components/
│   │   │   └── condition-statements/
│   │   │       ├── condition-statements.component.html   # Template demo @if, @for
│   │   │       ├── condition-statements.component.ts     # Component logic
│   │   │       └── condition-statements.component.scss   # Styles
│   │   ├── config/
│   │   │   └── app.config.ts                     # App configuration
│   │   └── routes/
│   │       └── app.routes.ts                     # Routes
│   ├── main.ts
│   ├── styles.scss
│   └── index.html
├── angular.json
└── package.json
```

## Chi tiết từng file

### `src/app/components/condition-statements/condition-statements.component.ts` — Component Logic

Component demo minh họa cách sử dụng `@if`, `@for` với dữ liệu mẫu:

> 📄 **Code ví dụ:** [`examples/01-src-app-components-condition-statements-condition-statements-component.ts`](examples/01-src-app-components-condition-statements-condition-statements-component.ts)

### `src/app/components/condition-statements/condition-statements.component.html` — Template Demo

Minh họa `@if/@else if/@else`, `@if` với alias (`as`), và `@for/@empty`:

> 📄 **Code ví dụ:** [`examples/02-src-app-components-condition-statements-condition-statements-component.html`](examples/02-src-app-components-condition-statements-condition-statements-component.html)

## Chi tiết từng control flow

Mục này nói về từng cấu trúc điều khiển một — đọc để biết cú pháp chính xác của `@if`, `@for`, `@switch`.

### `@if` / `@else if` / `@else`

Thay thế cho `*ngIf`, hỗ trợ điều kiện phức tạp và inline `@else`:

> 📄 **Code ví dụ:** [`examples/03-if-else-if-else.html`](examples/03-if-else-if-else.html)

**Aliasing — lưu kết quả condition:**

> 📄 **Code ví dụ:** [`examples/04-if-else-if-else.html`](examples/04-if-else-if-else.html)

### `@for` với `track`

Thay thế cho `*ngFor`, bắt buộc phải có `track` expression:

> 📄 **Code ví dụ:** [`examples/05-for-voi-track.html`](examples/05-for-voi-track.html)

> `track` là bắt buộc. Nếu collection là primitives và không có id, dùng `track $index` (default fallback). Hãy hình dung mỗi phần tử được đeo một thẻ tên: khi danh sách thay đổi, Angular đọc thẻ tên để biết ai là ai, không vẽ nhầm người.

**Contextual variables có sẵn trong `@for`:**

| Variable | Meaning |
|----------|---------|
| `$count` | Số lượng items |
| `$index` | Index hiện tại |
| `$first` | Có phải phần tử đầu tiên |
| `$last` | Có phải phần tử cuối |
| `$even` | Index có chẵn không |
| `$odd` | Index có lẻ không |

> **Cách đọc bảng này:** cột Variable là biến bạn dùng trực tiếp trong template của `@for`, cột Meaning giải nghĩa biến đó ứng với gì.

> 📄 **Code ví dụ:** [`examples/06-for-voi-track.html`](examples/06-for-voi-track.html)

### `@switch`

Thay thế cho `ngSwitch`, gọn hơn nhiều:

> 📄 **Code ví dụ:** [`examples/07-switch.html`](examples/07-switch.html)

## So sánh Cũ vs Mới Syntax

Mục này đặt cú pháp cũ và mới cạnh nhau để bạn đối chiếu nhanh khi migrate.

| Cũ Syntax | New Syntax | Ưu điểm |
|-----------|------------|----------|
| `*ngIf="condition"` | `@if (condition) { }` | Không cần import NgIf |
| `*ngFor="let item of items"` | `@for (item of items; track item.id) { }` | Track được yêu cầu, contextual variables |
| `[ngSwitch]` + `*ngSwitchCase` | `@switch` + `@case` | Không cần import NgSwitch |
| `*ngIf; else elseBlock` | `@else { }` | Không cần `<ng-template>` |

> **Cách đọc bảng này:** mỗi dòng là một cặp dịch trực tiếp từ cú pháp cũ sang mới — cột Ưu điểm cho biết được gì thêm khi đổi.

> **Tóm gọn 1 câu:** Bảng trên là "từ điển dịch" ngIf/ngFor/ngSwitch sang `@if/@for/@switch` — đổi xong khỏi import directive và template sạch hơn.

## Tại sao tốt hơn?

Mục này chốt lại lý do nên migrate sang cú pháp mới.

1. **Không cần import directives** — `@if`, `@for`, `@switch` là built-in syntax
2. **Angular compiler optimizes better** — Built-in syntax cho phép Angular tối ưu hóa tốt hơn
3. **`track` trong `@for`** — Giúp Angular maintain DOM-node relationship efficiently
4. **Contextual variables** — `$index`, `$first`, `$last`, `$even`, `$odd`, `$count` có sẵn
5. **`@empty` block** — Xử lý empty state trực tiếp trong template

> **Tóm gọn 1 câu:** Nên migrate vì template gọn hơn, compiler tối ưu tốt hơn, và `track` giúp Angular nhớ đúng từng phần tử trong list.

## Cách sử dụng

> 📄 **Code ví dụ:** [`examples/08-cach-su-dung.sh`](examples/08-cach-su-dung.sh)

## Tài liệu tham khảo

- [Angular Control Flow Guide](https://angular.dev/guide/templates/control-flow)
- [Introducing Angular v17](https://blog.angular.dev/introducing-angular-v17-4d7033312e4b)