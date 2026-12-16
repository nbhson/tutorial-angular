# Angular 17 New Features

Tổng hợp các feature mới trong Angular 17. Mỗi folder chứa một demo project minh họa cho feature cụ thể.

> Note đặt tên folder (giữ nguyên để tránh break link): `1_hydration` thiếu chữ `d` (đúng là `hydration`), `3_deferrable-variable` đúng ra nên là `deferrable-views` (theo tên `@defer` / deferrable views).

## Tổng quan theo nhóm

### I. Rendering & Control Flow

Mục này nói về cách Angular 17 vẽ giao diện và điều khiển hiện/ẩn/lặp trong template. Đây là nhóm thay đổi lớn nhất của v17, nên đọc trước.

Angular 17 đại cải thiện rendering và introduces built-in control flow — một bước ngoặt lớn trong cách viết template:

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [Hydration](1_hydration/) | Full non-destructive hydration stable cho SSR apps, cải thiện LCP 40-50% |
| 2 | [Built-in Control Flow](2_built-in-control-flow/) | `@if`, `@for`, `@switch` thay thế `*ngIf`, `*ngFor`, `*ngSwitch` |
| 3 | [Deferrable Views](3_deferrable-variable/) | `@defer` loading components on-demand với nhiều triggers |

> **Cách đọc bảng này:** cột `#` trùng số thứ tự ở mục "Chi tiết từng feature", cột Feature là link tới demo project, cột Mô tả tóm tắt feature đó làm gì.

> **Tóm gọn 1 câu:** Nhóm này gồm 3 trụ cột của v17: hydration stable, control flow mới, và `@defer` để lazy load ngay trong template.

### II. Lifecycle & Performance

| # | Feature | Mô tả |
|---|---------|-------|
| 4 | [`afterRender` / `afterNextRender`](4_afterRender-afterNextRender/) | Lifecycle hooks mới cho DOM access sau render |
| 5 | [Vite & esBuild Default](5_vite-and-esbuild-the-default-for-new-projects/) | Build system mới mặc định, nhanh hơn 67-87% |
| 6 | [Experimental View Transitions](6_experimental-view-transitions-support/) | Page transition animations dùng View Transitions API |

> **Cách đọc bảng này:** mỗi dòng là một feature về hiệu năng; Feature trỏ tới demo project, Mô tả cho biết nó giải quyết việc gì.

> **Tóm gọn 1 câu:** Nhóm này cho bạn hooks đụng DOM đúng lúc, build nhanh hơn, và hiệu ứng chuyển trang.

### III. Templates & Styling

| # | Feature | Mô tả |
|---|---------|-------|
| 7 | [Input Value Transforms](7_input-value-transforms/) | Transform input values khi set với `booleanAttribute` |
| 8 | [Style & styleUrls as Strings](8_style-and styleUrls-as-strings/) | `styleUrl` (string) thay vì `styleUrls` (array) |

> **Cách đọc bảng này:** hai dòng là hai tính năng dọn dẹp cú pháp template; Feature trỏ tới demo, Mô tả nêu thay đổi chính.

> **Tóm gọn 1 câu:** Nhóm này giúp khai báo input và style trong component gọn gàng, ít code rườm rà hơn.

---

## Chi tiết từng feature

### 1. Hydration

Hydration là gì? Hãy tưởng tượng server đã bày sẵn bàn ăn. Client không nấu lại từ đầu mà chỉ "nhận bếp": giữ nguyên món đã dọn, chỉ gắn nút bấm để khách tương tác. Đó chính là hydration — Angular tái sử dụng DOM đã render trên server thay vì render lại từ đầu trên client. Angular 17 đưa full non-destructive hydration lên stable, cải thiện LCP khoảng 40-50% so với re-render (theo blog v17). Đây là bản full, không phải incremental hydration.

> Note version: `withEventReplay()` là v18+, incremental hydration (`@defer` hydration triggers) là v19 developer preview. Trong v17 chỉ dùng `provideClientHydration()` thuần.

> 📄 **Code ví dụ:** [`examples/01-1-hydration.ts`](examples/01-1-hydration.ts)

> 📄 **Code ví dụ:** [`examples/02-1-hydration.ts`](examples/02-1-hydration.ts)

