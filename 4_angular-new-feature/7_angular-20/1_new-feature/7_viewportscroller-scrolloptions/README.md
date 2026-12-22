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

### Mặc định vs có config: page 1 scroll xuống y=800, rồi forward/back?

Hai bối cảnh: **không config** (`scrollPositionRestoration: 'disabled'`) — Angular không can thiệp, mặc browser, mà browser không hiểu SPA (DOM sau navigation render bất đồng bộ). **Có `enabled`** — router gọi `history.scrollRestoration = 'manual'` (tắt native restore — hết race) và tự cất vị trí scroll theo từng history entry:

| Hành động | Không config | Có `enabled` | Tại sao (chế độ config) |
|---|---|---|---|
| **Forward sang page dài** | giữ nguyên y=800 ❌ | về [0,0] ✅ | `enabled` = forward luôn scroll lên top (có fragment thì tới anchor) |
| **Forward sang page ngắn** | clamp về cuối document ❌ | về [0,0] ✅ | target là 0 nên clamp hết đất phá |
| **Back, DOM render kịp** | ✅ có khi đúng — native restore hên xui | ✅ deterministic | router tự canh timing: chờ NavigationEnd + change detection xong mới `scrollToPosition` (v20/#60086 siết timing chuẩn hơn) |
| **Back, route lazy** (`loadComponent`) | ❌ thường về top | ✅ đúng vị trí | chunk loading nằm *trong* navigation — navigation chưa xong thì chưa scroll |
| **Back, component gọi API async** | ❌ về top hoặc sai | ❌ **vẫn vỡ** | navigation kết thúc lúc shell render xong, nhưng shell chưa data thì trang vẫn cụt → clamp/drift |

> **Cách đọc bảng này:** hai dòng forward là bug "mở trang giữa trang" huyền thoại; docs Angular cảnh báo native restore khi back "**might** work because the browser did it, not because Angular Router was configured to do so" — chưa `enabled` là đang cờ bạc với race timing. Và chú ý hai dòng chót: **lazy route** (config cứu được — router biết navigation chưa xong) khác **async data trong component** (vẫn vỡ — router không có cách nào biết bạn còn `http.get()` đang treo; xem mục "Đảm bảo 100%" dưới).

> **Tóm gọn 1 câu:** config biến kết quả từ bất định thành hợp đồng deterministic, nhưng mỗi cú scroll vẫn nhảy tức thì — router không cho truyền `behavior`; muốn smooth cú restore thì phải tự viết custom scroll, và đó là lúc `ScrollOptions` v20 tham chiến.

`withInMemoryScrolling` (v6.1) biến các dòng "bất định" trên thành hợp đồng rõ ràng; 7 năm sau, Angular 20 bổ sung `ScrollOptions` cho phần "cuộn mượt đến đâu" khi bạn tự cầm `ViewportScroller`. Ví von: giống như tua video về đúng khung cảnh cũ — thay vì bật nhảy về đầu băng, trình phát nhớ chính xác giây bạn đã dừng và tua mượt mà về đó.

> **Tóm gọn 1 câu:** Bốn vấn đề scroll kinh điển của SPA là việc của `withInMemoryScrolling` (v6.1) — việc của `ScrollOptions` (v20) chỉ gói gọn ở chỗ: khi bạn *tự* cầm `ViewportScroller`, bạn nói được "hãy cuộn mượt".

## Đảm bảo 100% đúng vị trí khi back — 3 chiến lược

Mục này trả lời câu hỏi khó nhất: page nhiều section gọi API thì restore sao chắc ăn. Đọc để chọn chiến lược theo loại trang.

Bản chất: `position = f(layout)`, mà `layout = f(data)` — trang chưa có data thì **không tồn tại** chiều cao đó, không API nào ép được. Nên "100%" chỉ đạt bằng một trong hai cách: làm trang **giống hệt** lúc rời đi, hoặc **bỏ đo bằng pixel**.

### Chiến lược 1 — Bất biến layout: cache data để frame đầu đã đủ DOM

Store giữ data ở cấp route/app; back về component tạo lại nhưng **không fetch lại** → `@if (items())` render đủ chiều cao ngay change detection đầu tiên → `scrollPositionRestoration: 'enabled'` đáp trúng vị trí, không còn cửa sổ "trang cụt" để clamp (timing #60086 của v20 scroll ngay sau CD càng khít).

> 📄 **Code ví dụ:** [`examples/17-chien-luoc-1-cache-data.ts`](examples/17-chien-luoc-1-cache-data.ts)

Hai kẻ phá cuối cần thắt: ảnh phải khai `aspect-ratio`/`width+height` (không có → page cao thêm sau restore = drift), font phải preload + `font-display: optional|block` (font swap muộn đổi chiều cao text — nguồn drift ẩn phổ biến nhất).

### Chiến lược 2 — Đổi đơn vị đo: neo **element**, không neo pixel

Lúc rời trang, lưu id phần tử đang nhìn (IntersectionObserver); khi back và data đã xong, `scrollToAnchor(id, { behavior: 'smooth', block: 'center' })`. Trang có dài/cụt khác trước cũng mặc kệ — user đáp đúng chỗ đọc dở. **Đây là điểm hẹn giữa bài học**: `scrollToAnchor` nhận `ScrollOptions` chính là thứ v20 (#61002) mở khóa cho pattern này, SSR-safe.

> 📄 **Code ví dụ:** [`examples/18-chien-luoc-2-anchor-neo-element.ts`](examples/18-chien-luoc-2-anchor-neo-element.ts)

### Chiến lược 3 — Khỏi cần "đúng": giữ nguyên component hoặc virtual scroll

- `RouteReuseStrategy`: giữ instance sống — nhưng bẫy: element bị detach khỏi document **mất scrollTop**, vẫn phải save/restore thủ công; bù lại form/state y nguyên.
- **Virtual scroll**: trạng thái là **index item**, không phải pixel — restore index luôn chính xác. Đây là lý do grid lớn (xem lesson `3_performance-optimization/24-table-virtual-scroll`) không bao giờ đau chuyện này.

### Bảng chốt

| Muốn gì | Cách | Mức đảm bảo |
|---|---|---|
| Đúng **pixel**, code đơn giản | Cache data + `enabled` + aspect-ratio/preload font | thực tế 100% |
| Đúng **nội dung** khi trang có thể đổi kích thước | Neo anchor element + `scrollToAnchor(id, {smooth})` (v20) | 100% theo nghĩa user |
| List dài vô hạn | Virtual scroll + restore index | 100% |

> **Cách đọc bảng này:** không cách nào ép DOM chưa tồn tại có chiều cao tương lai — chỉ có thể làm nó **tồn tại y hệt** (cột 1) hoặc **đo bằng thứ không đổi** (cột 2–3: element, index).

> **Tóm gọn 1 câu:** "Back đúng vị trí" không phải bài toán scroll — là bài toán **layout lúc restore phải giống layout lúc rời đi**; `ScrollOptions` v20 giúp cú sửa sai mượt, còn bất biến nằm ở cache data hoặc đổi đơn vị đo sang element/index.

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
