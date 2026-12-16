# 7. ScrollOptions trong ViewportScroller (đã hiệu chỉnh — #61002)

> Đính chính: **KHÔNG có `withViewPortScroller({...scrollOffset})`**.
> API đúng là `withInMemoryScrolling(options: InMemoryScrollingOptions)` +
> `ViewportScroller.scrollToPosition/scrollToAnchor(pos, ScrollOptions)` (#61002).

## API đúng

Mục này nêu đúng API v20 thêm vào: các method của `ViewportScroller` giờ nhận thêm `ScrollOptions` (kiểu `behavior`) — không có provider nào tên `withViewPortScroller`.

> 📄 **Code ví dụ:** [`examples/01-api-ung.ts`](examples/01-api-ung.ts)

**Thay đổi đúng:**

| Trước | v20 (#61002) |
|---|---|
| `withInMemoryScrolling({ scrollPositionRestoration, anchorScrolling })` đã có | `ViewportScroller` methods nhận thêm `ScrollOptions` (`behavior`) |

> **Cách đọc bảng này:** bảng 2 ô tách phần "đã có sẵn" (trái) và phần v20 bổ sung (phải) — điểm mới là bạn gọi scroll với `behavior: 'smooth'` per-call, không phải config mới ở provider.

## Tại sao cần feature này?

Mục này nói về các "cơn đau scroll" kinh điển trong SPA — lý do phần ScrollOptions đáng để học.

Vấn đề scroll position trong SPA:

| Vấn đề | Giải thích |
|---|---|
| **Scroll về top** | User scroll xuống → click link → quay lại trang cũ → scroll về top |
| **Anchor scrolling** | Click link có `#section-id` → không scroll đến section đó |
| **Scroll offset** | Header fixed → scroll đến anchor bị che bởi header |
| **Restore position** | User quay lại trang → không nhớ vị trí scroll trước đó |

> **Cách đọc bảng này:** mỗi dòng là một triệu chứng scroll bạn từng gặp; cả bốn đều do cách Angular quản lý scroll position — `ScrollOptions` là thuốc bổ sung cho các ca cần mượt hơn.

Angular 20 giải quyết tất cả bằng `ScrollOptions`. Ví von: giống như tua video về đúng khung cảnh cũ — thay vì bật nhảy về đầu băng, trình phát nhớ chính xác giây bạn đã dừng và tua mượt mà về đó.

> **Tóm gọn 1 câu:** Bốn vấn đề scroll kinh điển của SPA đều đến từ cách Angular quản lý scroll position — v20 bổ sung `ScrollOptions` để xử lý mượt hơn từng lần gọi.

## Ví dụ thực tế

Mục này gom các snippet dùng đúng API — setup, routes có anchor, template, scroll thủ công. Đọc để thấy `ScrollOptions` nối vào đâu.

### 1. Basic Setup (`app.config.ts`) — đúng

> 📄 **Code ví dụ:** [`examples/02-1-basic-setup-app-config-ts-ung.ts`](examples/02-1-basic-setup-app-config-ts-ung.ts)

### 2. Routes với Anchor

> 📄 **Code ví dụ:** [`examples/03-2-routes-voi-anchor.ts`](examples/03-2-routes-voi-anchor.ts)

### 3. Template với Anchor Links

> 📄 **Code ví dụ:** [`examples/04-3-template-voi-anchor-links.html`](examples/04-3-template-voi-anchor-links.html)

### 4. Manual Scroll Control

> 📄 **Code ví dụ:** [`examples/05-4-manual-scroll-control.ts`](examples/05-4-manual-scroll-control.ts)

## Flow chi tiết

Mục này vẽ hai timeline: restore position và anchor scrolling. Đọc để hiểu khi nào Angular lưu/nhớ vị trí scroll.

### Scroll Position Restoration

- Sơ đồ ASCII: Angular lưu scroll position khi rời trang và restore khi user bấm Back.

> 📄 **Sơ đồ:** [`examples/14-flow-scroll-position-restoration.txt`](examples/14-flow-scroll-position-restoration.txt)

### Anchor Scrolling

- Sơ đồ ASCII: click `/home#pricing` — Angular tìm element và scroll tới anchor.

> 📄 **Sơ đồ:** [`examples/15-flow-anchor-scrolling.txt`](examples/15-flow-anchor-scrolling.txt)

## So sánh trước và sau Angular 20

Mục này đặt code `withInMemoryScrolling` cũ cạnh cách gọi `ScrollOptions` mới. Đọc để thấy phần thêm nằm ở chỗ gọi method, không phải provider.

### Trước (đã có `withInMemoryScrolling`)

> 📄 **Code ví dụ:** [`examples/06-truoc-a-co-withinmemoryscrolling.ts`](examples/06-truoc-a-co-withinmemoryscrolling.ts)

### Mới v20 (#61002): `ScrollOptions`

> 📄 **Code ví dụ:** [`examples/07-moi-v20-61002-scrolloptions.ts`](examples/07-moi-v20-61002-scrolloptions.ts)

**Lợi ích:**
- ✅ Scroll position restoration chính xác
- ✅ Anchor scrolling hoạt động
- ✅ Scroll offset linh hoạt
- ✅ Custom config per route
- ✅ Better UX

## Scroll Options đúng (`ScrollBehavior`)

Mục này chốt các giá trị `behavior` hợp lệ khi gọi scroll. Đọc để chọn đúng 'smooth'/'instant'/'auto'.

> 📄 **Code ví dụ:** [`examples/08-scroll-options-ung-scrollbehavior.ts`](examples/08-scroll-options-ung-scrollbehavior.ts)

> **Tóm gọn 1 câu:** `ScrollOptions` nhận `behavior` chuẩn DOM (`smooth` | `instant` | `auto`) — cùng kiểu với `window.scrollTo`.

## Use cases phổ biến

Mục này điểm các trang hợp dùng scroll mượt — landing, docs, e-commerce, dashboard. Đọc để cân nhắc apply.

### 1. Landing Page (đúng API)

> 📄 **Code ví dụ:** [`examples/09-1-landing-page-ung-api.ts`](examples/09-1-landing-page-ung-api.ts)

### 2. Documentation Site

> 📄 **Code ví dụ:** [`examples/10-2-documentation-site.ts`](examples/10-2-documentation-site.ts)

### 3. E-commerce

> 📄 **Code ví dụ:** [`examples/11-3-e-commerce.ts`](examples/11-3-e-commerce.ts)

### 4. Dashboard

> 📄 **Code ví dụ:** [`examples/12-4-dashboard.ts`](examples/12-4-dashboard.ts)

## Best practices

1. **Dùng `withInMemoryScrolling()`** (không phải `withViewPortScroller`)
2. Truyền `ScrollOptions` (`{ behavior }`) per-call cho smooth scroll
3. **Test scroll behavior** trên nhiều devices

> **Tóm gọn 1 câu:** v20 cho `ViewportScroller` truyền `ScrollOptions` (behavior smooth/instant) theo từng lần gọi — scroll giờ mượt như tua video về đúng khung cũ.

## Chạy thử

Mục này hướng dẫn xem scroll position restoration hoạt động. **Lưu ý:** folder này chỉ chứa `examples/` (snippet), **không có `package.json`** — hãy chép code vào một project Angular 20 (bật `withInMemoryScrolling`) rồi chạy.

> 📄 **Script tham khảo (chỉ đúng khi đã có project):** [`examples/13-chay-thu.sh`](examples/13-chay-thu.sh)

- Lệnh chạy: tạo project Angular 20 (bật `withInMemoryScrolling`), chép snippet từ `examples/` vào rồi `ng serve`.

> 📄 **Code ví dụ:** [`examples/16-chay-thu.sh`](examples/16-chay-thu.sh)

> **Tóm gọn 1 câu:** Folder chỉ có `examples/` để đọc-chép — đưa code vào project Angular 20 (kèm `withInMemoryScrolling`) mới thấy scroll restoration chạy.

## Reference URL chính thức

- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0)
- [ScrollOptions for ViewportScroller PR #61002](https://github.com/angular/angular/pull/61002)
- [`ViewportScroller` — Angular API](https://angular.dev/api/common/ViewportScroller)
- [`withInMemoryScrolling` — Angular API](https://angular.dev/api/router/withInMemoryScrolling)