**Lợi ích:**
- Giảm đáng kể thời gian TTI (Time to Interactive)
- Tránh flickering khi client tiếp quản DOM từ server
- Constraints: dùng `ngSkipHydration` cho block không hydrate được, kết hợp `withHttpTransferCacheOptions` / transfer cache để tránh refetch

Tham khảo: https://angular.dev/guide/hydration, https://angular.dev/guide/incremental-hydration, https://angular.dev/api/platform-browser/provideClientHydration

> **Tóm gọn 1 câu:** Hydration giúp client "nhận bếp" từ server thay vì nấu lại từ đầu, giúp trang SSR hiển thị tương tác nhanh hơn 40-50%.

---

### 2. Built-in Control Flow (`@if`, `@for`, `@switch`)

Angular 17 giới thiệu cú pháp control flow mới trong template (developer preview trong v17), gọn hơn và performant hơn so với structural directives cũ. Hãy nghĩ thế này: `*ngIf/*ngFor/*ngSwitch` như ba cái điều khiển rời, còn `@if/@for/@switch` là một remote duy nhất với nút rõ ràng, dễ bấm hơn.

> Migration tự động: `ng g @angular/core:control-flow` để chuyển `*ngIf/*ngFor/*ngSwitch` sang `@if/@for/@switch`.

#### `@if` / `@else if` / `@else`

> 📄 **Code ví dụ:** [`examples/03-if-else-if-else.html`](examples/03-if-else-if-else.html)

**Aliasing — lưu kết quả condition:**

> 📄 **Code ví dụ:** [`examples/04-if-else-if-else.html`](examples/04-if-else-if-else.html)

#### `@for` với `track`

> `track` là bắt buộc. Hãy hình dung mỗi phần tử được đeo một thẻ tên. Khi danh sách thay đổi, Angular đọc thẻ tên để biết ai là ai, không vẽ nhầm người. Nếu collection là primitives và không có id, dùng `track $index` (default fallback).

> 📄 **Code ví dụ:** [`examples/05-for-voi-track.html`](examples/05-for-voi-track.html)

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

#### `@switch`

> 📄 **Code ví dụ:** [`examples/07-switch.html`](examples/07-switch.html)

**Tại sao tốt hơn?**
- Không cần import `NgIf`, `NgFor`, `NgSwitch`
- Angular compiler optimizes better với built-in syntax
- `track` trong `@for` giúp Angular maintain DOM-node relationship efficiently

> **Tóm gọn 1 câu:** Control flow mới giúp template gọn, nhanh hơn và khỏi import directives, nhờ `track` Angular còn nhớ đúng từng phần tử trong list.

---

### 3. Deferrable Views (`@defer`)

`@defer` cho phép lazy loading các components ngay trong template — một bước tiến lớn so với router-based lazy loading. Hãy ví von như nhà hàng: món nhẹ dọn ra ngay, món nấu lâu thì đợi khách gọi mới vào bếp, tránh làm bếp quá tải ngay từ đầu.

#### Cơ bản

> 📄 **Code ví dụ:** [`examples/08-co-ban.html`](examples/08-co-ban.html)

Angular sẽ tự động tách `<app-large />` thành bundle riêng và tải khi browser idle (mặc định).

#### Triggers (Built-in)

> 📄 **Code ví dụ:** [`examples/09-triggers-built-in.html`](examples/09-triggers-built-in.html)

#### Prefetching & Custom Triggers

> 📄 **Code ví dụ:** [`examples/10-prefetching-custom-triggers.html`](examples/10-prefetching-custom-triggers.html)

> 📄 **Code ví dụ:** [`examples/11-prefetching-custom-triggers.ts`](examples/11-prefetching-custom-triggers.ts)

> 📄 **Code ví dụ:** [`examples/12-prefetching-custom-triggers.html`](examples/12-prefetching-custom-triggers.html)

#### Sub-blocks: `@placeholder`, `@loading`, `@error`

> 📄 **Code ví dụ:** [`examples/13-sub-blocks-placeholder-loading-error.html`](examples/13-sub-blocks-placeholder-loading-error.html)

