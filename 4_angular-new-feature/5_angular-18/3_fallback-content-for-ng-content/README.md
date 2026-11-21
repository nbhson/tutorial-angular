# Fallback Content for ng-content

## Tổng quan

Trong Angular 18, `ng-content` được hỗ trợ **fallback content** — nội dung mặc định sẽ hiển thị khi không có content nào được project vào component. Trước đây, nếu không có content được truyền vào, `ng-content` sẽ render rỗng. Giờ đây, bạn có thể đặt default content trực tiếp trong `<ng-content>` tags. Ví von: giống như khung tranh có sẵn bức tranh dự phòng — khách không mang tranh tới thì khung tự hiển thị tranh mặc định, không bao giờ treo một ô trống trơ trọi trên tường.

### Trước Angular 18

> 📄 **Code ví dụ:** [`examples/01-truoc-angular-18.ts`](examples/01-truoc-angular-18.ts)

### Angular 18+

> 📄 **Code ví dụ:** [`examples/02-angular-18.ts`](examples/02-angular-18.ts)

> **Tóm gọn 1 câu:** Fallback content cho `<ng-content>` một "tranh dự phòng" — không ai project content vào thì nó tự hiển thị nội dung mặc định.

## Cấu trúc files

```
3_fallback-content-for-ng-content/
├── src/
│   ├── app/
│   │   ├── app.component.ts              # Root component - demo content projection
│   │   ├── config/
│   │   │   └── app.config.ts             # Application config
│   │   ├── components/
│   │   │   └── fallback.component.ts     # Component với ng-content fallback
│   │   └── router/
│   │       └── app.routes.ts             # Routes
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── angular.json
└── package.json
```

## Chi tiết từng file

### `src/app/components/fallback.component.ts` — Fallback Content Component

Đây là file chính demo tính năng ng-content fallback. Component định nghĩa 4 ng-content slots: header, content, footer, và default content.

> 📄 **Code ví dụ:** [`examples/03-src-app-components-fallback-component-ts-fallback-content.ts`](examples/03-src-app-components-fallback-component-ts-fallback-content.ts)

**Giải thích:**
- `<ng-content select=".header">Default Header</ng-content>` — projection theo class `.header`, nếu không có → hiển thị "Default Header"
- `<ng-content select="#content">Default Content Body</ng-content>` — projection theo id `#content`, nếu không có → hiển thị "Default Content Body"
- `<ng-content select="[data='footer']">Default Footer</ng-content>` — projection theo attribute `[data='footer']`, nếu không có → hiển thị "Default Footer". Chuẩn hóa selector dùng single-quote `data='footer'` cả ở component và nơi sử dụng `<span data='footer'>`
- `<ng-content>Default Content</ng-content>` — slot mặc định (không selector): nếu không có content nào khớp → hiển thị "Default Content"

### `src/app/app.component.ts` — Root Component

Demonstrate how content is projected into FallbackComponent with specific selectors.

> 📄 **Code ví dụ:** [`examples/04-src-app-app-component-ts-root-component.ts`](examples/04-src-app-app-component-ts-root-component.ts)

**Giải thích:**
- `<span class="header">New Header </span>` — được project vào `<ng-content select=".header">`
- `<span id="content">New Content </span>` — được project vào `<ng-content select="#content">`
- `<span data='footer'>New Footer </span>` — được project vào `<ng-content select="[data='footer']">`
- Nếu **bỏ trống** `<app-fallback></app-fallback>` → từng slot hiển thị fallback tương ứng ("Default Header" / "Default Content Body" / "Default Footer" / "Default Content")

### Kết quả render khi truyền rỗng `<app-fallback></app-fallback>`

```
Default Header
Default Content Body
Default Footer
──────────
Default Content
```

### Kết quả render khi truyền đầy đủ content

```
New Header
New Content
New Footer
──────────
```

## Content Projection Patterns trong Angular

