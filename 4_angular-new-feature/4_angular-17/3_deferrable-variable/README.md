# Deferrable Views (`@defer`)

## Tổng quan

> Note: folder `3_deferrable-variable` đúng ra nên là `deferrable-views` (theo tên `@defer` / deferrable views) — giữ nguyên tên để tránh break link.

`@defer` là một cú pháp template mới trong Angular 17 cho phép lazy loading các components ngay trong template — một bước tiến lớn so với router-based lazy loading. Thay vì phải lazy load cả một route, bạn có thể defer load từng component cụ thể dựa trên triggers như viewport, interaction, hover, timer... Ví von như nhà hàng: món nhẹ dọn ra ngay, món nấu lâu thì đợi khách gọi mới vào bếp, tránh làm bếp quá tải ngay từ đầu.

> **Tóm gọn 1 câu:** `@defer` cho phép lazy load từng component ngay trong template theo nhiều kiểu trigger — món nặng chỉ vào bếp khi khách gọi.

## Cấu trúc files

```
3_deferrable-variable/
├── src/
│   ├── app/
│   │   ├── app.component.html        # Template demo @defer với custom triggers
│   │   ├── app.component.ts          # Component logic với custom trigger conditions
│   │   ├── app.component.scss        # Styles
│   │   ├── components/
│   │   │   ├── large/
│   │   │   │   ├── large.component.html    # Large component template
│   │   │   │   ├── large.component.ts      # Standalone component
│   │   │   │   └── large.component.scss    # Styles
│   │   │   └── large-2/
│   │   │       ├── large-2.component.html  # Large component 2 template
│   │   │       ├── large-2.component.ts    # Standalone component
│   │   │       └── large-2.component.scss  # Styles
│   │   ├── config/
│   │   │   └── app.config.ts         # App configuration
│   │   └── routes/
│   │       └── app.routes.ts         # Routes
│   ├── main.ts
│   ├── styles.scss
│   └── index.html
├── angular.json
└── package.json
```

## Chi tiết từng file

### `src/app/app.component.ts` — Component Logic

Demonstrates custom trigger cho `@defer` với hai biến boolean kiểm soát prefetch và display:

> 📄 **Code ví dụ:** [`examples/01-src-app-app-component-ts-component-logic.ts`](examples/01-src-app-app-component-ts-component-logic.ts)

**Giải thích:**
- `load` — Khi `true`, Angular bắt đầu prefetch bundle (tải về nhưng chưa render)
- `show` — Khi `true`, component được render vào DOM
- Tách biệt prefetch và display cho phép tải bundle trước khi user cần xem

### `src/app/app.component.html` — Template với Custom Triggers

Sử dụng `@defer` với custom triggers (`when`/`prefetch when`):

> 📄 **Code ví dụ:** [`examples/02-src-app-app-component-html-template-voi-custom.html`](examples/02-src-app-app-component-html-template-voi-custom.html)

**Cách hoạt động:**
1. Click "Trigger Prefetch" → `load = true` → Bundle bắt đầu tải về background
2. Click "Trigger Display" → `show = true` → Component được render
3. Nếu click "Display" trước → prefetch sẽ được trigger ngay lập tức

### `src/app/components/large/large.component.ts` — Lazy Loaded Component

Component được lazy load — chỉ tải khi `@defer` trigger:

> 📄 **Code ví dụ:** [`examples/03-src-app-components-large-large-component-ts-lazy.ts`](examples/03-src-app-components-large-large-component-ts-lazy.ts)

## Built-in Triggers

Mục này nói về các kiểu "còi báo động" có sẵn của `@defer`. Đọc để chọn đúng thời điểm tải component.

### `idle` (mặc định)

> 📄 **Code ví dụ:** [`examples/04-idle-mac-inh.html`](examples/04-idle-mac-inh.html)
Tải khi browser chuyển sang trạng thái idle (đã tải xong tất cả resources).

### `viewport`

> 📄 **Code ví dụ:** [`examples/05-viewport.html`](examples/05-viewport.html)
Tải khi element scroll vào viewport.

### `interaction`

> 📄 **Code ví dụ:** [`examples/06-interaction.html`](examples/06-interaction.html)
Tải khi user click/interact với placeholder element.

### `hover`

> 📄 **Code ví dụ:** [`examples/07-hover.html`](examples/07-hover.html)
Tải khi user hover lên element.

### `timer`