**Lưu ý:**
- `@defer` chỉ hỗ trợ **standalone components**
- Components trong `@placeholder` và `@loading` vẫn được **eager loaded**
- `@defer` ≠ `@if`: một khi đã render, không thể ẩn lại bằng `@defer`. Kết hợp đúng là sibling (không lồng `@placeholder` vào trong `@if`):
> 📄 **Code ví dụ:** [`examples/14-sub-blocks-placeholder-loading-error.html`](examples/14-sub-blocks-placeholder-loading-error.html)
- `on viewport` cần `@placeholder` hoặc template ref để làm target quan sát; `prefetch` chỉ tải bundle (fetch) còn trigger chính mới render
- Testing: dùng `withDeferBlockBehavior(DeferBlockBehavior.Manual)` trong TestBed để control thủ công

Tham khảo: https://angular.dev/guide/templates/defer

> **Tóm gọn 1 câu:** `@defer` giống nhà hàng dọn món theo yêu cầu — component nặng chỉ tải khi cần, kèm placeholder/loading/error và nhiều kiểu trigger.

---

### 4. `afterRender` / `afterNextRender`

Mục này nói về hai hooks mới giúp bạn đụng vào DOM đúng thời điểm — sau khi Angular đã vẽ xong. Cần nó vì nhiều việc (đo kích thước, init thư viện ngoài) chỉ làm được khi DOM thật đã sẵn sàng.

Hai lifecycle hooks mới giúp truy cập DOM sau khi render — thay thế `ngAfterViewInit` cho nhiều use cases. Ví von dễ hiểu: giống như dọn tiệc, phải chờ khách về hết mới dọn được; Angular cũng chờ render xong mới gọi callback của bạn.

> Note version: trong v17 API chỉ là `afterRender(cb, {phase})` / `afterNextRender(cb)` — `cb` nhận `AfterRenderRef` để cleanup bằng `.destroy()`. Object spec `{write, read, mixedReadWrite, earlyRead}` là từ v18.1+. `viewChild.required()` là v17.2 preview / v18 stable. Từ v20 `afterRender` được rename thành `afterEveryRender` — tên cũ **bị gỡ hẳn, không còn alias**, `ng update` không tự migrate (chi tiết: xem [4_afterRender-afterNextRender/README.md](4_afterRender-afterNextRender/README.md)).

> 📄 **Code ví dụ:** [`examples/15-4-afterrender-afternextrender.ts`](examples/15-4-afterrender-afternextrender.ts)

#### Phases trong `afterRender` (v17: qua `options.phase`)

**Thứ tự thực thi:** `earlyRead` → `write` → `mixedReadWrite` → `read`

| Phase | Mô tả | Lưu ý |
|-------|-------|-------|
| `earlyRead` | Đọc DOM trước khi ghi | Dùng để lấy measurements |
| `write` | Ghi vào DOM | Không đọc DOM trong phase này |
| `mixedReadWrite` | Đọc và ghi xen kẽ | Sử dụng thận trọng |
| `read` | Đọc DOM sau khi ghi | Không ghi trong phase này |

> **Cách đọc bảng này:** đọc theo thứ tự dòng — `earlyRead` chạy trước, `read` chạy sau; cột Lưu ý nói rõ phase nào chỉ đọc, phase nào chỉ ghi.

**Lưu ý quan trọng:**
- Chỉ dùng trong **injection context**
- **Không hoạt động trên SSR** hoặc pre-rendering
- `afterNextRender`: chạy **1 lần** — lý tưởng cho third-party library init
- `afterRender`: chạy **mỗi render cycle** — dùng thận trọng vì performance, luôn giữ `AfterRenderRef` để `.destroy()` khi cleanup (tránh leak `interval().subscribe()` trong callback)
- Object spec `afterRender({write, read, ...})` là v18.1+, không dùng cho ví dụ v17

Tham khảo: https://angular.dev/guide/components/lifecycle

> **Tóm gọn 1 câu:** Hai hooks này cho bạn chạm DOM sau khi vẽ xong — nhớ chia đọc/ghi đúng phase và luôn `.destroy()` để tránh leak.

---

### 5. Vite & esBuild mặc định