Mục này nói về 4 pattern projection từ cơ bản đến nâng cao — đọc theo thứ tự để hiểu bức tranh toàn cảnh.

### 1. Basic Projection (không selector)

> 📄 **Code ví dụ:** [`examples/05-1-basic-projection-khong-selector.html`](examples/05-1-basic-projection-khong-selector.html)

### 2. Selective Projection (với selector)

> 📄 **Code ví dụ:** [`examples/06-2-selective-projection-voi-selector.html`](examples/06-2-selective-projection-voi-selector.html)

### 3. Fallback Content (Angular 18+)

> 📄 **Code ví dụ:** [`examples/07-3-fallback-content-angular-18.html`](examples/07-3-fallback-content-angular-18.html)

### 4. Multi-slot với Fallback

> 📄 **Code ví dụ:** [`examples/08-4-multi-slot-voi-fallback.ts`](examples/08-4-multi-slot-voi-fallback.ts)

## So sánh: Trước vs Sau Angular 18

| Aspect | Trước Angular 18 | Angular 18+ |
|--------|-------------------|-------------|
| Fallback Content | Không hỗ trợ | Hỗ trợ trực tiếp trong `<ng-content>` |
| Empty Projection | Render rỗng | Render fallback content |
| Boilerplate | Cần `*ngIf` hoặc logic thủ công | Không cần extra code |
| Flexibility | Hạn chế | Linh hoạt với conditional content |

> **Cách đọc bảng này:** so từng dòng giữa hai cột — dòng Boilerplate cho thấy lợi ích thực dụng nhất: hết phải viết `*ngIf` tự vệ.

> **Tóm gọn 1 câu:** Từ v18, slot trống tự hiển thị fallback — đỡ phải viết `*ngIf` canh chừng content rỗng.

## Lợi ích

1. **Giảm boilerplate** — Không cần `*ngIf` để kiểm tra content có tồn tại không
2. **Better UX** — Luôn hiển thị nội dung hợp lý cho user
3. **Declarative** — Fallback content được định nghĩa trực tiếp trong template
4. **Composable** — Kết hợp tốt với multi-slot content projection

> **Tóm gọn 1 câu:** Ít code hơn, UI luôn có nội dung hợp lý, và viết ngay trong template — lợi cả bốn đường.

## Caveats (cần biết khi dùng fallback)

Mục này nói về các bẫy ít người nhắc khi dùng fallback content. Đọc kỹ để tránh bug khó hiểu về sau.

1. **Không bọc `<ng-content>` trong `@if` / `@for`**: content projection được match tại compile-time theo slot `select`. Bọc `ng-content` trong control flow sẽ phá vỡ projection — fallback có thể không bao giờ hiện hoặc content bị mất.
2. **Projected content thuộc về parent view**: fallback chỉ là template của *child* component, nhưng content được project vẫn được tạo và bind trong context của *parent*. Đừng mong fallback "thừa kế" state nội bộ của child.
3. **`@if (false)` vẫn tính là "có content"**: nếu nơi sử dụng viết `<app-fallback>@if (false) { ... }</app-fallback>`, Angular vẫn coi như đã project content nên **fallback không hiện** (dù DOM trống) — xem issue angular/angular#62046.
4. **i18n + fallback lỗi**: kết hợp `i18n` với fallback content trong `ng-content` có thể gây lỗi biên dịch/extract — xem issue angular/angular#63065. Workaround: tách fallback ra component con hoặc tránh `i18n` trực tiếp trên fallback text.

> **Tóm gọn 1 câu:** Đừng bọc `ng-content` trong `@if`/`@for`, nhớ content project thuộc parent view, và cẩn thận khi `@if (false)` hay i18n chạm vào fallback.

## Yêu cầu

- Angular 18+
- Node.js 18+

## Tài liệu tham khảo

- [Angular Content Projection Guide](https://angular.dev/guide/components/content-projection)
- [ng-content API](https://angular.dev/api/core/ng-content)