> 📄 **Code ví dụ:** [`examples/08-timer.html`](examples/08-timer.html)
Tải sau khoảng thời gian chỉ định (ms hoặc s).

### `immediate`

> 📄 **Code ví dụ:** [`examples/09-immediate.html`](examples/09-immediate.html)
Tải ngay lập tức, không chờ bất kỳ event nào.

## Prefetching

Tách biệt tải bundle và hiển thị component:

> 📄 **Code ví dụ:** [`examples/10-prefetching.html`](examples/10-prefetching.html)

## Custom Triggers với `when`

> 📄 **Code ví dụ:** [`examples/11-custom-triggers-voi-when.html`](examples/11-custom-triggers-voi-when.html)

> 📄 **Code ví dụ:** [`examples/12-custom-triggers-voi-when.ts`](examples/12-custom-triggers-voi-when.ts)

## Sub-blocks: `@placeholder`, `@loading`, `@error`

> 📄 **Code ví dụ:** [`examples/13-sub-blocks-placeholder-loading-error.html`](examples/13-sub-blocks-placeholder-loading-error.html)

| Sub-block | Mô tả |
|-----------|-------|
| `@placeholder` | Nội dung hiển thị trước khi bundle load (eager loaded) |
| `@loading` | Hiển thị trong khi bundle đang tải (eager loaded) |
| `@error` | Hiển thị khi bundle load thất bại |

> **Cách đọc bảng này:** ba dòng là ba "sân khấu phụ" của `@defer` — trước khi tải, đang tải, và tải hỏng. Mỗi sub-block lo một khoảnh khắc của trải nghiệm người dùng.

Ví von: `@placeholder` là mâm đồ giả đợi món chính, `@loading` là dòng chữ "món đang được chế biến", còn `@error` là lời xin lỗi khi bếp không làm được món đó.

> **Tóm gọn 1 câu:** Ba sub-block `@placeholder`/`@loading`/`@error` lo đủ ba khoảnh khắc: chờ, đang tải, và tải hỏng.

## `@defer` vs `@if`

Mục này nói về ranh giới giữa hai khái niệm dễ nhầm. Đọc để tránh dùng `@defer` như một công tắc bật/tắt.

| Aspect | `@defer` | `@if` |
|--------|----------|-------|
| Mục đích | Lazy load components | Conditional rendering |
| Bundle | Tách thành bundle riêng | Không tách bundle |
| Quay lại | Không thể ẩn sau khi render | Có thể toggle |
| Component type | Chỉ standalone components | Bất kỳ component nào |

> **Cách đọc bảng này:** so từng dòng giữa hai cột — `@defer` lo "khi nào tải", `@if` lo "khi nào hiện". Dòng Quay lại là khác biệt quan trọng nhất.

> **Tóm gọn 1 câu:** `@defer` là "gọi món một lần" (tải xong thì thôi), `@if` là "công tắc" bật tắt được thoải mái — đừng lẫn lộn vai trò.

## Lưu ý quan trọng

Mục này gom các bẫy thường gặp khi dùng `@defer`. Đọc kỹ trước khi đưa vào dự án thật.

- `@defer` chỉ hỗ trợ **standalone components**
- Components trong `@placeholder` và `@loading` vẫn được **eager loaded**
- `@defer` ≠ `@if`: một khi đã render, không thể ẩn lại bằng `@defer`
- Nếu cần ẩn/hiện, kết hợp cả hai (sibling đúng — không lồng `@placeholder` vào trong `@if`):

> 📄 **Code ví dụ:** [`examples/14-luu-y-quan-trong.html`](examples/14-luu-y-quan-trong.html)

- `on viewport` cần `@placeholder` hoặc template ref (`#ref` + `on viewport(ref)`) để làm target quan sát
- `prefetch` chỉ tải bundle (fetch), còn trigger chính mới render — tách biệt fetch/render để tối ưu UX
- Testing: dùng `withDeferBlockBehavior(DeferBlockBehavior.Manual)` trong TestBed để control thủ công

> **Tóm gọn 1 câu:** `@defer` cần standalone, placeholder/loading vẫn eager, không toggle được — kết hợp `@if` đúng cách khi cần ẩn/hiện.

## Cách sử dụng

> 📄 **Code ví dụ:** [`examples/15-cach-su-dung.sh`](examples/15-cach-su-dung.sh)

## Tài liệu tham khảo

- [Angular @defer Guide](https://angular.dev/guide/templates/defer)
- [Angular @defer Deep Dive](https://blog.angular-university.io/angular-defer/)