Mục này nói về "động cơ" build mới của Angular. Bạn cần quan tâm vì nó quyết định project build và reload nhanh cỡ nào mỗi ngày làm việc.

Angular 17 đưa Vite + esBuild trở thành build system mặc định cho tất cả projects mới. Ví von: giống như đổi xe máy cũ lấy xe số tự động — cùng con đường đó nhưng tới đích nhanh và mượt hơn hẳn.

**Cải thiện performance (số liệu từ blog v17 — theo ngữ cảnh, không phải mọi build):**
- `ng build` hybrid SSR/SSG demo app của team: **lên đến 87% nhanh hơn**
- Enterprise partners báo cáo: **67% build time improvement** trong production apps
- `ng serve` edit-refresh loop: nhanh hơn đáng kể (HMR gần như instant)

> 📄 **Code ví dụ:** [`examples/16-5-vite-esbuild-mac-inh.sh`](examples/16-5-vite-esbuild-mac-inh.sh)

**So sánh builder cũ/mới:**

| Feature | Cũ Builder (webpack) | New Builder (Vite + esBuild) |
|---------|---------------------|------------------------------|
| Build time | Baseline | Nhanh hơn (87% hybrid SSR/SSG demo, 67% enterprise reports) |
| Dev server | HMR chậm hơn | HMR gần như instant |
| SSR | Có thể phức tạp | Built-in support |
| Bundle | Không tối ưu | Tree-shaking tốt hơn |

> **Cách đọc bảng này:** so sánh từng mặt giữa builder webpack cũ và builder Vite + esBuild mới, từ tốc độ build đến kích thước bundle.

> Phân biệt builder: `browser-esbuild` (v16 developer preview, output browser-only) vs `application` (v17 default, browser + server/SSR). Schematic `ng g @angular/core:build-system-migration` có từ v18 để migrate tự động.

> **Tóm gọn 1 câu:** Vite + esBuild là động cơ build mặc định mới, giúp build nhanh tới 87% và HMR gần như instant.

---

### 6. Experimental View Transitions

Mục này nói về hiệu ứng chuyển cảnh giữa các trang. Bạn cần nó khi muốn trang web chuyển view mượt như chuyển cảnh phim, không bị "nhảy" khô khan.

Tích hợp View Transitions API của browser vào Angular Router. Ví von: giống như hiệu ứng chuyển cảnh trong phim — cảnh cũ mờ dần, cảnh mới trượt vào, tất cả do trình duyệt lo. Trong v17 là experimental, từ v19/v20 là developer preview.

> 📄 **Code ví dụ:** [`examples/17-6-experimental-view-transitions.ts`](examples/17-6-experimental-view-transitions.ts)

> Alternative cho NgModule: `RouterModule.forRoot(routes, { enableViewTransitions: true })`. Có `skipTransition()` cho fragment navigation / reduced-motion. Browser support: Chromium-based là chính, các browser khác progressive enhancement (không có transition nhưng vẫn navigate bình thường).

> 📄 **Code ví dụ:** [`examples/18-6-experimental-view-transitions.html`](examples/18-6-experimental-view-transitions.html)

> 📄 **Code ví dụ:** [`examples/19-6-experimental-view-transitions.css`](examples/19-6-experimental-view-transitions.css)

> **Tóm gọn 1 câu:** View Transitions cho bạn hiệu ứng chuyển trang mượt bằng native browser API — vẫn experimental nên dùng có cân nhắc.

---

### 7. Input Value Transforms

Mục này nói về cách "làm rõ" giá trị input ngay lúc được gán. Bạn cần nó vì template hay đẩy giá trị sai kiểu (string thay boolean) vào component.

Cho phép transform input values khi chúng được set — giải quyết bài toán common type mismatches. Ví von: khách đưa tiền USD hay VND cô thu ngân cũng đổi ra một loại tiền để sổ sách thống nhất.

> Attribution đúng: `@Input({transform})` có từ v16.1. Trong v17 vẫn là decorator-based. Signal `input()` với `transform` option mới là v17.2 developer preview.

> 📄 **Code ví dụ:** [`examples/20-7-input-value-transforms.ts`](examples/20-7-input-value-transforms.ts)

> 📄 **Code ví dụ:** [`examples/21-7-input-value-transforms.html`](examples/21-7-input-value-transforms.html)

