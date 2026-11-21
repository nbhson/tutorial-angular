# 6. Content Projection (⚠️ INVENTED — KHÔNG có `ng-slot`)

> Đính chính toàn file: **KHÔNG có `ng-slot` trong Angular 20**.
> Docs chính thức vẫn là **`ng-content` + fallback** (`<ng-content select="...">`,
> default content qua nhiều `ng-content` / `@if`).
> Mọi ví dụ `<ng-slot name="...">`, `[props]`, `let-item` dưới đây (bản gốc) là **invented**,
> giữ lại chỉ để đối chiếu sai/đúng — KHÔNG dùng trong code thật.

## Cách đúng (vẫn `ng-content`)

Mục này duy nhất phần đúng: content projection trong Angular vẫn dùng `ng-content` với fallback. Đọc phần dưới chỉ để biết nội dung nào là "hàng giả".

> 📄 **Code ví dụ:** [`examples/01-cach-ung-van-ng-content.html`](examples/01-cach-ung-van-ng-content.html)

> **Tóm gọn 1 câu:** Chưa bao giờ có `ng-slot` — content projection chuẩn vẫn là `ng-content` với `select` và fallback content.

## Nội dung gốc (INVENTED — chỉ để đối chiếu, đừng copy)

Phần dưới là "bảo tàng sai lầm": mọi ví dụ `ng-slot` từ đây trở xuống đều là nội dung invented, không tồn tại trong Angular. Giữ nguyên chỉ để đối chiếu sai/đúng — đừng copy vào code thật.

> Từ đây trở xuống là nội dung gốc sai (giữ nguyên để thấy đã invented):

## API mới

> 📄 **Code ví dụ:** [`examples/02-api-moi.html`](examples/02-api-moi.html)

> 📄 **Code ví dụ:** [`examples/03-api-moi.html`](examples/03-api-moi.html)

**Thay đổi so với trước:**

| Trước (`ng-content`) | Sau (`ng-slot`) |
|---|---|
| `<ng-content select="[header]">` | `<ng-slot name="header">` |
| `<ng-content>` | `<ng-slot>` |
| Không có default content | `<ng-slot>Default</ng-slot>` |
| Không có slot props | `<ng-slot [props]="data">` |

## Tại sao cần feature này?

| Vấn đề với `ng-content` | Giải pháp với `ng-slot` |
|---|---|
| Không có default content | Default content trực tiếp |
| Selectors phức tạp | Named slots đơn giản |
| Không có slot props | Props API |
| Không tương thích Web Components | Tương thích `<slot>` |

## Ví dụ thực tế

### 1. Basic Slot

> 📄 **Code ví dụ:** [`examples/04-1-basic-slot.ts`](examples/04-1-basic-slot.ts)

> 📄 **Code ví dụ:** [`examples/05-1-basic-slot.html`](examples/05-1-basic-slot.html)

### 2. Named Slots

> 📄 **Code ví dụ:** [`examples/06-2-named-slots.ts`](examples/06-2-named-slots.ts)

> 📄 **Code ví dụ:** [`examples/07-2-named-slots.html`](examples/07-2-named-slots.html)

### 3. With Slot Props

> 📄 **Code ví dụ:** [`examples/08-3-with-slot-props.ts`](examples/08-3-with-slot-props.ts)

> 📄 **Code ví dụ:** [`examples/09-3-with-slot-props.html`](examples/09-3-with-slot-props.html)

### 4. Layout Component

> 📄 **Code ví dụ:** [`examples/10-4-layout-component.ts`](examples/10-4-layout-component.ts)

> 📄 **Code ví dụ:** [`examples/11-4-layout-component.html`](examples/11-4-layout-component.html)

## Flow chi tiết

```
Parent: <ng-slot name="header">Custom</ng-slot>
        │
        ▼
Child: <ng-slot name="header">Default</ng-slot>
        │
        ▼
Angular check: Parent có slot "header"?
        │
        ├── YES: Render parent content
        │
        └── NO: Render default content
```

## So sánh trước và sau Angular 20

### Trước Angular 20

> 📄 **Code ví dụ:** [`examples/12-truoc-angular-20.html`](examples/12-truoc-angular-20.html)

### Sau Angular 20

> 📄 **Code ví dụ:** [`examples/13-sau-angular-20.html`](examples/13-sau-angular-20.html)

**Lợi ích:**
- ✅ Default content trực tiếp
- ✅ Named slots đơn giản hơn
- ✅ Tương thích Web Components
- ✅ Code rõ ràng hơn
- ✅ Type-safe slot props

## Best practices (đúng — không dùng `ng-slot`)

Mục này chốt lại cách làm chuẩn — chỉ 3 dòng nhưng quan trọng nhất của cả file.

1. **Dùng `ng-content` + fallback** (KHÔNG có `ng-slot`)
2. **Dùng `select="[header]"`** cho named projection
3. ❌ Không dùng `<ng-slot>`, `[props]`, `let-item` — đều invented

> **Tóm gọn 1 câu:** Nếu ai rủ bạn dùng `ng-slot` trong Angular — từ chối khéo: nó chưa từng tồn tại, hãy dùng `ng-content` + fallback như docs chính thức.

## Chạy thử

```bash
cd 4_angular-new-feature/7_angular-20/3_api-stability-changes/6_content-projection-ng-slot
npm install
ng serve