> **Tóm gọn 1 câu:** Input transforms tự đổi kiểu giá trị ngay lúc gán, giúp component khỏi nhận dữ liệu "lạc quẻ".

---

### 8. `styleUrl` & `styles` as Strings

Mục này nói về cách khai báo style gọn hơn trong component. Bạn cần nó vì cách cũ bắt bọc style trong mảng dù chỉ có một file.

Đơn giản hóa cách khai báo styles trong component decorator. Ví von: trước đây ghi danh sách người nhận dù chỉ gửi cho một người, giờ ghi thẳng một tên cho nhanh.

> 📄 **Code ví dụ:** [`examples/22-8-styleurl-styles-as-strings.ts`](examples/22-8-styleurl-styles-as-strings.ts)

> Note: chỉ `styleUrl`/`styles` có singular form. `templateUrl` không có `template` singular tương ứng — vẫn dùng `templateUrl` + `template` như cũ.

> **Tóm gọn 1 câu:** `styleUrl` cho phép khai báo một file style bằng một chuỗi đơn thay vì mảng — ít chữ hơn, không đổi cách hoạt động.

---

## ĐÁNH GIÁ TỔNG QUAN

### Điểm mạnh:

1. **Built-in Control Flow** – `@if`, `@for`, `@switch` gọn hơn, performant hơn, không cần import directives (dev preview trong v17, migrate bằng `ng g @angular/core:control-flow`)
2. **`@defer`** – Lazy loading components cực kỳ dễ dàng, hỗ trợ nhiều triggers và prefetching
3. **Vite & esBuild** – Build nhanh hơn (87% hybrid SSR/SSG demo, 67% enterprise reports), HMR gần như instant
4. **Hydration stable** – Full non-destructive hydration stable trong v17 (LCP 40-50%), SSR performance tốt hơn
5. **View Transitions** – Page transitions mượt mà dùng native browser API
6. **`afterRender`/`afterNextRender`** – DOM lifecycle hooks (v17 chỉ callback + `{phase}`, object spec từ v18.1+)

> **Tóm gọn 1 câu:** Sáu điểm mạnh xoay quanh một ý: Angular 17 làm template, build và SSR đều nhanh và gọn hơn hẳn.

### Điểm cần lưu ý:

1. **View Transitions vẫn experimental trong v17** – API có thể thay đổi (dev preview từ v19/v20)
2. **Breaking changes từ control flow cũ** – Cần migrate `*ngIf`, `*ngFor`, `*ngSwitch` (dev preview, dùng schematic control-flow)
3. **`@defer` chỉ hoạt động với standalone components** – Cần migrate trước
4. **esBuild có thể có edge cases** – Kiểm tra compatibility với một số libraries

> **Tóm gọn 1 câu:** Phần cần lưu ý đều xoay quanh "mới nên thận trọng": API experimental, cần migrate, và esBuild còn vài edge case.

### Lời khuyên:

- Bắt đầu migrate sang `@if`/`@for`/`@switch` cho các template mới
- Sử dụng `@defer` cho lazy loading thay vì dynamic imports thủ công
- Thử Vite cho projects mới, esBuild cho development
- Sử dụng `afterRender`/`afterNextRender` thay vì `ngAfterViewInit` cho DOM logic
- Áp dụng View Transitions cho simple page transitions trước khi dùng complex animations

> **Tóm gọn 1 câu:** Tổng thể Angular 17 là bản nâng cấp đáng lấy: template gọn hơn, build nhanh hơn, SSR mượt hơn — chỉ cần migrate cẩn thận phần control flow cũ.

## Yêu cầu

Mục này nói về điều kiện tối thiểu để chạy demo. Bạn cần chúng vì các feature dùng API mới của Angular và Node.

- Angular 17+
- Node.js 18+

> **Tóm gọn 1 câu:** Cần Angular 17 trở lên và Node.js 18 trở lên là chạy được.

## Chạy thử

- Mỗi folder con là một demo project độc lập — vào folder, cài dependencies rồi serve là chạy được.

> 📄 **Code ví dụ:** [`examples/23-chay-thu-demo.sh`](examples/23-chay-thu-demo.sh)