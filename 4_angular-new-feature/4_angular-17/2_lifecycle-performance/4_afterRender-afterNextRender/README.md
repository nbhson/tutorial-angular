# `afterRender` / `afterNextRender`

## Tổng quan

Mục này giới thiệu hai hook cho phép chạm vào DOM **sau khi Angular render xong** — `afterRender` (từ v20 đổi tên thành `afterEveryRender`) và `afterNextRender` — đồng thời đặt đúng lại lịch sử version của API, vì đây là điểm bị hiểu sai phổ biến nhất.

Hai hook này là cách hiện đại để thao tác DOM trực tiếp (scroll, đo đạc, init thư viện chart...), thay thế dần thói quen `ngAfterViewInit` + `setTimeout` hack. Điểm mạnh nhất của chúng: `afterRender`/`afterEveryRender` hỗ trợ **phases** (giai đoạn) để tách biệt đọc/ghi DOM, tránh layout thrashing.

> Note version (đã đối chiếu angular.dev API docs + changelog + release notes):
> - Hai hooks ra mắt từ **v16.2** (08/2023, developer preview) — **không phải** "Angular 17 giới thiệu".
> - Tham số `phase` (`{ phase: AfterRenderPhase.Write }`) có từ **v17** → folder này thuộc series v17 nên dùng cú pháp v17 là **đúng**, nhưng phải nhớ nguồn gốc v16.2.
> - **v18.1** bổ sung object spec `afterRender({ earlyRead, write, mixedReadWrite, read })` và deprecated `phase` (kèm migration schematic `after-render-phase`).
> - **v20.0**: `afterRender` **rename thành `afterEveryRender`** và stabilize; `afterNextRender` stable. Tên cũ bị gỡ hẳn — **không còn alias** `afterRender`, nâng cấp lên v20 bắt buộc tự sửa code (không có migration tự động).
> - `afterRender(cb, ...)` **trả về `AfterRenderRef`** (object có method `destroy()`), không phải "cleanup function". `cb` cũng **không nhận tham số nào** ở callback form.
> - `viewChild()` signal ra mắt **v17.2** (developer preview), **stable từ v19** — demo trong folder dùng `viewChild()` nên thực tế cần Angular ≥ 17.2.
> - Dự án trong folder khai Angular **`^19.1.0`** trong `package.json` (folder mang tên series v17 để học cú pháp v17, nhưng code chạy trên v19.1 — trên v19.1, `phase` đã bị deprecated).

> **Tóm gọn 1 câu:** `afterRender`/`afterNextRender` sinh ra từ v16.2 để cho bạn chạm DOM sau khi render an toàn — và từ v20, hãy gọi cái tên mới: `afterEveryRender`.

---

## Version timeline

Mục này tóm tắt các mốc tiến hóa của API để bạn biết cú pháp nào thuộc version nào — đọc bảng trước khi đọc code, tránh mang cú pháp v20 viết cho v17 hoặc ngược lại.

| Version | Thay đổi | Cú pháp đặc trưng |
|---|---|---|
| **16.2** (08/2023) | Ra mắt `afterRender` / `afterNextRender` — developer preview. Chưa có phases. Options chỉ có `injector` | `afterRender(cb, { injector })` |
| **17.0** | Thêm `phase` (`AfterRenderPhase.EarlyRead/Write/MixedReadWrite/Read`, mặc định `MixedReadWrite`). Callback form không chỉ rõ phase → chạy ở `mixedReadWrite` | `afterRender(cb, { phase: AfterRenderPhase.Write })` |
| **18.1** | Thêm **object spec** với 4 phase; `phase` bị **deprecated** kèm migration schematic; return value của phase trước truyền vào phase sau | `afterRender({ earlyRead, write, mixedReadWrite, read })` |
| **19.0** | `viewChild()`/`viewChild.required()` (queries-as-signals) chính thức **stable** | dùng trong demo của folder này |
| **20.0** (05/2025) | `afterRender` **rename → `afterEveryRender`**, stabilize; `afterNextRender` stable; tên cũ **bị gỡ, không còn alias, không có migration tự động** | `afterEveryRender(cb \| spec, options)` |

> **Cách đọc bảng này:** đọc từ trên xuống theo mốc thời gian — mỗi dòng là một lớp cú pháp được *thêm vào* (không phải thay thế ngay), trừ dòng v20 là bước *đổi tên dứt điểm*. Code ví dụ trong folder này viết theo dòng v17.0 (callback + `phase`), còn code production mới nên viết theo dòng v20 (object spec, tên `afterEveryRender`).

API hiện hành (v20+) có 2 overload cho cả hai hook:

📄 **Code ví dụ:** [`examples/17-signature-after-every-render-v20.ts`](examples/17-signature-after-every-render-v20.ts) — khai báo đầy đủ kèm `AfterRenderOptions` (`injector`, `manualCleanup`) và `AfterRenderRef`.

- Callback form xếp vào `mixedReadWrite` (nên tránh); spec form chỉ định rõ phase và nối giá trị truyền giữa các phase.

> **Tóm gọn 1 câu:** 4 mốc — sinh ra v16.2, có phases v17, có object spec v18.1, đổi tên + stabilize v20 (mất luôn alias `afterRender`).

---

## `afterRender` → `afterEveryRender` — Chạy sau MỖI lần render

Mục này nói về hook chạy lặp lại sau mỗi render cycle: vấn đề nó giải quyết, cách dùng, và hệ quả của việc "chạy mãi" đối với resource.

### Vấn đề nó giải quyết

Trong Angular, khi bạn cần **thao tác trực tiếp với DOM** (không phải qua template), bạn gặp vấn đề:

- Bạn không có mốc nào để biết DOM vừa update xong — dấu `???` chính là chỗ after render hooks lấp vào:

> 📄 **Sơ đồ:** [`examples/22-van-de-khi-nao-dom-update-xong.txt`](examples/22-van-de-khi-nao-dom-update-xong.txt)

Bạn không biết chính xác lúc nào DOM đã được cập nhật xong. Các hook cũ như `ngAfterViewInit` chỉ chạy **1 lần** khi view khởi tạo — nếu data thay đổi sau đó, DOM update lại mà bạn không hề hay biết.

`afterRender` (v20+: `afterEveryRender`) giải quyết bằng cách: **sau mỗi lần Angular render xong, nó gọi callback của bạn.**

### Cách dùng cơ bản

- Callback đăng ký bằng `afterRender` chạy sau mỗi lần DOM cập nhật — đoạn scroll container này chỉ làm được khi DOM đã sẵn sàng:

> 📄 **Code ví dụ:** [`examples/09-afterrender-basic.ts`](examples/09-afterrender-basic.ts) — component đầy đủ với template `*ngFor` + scroll container.

Gọi `afterRender(...)` cần đang ở **injection context** — constructor, field initializer, hoặc lifecycle hook (`ngOnInit`, `ngAfterViewInit`...). Examples trong folder đăng ký trong `ngAfterViewInit` cho quen tay, nhưng đặt ngay trong **constructor** là cách gọn nhất.

### Điều gì xảy ra từng bước

- Năm bước từ click đến thao tác DOM — callback chạy ngay sau khi DOM được update:

> 📄 **Sơ đồ:** [`examples/23-kich-ban-tung-buoc-afterrender.txt`](examples/23-kich-ban-tung-buoc-afterrender.txt)

### Return value: `AfterRenderRef` — không phải cleanup function

Điểm nhiều bài viết (kể cả bản cũ của README này) ghi sai: hook **trả về một object `AfterRenderRef`**, không phải một function.

- Đối chiếu trực tiếp hai cách viết: gọi `cleanup()` như function là SAI (TypeError), đúng phải là `ref.destroy()` — file gồm cả hai nửa ❌/✅ để so sánh:

> 📄 **Code ví dụ:** [`examples/24-after-render-ref-sai-va-dung.ts`](examples/24-after-render-ref-sai-va-dung.ts)

`AfterRenderRef` chỉ có đúng **một method: `destroy()`** — "shut down the callback, preventing it from being called again" (theo angular.dev API docs, đúng cho cả v16.2, v17, v19.1 lẫn v20+).

Vậy khi nào cần gọi `destroy()` tay? Mặc định `manualCleanup: false`, nghĩa là **Angular tự hủy đăng ký khi host view/directive bị destroy** (đăng ký được gắn vào `DestroyRef` hiện tại). Bạn chỉ cần tự quản lý khi:

1. Muốn dừng callback **trước khi** component chết (ví dụ toggle chế độ theo action của user) → gọi `ref.destroy()`.
2. Đăng ký với `{ manualCleanup: true }` → Angular **không** tự dọn nữa, bạn phải tự `ref.destroy()`.

Rủi ro leak thật sự không nằm ở *đăng ký callback*, mà ở **resource tạo bên trong callback**:

- Rủi ro nằm ở resource tạo bên trong callback: mỗi render lại sinh một `interval` mới mà không dọn → leak chồng chất; bản đúng đăng ký dispose ngay trong callback:

📄 **Code ví dụ:** [`examples/18-aftereveryrender-interval-leak-va-dispose.ts`](examples/18-aftereveryrender-interval-leak-va-dispose.ts) — cả hai phiên bản (leak và đúng) trong component chạy được.

> 📄 **Code ví dụ:** [`examples/11-afterrender-cleanup.ts`](examples/11-afterrender-cleanup.ts)
> ⚠️ *Demo này nên cập nhật:* file đang viết `cleanup()` như thể return value là function — phải là `ref.destroy()`.

### Khi nào thực sự cần?

| Tình huống | Dùng `afterEveryRender` |
|---|---|
| Tích hợp thư viện chart (Chart.js, D3) — **cập nhật mỗi lần data đổi** | ✅ |
| Scroll tự động xuống cuối danh sách (chat) | ✅ |
| Animation không phải CSS/Triggers | ✅ |
| Đo kích thước element (`getBoundingClientRect`) sau mỗi update | ✅ |
| Chỉ cần hiển thị data qua template | ❌ (dùng template binding bình thường) |
| Chỉ cần làm việc **một lần** sau render đầu | ❌ (dùng `afterNextRender`) |

> **Cách đọc bảng này:** tiêu chí chọn nằm ở tần suất — công việc của bạn cần lặp lại *mỗi lần DOM đổi* thì thuộc về `afterEveryRender`; làm *một lần rồi thôi* thì trả về `afterNextRender` (section tiếp theo).

### Ví dụ thực tế: Auto-scroll danh sách

- Mỗi lần `messages` đổi → Angular render xong → callback gán `scrollTop = scrollHeight` để giữ danh sách luôn cuộn xuống tin mới nhất:

> 📄 **Code ví dụ:** [`examples/10-afterrender-auto-scroll.ts`](examples/10-afterrender-auto-scroll.ts) — `ChatComponent` đầy đủ với template `*ngFor` + `addMessage()`.

### Lưu ý quan trọng

1. **Callback chạy sau mỗi render** — đừng làm việc nặng ở đây, nó sẽ chạy liên tục.
2. **Không thay đổi state** trong callback — sẽ trigger render mới → vòng lặp vô hạn.
3. **Chỉ chạy trong browser** — SSR không render DOM nên callback **không chạy trên server**; ngoài ra *"components are not guaranteed to be hydrated before the callback runs"* — hydrate không chắc đã xong khi callback chạy, phải thận trọng khi đọc/ghi DOM.
4. **Mặc định chạy ở phase `mixedReadWrite`** — Angular cảnh báo phase này "significantly degrade performance"; nên chuyển sang object spec với phase tường minh.

> **Tóm gọn 1 câu:** `afterEveryRender` là "trực ca mỗi render" — mạnh mẽ nhưng chạy mãi, nên chỉ dùng cho việc cần lặp theo DOM, và luôn dọn resource tạo bên trong callback.

---

## `afterNextRender` — Chạy 1 lần sau render tiếp theo

Mục này nói về hook "tiệc một lần": đăng ký callback chạy đúng một lần sau render kế tiếp — lý tưởng cho init thư viện và setup một lần.

### Vấn đề nó giải quyết

Tình huống đơn giản hơn: **bạn cần chạy một callback đúng 1 lần sau khi DOM được render xong** (init Chart.js, gắn observer lần đầu, focus input...).

Thay vì `ngAfterViewInit` + `setTimeout(0)` hack, bạn đăng ký một callback an toàn, biết chắc Angular đã render DOM song. *(Hack đó từng chạy được vì lý do gì, và tại sao bây giờ nó hết linh — xem mục "Vì sao `setTimeout(0)` từng chạy được (và vì sao nó hết linh)" bên dưới.)*

### Cách dùng cơ bản

- Một dòng `afterNextRender` thay cho `ngAfterViewInit` + `setTimeout` hack: init thư viện đúng 1 lần khi DOM đã sẵn sàng:

> 📄 **Code ví dụ:** [`examples/12-afternextrender-basic.ts`](examples/12-afternextrender-basic.ts) — component đầy đủ với `@ViewChild` + init Chart.

### Điều gì xảy ra từng bước

- Năm bước từ khởi tạo component đến init thư viện — callback chạy đúng một lần sau render kế tiếp:

> 📄 **Sơ đồ:** [`examples/25-kich-ban-tung-buoc-afternextrender.txt`](examples/25-kich-ban-tung-buoc-afternextrender.txt)

### Cleanup & memory — hiểu đúng 2 kịch bản

Bản cũ của README này dựng tình huống *"component destroy trước khi render → interval leak → phải giữ cleanup function"* — logic đó **sai**. Sự thật:

**Kịch bản 1 — Component bị destroy TRƯỚC khi render kịp diễn ra.** Callback **không bao giờ chạy** → code bên trong (kể cả `interval().subscribe()`) chưa từng được thực thi → không có subscription nào để mà leak. Và vì mặc định `manualCleanup: false`, Angular **tự hủy luôn đăng ký** này khi destroy (gắn theo `DestroyRef`). Không cần làm gì thêm.

**Kịch bản 2 — Callback ĐÃ chạy.** Đây mới là nguồn leak thật: resource tạo *bên trong* callback (interval, observer, listener) sống độc lập với đăng ký hook. `ref.destroy()` chỉ ngăn callback chạy tiếp, **không dọn hộ** resource đã tạo. Muốn an toàn, đăng ký dispose trong callback:

- Giữ `ref` để hủy đăng ký khi cần, nhưng dispose resource thật sự phải qua `destroyRef.onDestroy` đặt ngay trong callback:

📄 **Code ví dụ:** [`examples/19-afternextrender-cleanup-dung-destroy-ref.ts`](examples/19-afternextrender-cleanup-dung-destroy-ref.ts) — bản đầy đủ trong constructor, chạy được (khác `examples/13` — file cũ còn dùng `cleanup()` như function).

> 📄 **Code ví dụ:** [`examples/13-afternextrender-cleanup.ts`](examples/13-afternextrender-cleanup.ts)
> ⚠️ *Demo này nên cập nhật:* file cũng dùng `cleanup()` như function (sai — phải `ref.destroy()`), và mô tả nhầm hướng leak như đã phân tích ở trên.

### So sánh cleanup giữa 2 hooks

| | `afterEveryRender` | `afterNextRender` |
|---|---|---|
| Đăng ký hook có tự dọn khi component destroy? | ✅ Có (mặc định `manualCleanup: false`) | ✅ Có (mặc định `manualCleanup: false`) |
| Rủi ro resource tạo trong callback | **Cao** — chạy mỗi render, tạo mới lặp lại, chồng chất leak | **Thấp hơn** — chạy 1 lần, nhưng vẫn sống dai nếu không dispose |
| `ref.destroy()` dùng khi nào? | Muốn dừng callback sớm, trước khi component chết | Muốn hủy đăng ký khi render kế tiếp chưa xảy ra |

> **Cách đọc bảng này:** dòng đầu nói về *đăng ký* (Angular lo giúp bạn), hai dòng sau nói về *resource do bạn tạo* (Angular không dọn hộ). Hook chạy càng nhiều lần thì cột rủi ro càng nóng.

Kết luận đúng đắn: **không phải "bắt buộc cleanup function"** — mà là **dispose resource tạo trong callback qua `DestroyRef.onDestroy`**, và dùng `AfterRenderRef.destroy()` khi muốn dừng callback sớm hoặc khi đặt `manualCleanup: true`.

### Khi nào thực sự cần?

| Tình huống | Dùng `afterNextRender` |
|---|---|
| Init thư viện chart (Chart.js, D3, Leaflet) | ✅ |
| Setup IntersectionObserver / ResizeObserver | ✅ |
| Đo kích thước element lần đầu | ✅ |
| Focus input lần đầu tiên | ✅ |
| Scroll đến element sau render | ✅ |
| Việc cần lặp lại mỗi render | ❌ (dùng `afterEveryRender`) |

> **Cách đọc bảng này:** tất cả các dấu ✅ đều là việc "setup một lần" — nếu công việc cần làm *lại* mỗi khi DOM đổi, nó thuộc hook kia.

### Ví dụ thực tế: Init Chart.js

- Chart.js chỉ cần init một lần nên gói trọn trong `afterNextRender` — config bar chart chạy đúng sau khi `<canvas>` đã có mặt trên DOM:

> 📄 **Code ví dụ:** [`examples/14-afternextrender-chartjs.ts`](examples/14-afternextrender-chartjs.ts) — `ChartComponent` đầy đủ với `<canvas>` + config bar chart.

(Đừng quên `chart.destroy()` qua `DestroyRef.onDestroy` — Chart.js giữ canvas và event listeners.)

### Ví dụ thực tế: Setup ResizeObserver

- `ResizeObserver` tạo một lần trong `afterNextRender`, observe từ signal query, và bắt buộc `disconnect()` qua `this.destroyRef.onDestroy(...)` khi component chết:

📄 **Code ví dụ (bản sửa đúng — có disconnect):** [`examples/20-resizeobserver-dung-ondestroy.ts`](examples/20-resizeobserver-dung-ondestroy.ts)

> ⚠️ *Lưu ý về demo:* `DestroyRef` **không có** method `destroy(callback)` — cách gọi kiểu `this.destroyRef?.destroy(() => observer.disconnect())` là sai API; đúng phải là `this.destroyRef.onDestroy(() => observer.disconnect())`. [`examples/15-afternextrender-resizeobserver.ts`](examples/15-afternextrender-resizeobserver.ts) còn thiếu hẳn bước disconnect (chỉ có comment "sử dụng DestroyRef nếu cần") — **demo này nên cập nhật**.

> 📄 **Code ví dụ:** [`examples/15-afternextrender-resizeobserver.ts`](examples/15-afternextrender-resizeobserver.ts)

### Ví dụ thực tế: Scroll đến element sau render

- Từ một method thường (`scrollToLast`), đăng ký `afterNextRender` để chờ render kế tiếp rồi mới `scrollIntoView` item cuối:

> 📄 **Code ví dụ:** [`examples/16-afternextrender-scroll.ts`](examples/16-afternextrender-scroll.ts) — `ScrollComponent` đầy đủ với danh sách `*ngFor` + button.

Góc nhìn hay: `scrollToLast` thực chất là một **callback one-shot gắn vào render kế tiếp** — click xong, Angular render, callback chạy rồi chết. Đó chính là bản chất của `afterNextRender`: gọi từ đâu cũng được, miễn là còn trong injection context.

### Lưu ý quan trọng

1. **Chạy đúng 1 lần** cho mỗi lần đăng ký — đăng ký lại (ví dụ mỗi lần click như demo scroll) thì chạy lại.
2. **Gọi được từ mọi injection context** — constructor, field initializer, lifecycle hook, service... Không nhất thiết `ngAfterViewInit`.
3. **Chỉ chạy trong browser** — trên SSR callback không chạy; component chưa chắc đã hydrate xong khi callback chạy.
4. **Lý tưởng cho third-party library init** — Chart.js, D3, Leaflet, map libraries... nhưng nhớ dispose resource qua `DestroyRef.onDestroy`.

> **Tóm gọn 1 câu:** `afterNextRender` là "tiệc một lần" — yên tâm không lặp, nhưng quà mang tới (interval, observer) thì bạn phải tự dọn khi khách về.

---

## So sánh `afterEveryRender` vs `afterNextRender`

Mục này nói về khác biệt giữa hai hooks anh em: một cái chạy mỗi render, một cái chạy một lần. Đọc để chọn đúng hook cho đúng việc.

| Aspect | `afterEveryRender` | `afterNextRender` |
|--------|---------------|-------------------|
| Số lần chạy | Mỗi render cycle | Chỉ 1 lần (render tiếp theo) |
| Use case | Reactive DOM updates | Library init, setup observers |
| Performance | Sử dụng thận trọng — chạy lặp lại, nên chỉ định phase tường minh | An toàn cho mọi use case setup một lần |
| Ví dụ | Auto-scroll chat, sync style theo data | Initialize Chart.js, IntersectionObserver |

> **Cách đọc bảng này:** dòng đầu tiên (Số lần chạy) là khác biệt gốc, các dòng còn lại là hệ quả của nó — hook chạy mãi thì phải thận trọng, hook chạy một lần thì nhẹ nhàng.

> **Tóm gọn 1 câu:** `afterNextRender` là "tiệc một lần" cho init thư viện, `afterEveryRender` là "trực ca mỗi render" — dùng thì nhớ dispose resource và `.destroy()` khi cần dừng sớm.

---

## Vì sao `setTimeout(0)` từng chạy được (và vì sao nó hết linh)

Trước v16.2, dân Angular sống chung với hai cái hack:

- **Chờ DOM:** `ngAfterViewInit` + `setTimeout(0)` rồi mới dám chạm `document`.
- **Né lỗi:** sửa state trong `ngAfterViewChecked` bị `ExpressionChangedAfterItHasBeenCheckedError` → bọc `setTimeout` cho "qua turn sau".

Cả hai **chạy được thật** — nhưng chạy được không phải vì API hứa, mà vì Zone.js tình cờ làm thêm một việc. Đây là điểm "ăn may kiến trúc, không phải hợp đồng".

### Cơ chế: hack đúng nhờ Zone.js gọi change detection **hộ**

- Hai kịch bản hack, kèm lý do `Promise.then()` (microtask) không thay được `setTimeout` (macrotask), và 3 giả định âm thầm giữ cho hack sống:

> 📄 **Sơ đồ:** [`examples/30-timeline-settimeout-hack-va-vi-sao-no-het-linh.txt`](examples/30-timeline-settimeout-hack-va-vi-sao-no-het-linh.txt)

Rút gọn mạch thời gian của **kịch bản chờ DOM**:

```
Click → state đổi (đồng bộ, trong NgZone)
  ▼
Microtask drain → NgZone checkStable() → onMicrotaskEmpty
  ▼
ApplicationRef.tick()   ← TICK #1
  ├── CD ghi binding xuống DOM  → DOM đã cập nhật
  └── ngAfterViewChecked() → setTimeout(cb)   ← macrotask pending
  ▼
cb() chạy ở macrotask kế tiếp   ✅ đọc được DOM của tick #1
```

Và **kịch bản né lỗi** — lý do `setTimeout` thắng còn `Promise.then` thua:

| Bạn dùng | Loại task | Thời điểm `cb()` chạy | Kết quả ở dev mode |
|---|---|---|---|
| `Promise.resolve().then(cb)` | **microtask** | Ngay khi call stack đồng bộ dứt — **tick #1 chưa đóng**, `checkNoChanges()` còn chờ | 💥 vẫn ăn `ECBAIHBC` |
| `setTimeout(cb)` / `setTimeout(cb, 0)` | **macrotask** | Thế hệ **task** kế tiếp — tick #1 + `checkNoChanges` đã đóng, ghi state sẽ kéo theo tick #2 | ✅ không lỗi |

> **Cách đọc bảng này:** khác biệt không nằm ở "0ms vs 1ms" mà ở **hai loại task queue khác nhau**. `setTimeout` nhảy ra ngoài hẳn vòng lặp task hiện tại; `then()` chỉ nhảy qua vài vi lệnh trong cùng vòng lặp — không đủ xa để thoát khỏi tick.

### Ba giả định âm thầm (điều kiện sống của hack)

Đúng cả ba thì hack chạy; thiếu một cái là nó hỏng **trong im lặng** — không lỗi, chỉ là DOM sai:

1. **App dùng Zone.js — và state đổi theo kiểu "Zone nhìn thấy".** Ở zoneless (`provideZonelessChangeDetection()` — dev preview v18/v20, mặc định từ v21), `setTimeout` **không còn là trigger** của `ChangeDetectionScheduler`.Hậu quả chia làm hai nhánh: state đổi bằng biến thường (không signal, không `markForCheck`) → không có tick nào cả, `cb()` chạy trên **DOM cũ**; state đổi bằng signal → tick do scheduler đặt ở microtask, không còn liên quan gì tới "turn sau" của timer nữa, nên hack chỉ còn là **đoán timing**. Đây chính là điểm gãy kinh điển khi migrate: xem [`../../../5_angular-18/1_rendering-routing/1_zoneless/README.md`](../../../5_angular-18/1_rendering-routing/1_zoneless/README.md) (mục triggers của `ChangeDetectionScheduler`) và [`../../../8_angular-21/2_performance-defaults/2_zoneless-default/README.md`](../../../8_angular-21/2_performance-defaults/2_zoneless-default/README.md) (mục "Luồng Zone.js vs Luồng Zoneless").
2. **Data đã đổi xong trong tick #1.** Nếu DOM còn thiếu do HTTP về trễ, `@defer` chưa resolve, form chưa validate lại — `cb()` chạy đúng "turn sau" nhưng **sai thời điểm**, và đó là loại bug phụ thuộc mạng: reproduce được trên prod, mất tích trên dev.
3. **Chạy trên browser.** `setTimeout` khai trong `ngAfterViewInit`/`ngAfterViewChecked` **vẫn chạy trên server** khi SSR/prerender → chạm `document` là `ReferenceError`. `afterNextRender` thì theo hợp đồng là không chạy ngoài browser.

### Đối chiếu: hack cũ vs API mới

| | `setTimeout(0)` hack | `afterNextRender` / `afterEveryRender` |
|---|---|---|
| **Được bảo đảm bởi** | Hành vi của zone.js, chưa từng được document như API | Scheduler của Angular — hợp đồng công khai trong lifecycle guide |
| **Zoneless (v18+)** | ❌ Mất nền tảng — `setTimeout` không còn là trigger CD, callback chỉ còn đoán timing | ✅ Vẫn chạy — render hooks là một phần của scheduler mới |
| **SSR / prerender** | ❌ Vẫn chạy trên server → crash | ✅ Không chạy ngoài browser |
| **Độ chính xác thời điểm** | "Sau tick hiện tại" ≠ "sau khi cả app render xong" | Mốc cuối render của toàn cây view |
| **Thứ tự đọc/ghi DOM** | Mặc kệ — dễ layout thrashing | Có phases (`earlyRead → write → mixedReadWrite → read`) gom batch |
| **Hủy được** | `clearTimeout` tự quản, dễ quên | `AfterRenderRef.destroy()` + auto-cleanup theo `DestroyRef` |
| **Test** | Flaky — `fakeAsync` phải `tick()`/`flush()` | Chạy theo render cycle, không phải theo timer |

### Bản vá đúng — bỏ hack, giữ nguyên ý định

❌ **Hack cũ** (đúng trên zone app đời trước, sai trên zoneless và sai trên SSR):

```ts
ngAfterViewInit() {
  // "chắc" nó sẽ chạy sau khi DOM xong — không chắc gì cả
  setTimeout(() => {
    this.chart = new Chart(this.el.nativeElement);   // 💥 SSR: document is not defined
  });
}

ngAfterViewChecked() {
  if (this.dirty) {
    setTimeout(() => this.count.set(this.count() + 1)); // né ECBAIHBC bằng macrotask
  }
}
```

✅ **Bản hợp đồng** — cùng ý định, không kèm giả định nào:

```ts
constructor(private el: ElementRef<HTMLElement>) {
  // ✅ Cú pháp v17 (folder này): callback form — rơi vào phase `mixedReadWrite`
  afterNextRender(() => { this.chart = new Chart(this.el.nativeElement); });

  // ✅ Cú pháp v18.1+: chỉ định tường minh phase, không còn đoán
  // afterNextRender({ write: () => { this.chart = new Chart(this.el.nativeElement); } });
}

// Ý định 2 — "sửa state sau khi render": việc của effect, không phải của timer.
// afterRenderEffect() (v19 experimental, v20 stable) chỉ chạy khi dependency đổi.
```

⚠️ Cùng lưu ý như các mục khác trong folder: object spec `{ write }` là **v18.1+**, code v17 phải dùng callback form hoặc `{ phase: AfterRenderPhase.Write }` (enum, không phải chuỗi).

- Hai component đặt cạnh nhau — bản hack zone-era (`setTimeout` trong `ngAfterViewInit`/`ngAfterViewChecked`) và bản hợp đồng (`afterNextRender` + dispose qua `DestroyRef`, `afterRenderEffect` cho vụ ghi state):

> 📄 **Code ví dụ:** [`examples/31-hack-settimeout-vs-afternextrender.ts`](examples/31-hack-settimeout-vs-afternextrender.ts)

> **Ghi chú:** đừng nhầm hai ý định. `setTimeout` để **đọc DOM** → thay bằng `afterNextRender`/`afterEveryRender`. `setTimeout` để **ghi state** né lỗi → thay bằng `effect()` / `afterRenderEffect()`; dùng hook render cho việc đó là chọn sai công cụ.

> **Tóm gọn 1 câu:** `setTimeout(0)` chưa từng "chờ DOM" — nó chờ **Zone.js gọi thêm một tick**; khi Angular bỏ zone.js và cho ra scheduler riêng cho after-render, cái thang tạm đó bị rút đi và chỉ còn lại một họ bug khó reproduce.

---

## Các phases trong after render hooks

Mục này nói về cách chia công việc đọc/ghi DOM thành các giai đoạn có thứ tự. Đọc để tránh layout thrashing — kiểu đo–ghi–đo–ghi loạn xạ làm trang giật.

### Render Cycle

After-render hooks là hook detect DOM đã render xong, chạy trong phần sau của vòng đời render:

- Vòng đời render đi từ signal đổi → Change Detection → DOM update → 4 phase after-render chạy lần lượt, callback form rơi vào `mixedReadWrite` (nên tránh), phase `read` là lúc DOM 100% stable:

> 📄 **Sơ đồ:** [`examples/26-so-do-render-cycle-va-phases.txt`](examples/26-so-do-render-cycle-va-phases.txt)

- Thứ tự chốt: `earlyRead` → `write` → `mixedReadWrite` → `read`; trong cùng một phase, callback chạy theo thứ tự đăng ký:

> 📄 **Sơ đồ:** [`examples/27-thu-tu-thuc-thi-phases.txt`](examples/27-thu-tu-thuc-thi-phases.txt)

### Phase nào "đúng nhất" để biết DOM render 100%?

| Phase | Khi nào dùng |
|-------|---------------|
| `earlyRead` | Đo kích thước element **trước khi** thay đổi |
| `write` | Ghi vào DOM, nhưng DOM chưa hoàn tất |
| `mixedReadWrite` | Đọc/ghi xen kẽ — bất đắc dĩ mới dùng, dễ degrade performance |
| `read` | ✅ DOM đã render xong, **an toàn để đọc** (measurements, positions) |

> **Cách đọc bảng này:** đọc theo thứ tự dòng vì phases chạy lần lượt — dòng `read` là điểm đến an toàn cuối cùng khi bạn cần đo DOM chính xác. Angular khuyến nghị ưu tiên `read`/`write` hơn `earlyRead`/`mixedReadWrite`.

Ví von: các phases như các lượt trong một ván sửa nhà — `earlyRead` là đi đo đạc trước, `write` là thợ vào khoan đóng, `mixedReadWrite` là vừa khoan vừa đo cùng lúc (lộn xộn, đắt), `read` là nghiệm thu khi mọi thứ đã đứng yên.

> **Tóm gọn 1 câu:** Muốn đọc DOM chính xác thì đợi phase `read` — giai đoạn cuối khi DOM đã đứng yên hoàn toàn.

### Ví dụ thực tế (v17: callback + `options.phase`)

Cú pháp v17 đúng dùng **enum**, không phải chuỗi:

- Ở v17, mỗi phase là một lời gọi `afterRender` độc lập với `{ phase: AfterRenderPhase.* }`: đo ở `EarlyRead`, ghi ở `Write`, kiểm tra ở `Read`:

📄 **Code ví dụ (bản enum đúng):** [`examples/21-v17-callback-phase-enum.ts`](examples/21-v17-callback-phase-enum.ts)

> 📄 **Code ví dụ:** [`examples/03-vi-du-thuc-te-v17-callback-options-phase.ts`](examples/03-vi-du-thuc-te-v17-callback-options-phase.ts)
> ⚠️ *Demo này nên cập nhật:* file viết `{ phase: 'earlyRead' }` — **chuỗi không phải giá trị hợp lệ** vì `AfterRenderPhase` là numeric enum (`EarlyRead = 0, Write = 1, MixedReadWrite = 2, Read = 3`, kiểm tra trên `.d.ts` của 17.0.0); phải dùng `AfterRenderPhase.EarlyRead`.

### Dynamic styling theo signal (v17 style)

> 📄 **Code ví dụ:** [`examples/06-3-dynamic-styling-voi-signals-v17-style.ts`](examples/06-3-dynamic-styling-voi-signals-v17-style.ts) — pattern `afterRender` phase `write` cập nhật `style.width` theo signal, giữ `ref` để `ref.destroy()` khi không cần nữa. ⚠️ *Cũng dùng chuỗi phase — nên cập nhật như demo 03.*

### Parameter Passing Between Phases (v18.1+ object spec — chỉ để tham khảo)

> Trong v17 **không có** parameter passing giữa phases vì mỗi `afterRender(cb, {phase})` là độc lập. Từ **v18.1**, object spec `afterRender({ earlyRead, write, mixedReadWrite, read })` cho phép **return value của phase trước truyền làm tham số cho phase sau** — và khi đó `phase` trong options bị deprecated (Angular kèm migration schematic `after-render-phase`):

- Gom 3 phase vào một object spec: `earlyRead` trả về E, `write` nhận E và trả về W, `read` nhận W — chuỗi giá trị nối giữa các phase (chỉ chạy được từ v18.1+):

> 📄 **Code ví dụ:** [`examples/28-v18-object-spec-truyen-tham-so-giua-phases.ts`](examples/28-v18-object-spec-truyen-tham-so-giua-phases.ts)

> **Tóm gọn 1 câu:** Phases là hợp đồng "đọc trước – ghi sau – nghiệm thu cuối"; v17 tách mỗi phase bằng một `afterRender` riêng với enum, v18.1+ gom vào một object spec và nối dữ liệu giữa các phase.

---

## Demo trong folder này

Mục này mô tả demo thật của project — một mini-game "đoán secret word" tô màu nền khối chữ bằng `afterRender` phase `write`.

Cấu trúc thực tế:

- Demo là app nhỏ với `app.component.ts` dùng afterRender phases, kèm thư mục `examples/` và ghi chú `package.json` đang khai báo Angular ^19.1.0:

> 📄 **Sơ đồ:** [`examples/29-cau-truc-files-demo.txt`](examples/29-cau-truc-files-demo.txt)

### `src/app/app.component.ts` — AfterRender với Phases (v17 style)

Dùng `afterRender(cb, { phase })` và `afterNextRender(cb)` — object spec `{write, read, ...}` là từ v18.1+, không dùng cho ví dụ v17:

- Trong constructor: `afterNextRender` log element sau render đầu, `afterRender` giữ `ref` để `.destroy()`, callback tô nền `#wordBlock` green/red theo `success()` ở phase `write` (⚠️ bản dùng chuỗi — xem ghi chú dưới):

> 📄 **Code ví dụ:** [`examples/01-src-app-app-component-ts-afterrender-voi-phases.ts`](examples/01-src-app-app-component-ts-afterrender-voi-phases.ts)

**Giải thích:**
- `afterNextRender(cb)` — chạy 1 lần sau render đầu tiên, log ra element `#wordBlock`.
- `afterRender(cb, { phase })` — phase `write` tô nền `green` khi đoán đúng, `red` khi sai.
- `AfterRenderRef` giữ trong biến `ref` — cleanup bằng `ref.destroy()` (không có chuyện `cb` nhận ref làm tham số — bản cũ README ghi nhầm vậy).
- Thứ tự thực thi phases: `earlyRead` → `write` → `mixedReadWrite` → `read`.

> ⚠️ *Demo này nên cập nhật (2 điểm, ghi chú — không sửa file src/):*
> 1. `{ phase: 'write' }` dùng **chuỗi**, trong khi `AfterRenderPhase` là numeric enum → TS báo lỗi; đúng phải là `{ phase: AfterRenderPhase.Write }`.
> 2. `package.json` của project là **Angular ^19.1.0**, không phải v17 — trên v19, `phase` đã deprecated (nhưng còn dùng được); comment trong file "`viewChild.required()` là v17.2 preview / v18 stable" cũng lệch — signal queries **stable từ v19**.

### `src/app/app.component.html` — Template Demo

Template demo minh họa input với visual feedback qua afterRender:

> 📄 **Code ví dụ:** [`examples/02-src-app-app-component-html-template-demo.html`](examples/02-src-app-app-component-html-template-demo.html)

**Cách hoạt động:**
1. User nhập text vào input → `word` signal cập nhật (một chiều `[ngModel]` + `(ngModelChange)`).
2. `success` computed tự so sánh với `secretWord` (`angular17`).
3. `afterRender` (phase `write`) chạy sau mỗi render cycle, đổi `backgroundColor` của `#wordBlock`: `green` khi đúng, `red` khi sai.
4. Dòng `{{word()}} - {{success()}}` hiển thị tiến trình; input có hiệu ứng focus glow bằng CSS transition trong `app.component.scss`.

> **Tóm gọn 1 câu:** Demo gõ "angular17" → khối chữ đổi nền đỏ thành xanh — một vòng `signal → computed → render → afterRender(write)` trọn vẹn.

---

## Use Cases thực tế

Mục này gom các mẫu code hay gặp nhất khi dùng bộ hooks này, mỗi mẫu một file trong `examples/`.

### 1. Initialize Third-party Library (Chart.js)

> 📄 **Code ví dụ:** [`examples/04-1-initialize-third-party-library.ts`](examples/04-1-initialize-third-party-library.ts) — `afterNextRender` + `viewChild()` trong constructor: init `new Chart(...)` đúng 1 lần sau render đầu.

### 2. ResizeObserver

> 📄 **Code ví dụ:** [`examples/05-2-resizeobserver.ts`](examples/05-2-resizeobserver.ts) — tạo `ResizeObserver` trong `afterNextRender`, observe phần tử từ signal query. ⚠️ *Thiếu bước `observer.disconnect()` — nên cập nhật* (xem mẫu đúng ở [Ví dụ ResizeObserver](#ví-dụ-thực-tế-setup-resizeobserver)).

### 3. Dynamic Styling với Signals (v17 style)

> 📄 **Code ví dụ:** [`examples/06-3-dynamic-styling-voi-signals-v17-style.ts`](examples/06-3-dynamic-styling-voi-signals-v17-style.ts) — đọc đã nói ở section phases.

> **Tóm gọn 1 câu:** Ba mẫu phổ biến nhất của bộ hooks này: init lib một lần, gắn observer một lần, và sync style theo signal mỗi render.

---

## Custom Inject Function

Mục này gợi ý một pattern đóng gói: bọc logic "chỉ chạy trên browser, sau render đầu tiên" vào một hàm tái sử dụng được.

- Helper một dòng bọc `afterNextRender(fn)` — tái sử dụng đoạn "browser-only setup" chung cho nhiều component:

Vì `afterNextRender` là function gốc chứ không phải method của component, bạn có thể gọi nó trong bất kỳ service/hàm tiện ích nào đang chạy trong injection context — tiện để gom các đoạn "browser-only setup" giống nhau giữa nhiều component.

> 📄 **Code ví dụ:** [`examples/07-custom-inject-function.ts`](examples/07-custom-inject-function.ts)

> **Tóm gọn 1 câu:** Hai hooks là function độc lập — muốn tái sử dụng logic setup-one-shot thì tự bọc thành helper, không cần thừa kế từ đâu.

---

## Lưu ý quan trọng

Mục này gom các luật chơi bắt buộc nhớ khi dùng bộ hooks này.

1. **Chỉ dùng trong injection context** — constructor, field initializer, hoặc lifecycle hook; ngoài contexts này thì truyền `options.injector`.
2. **Không hoạt động trên SSR** — hooks chỉ chạy trên browser; và component **không chắc đã hydrate xong** khi callback chạy.
3. **`afterNextRender`: chạy 1 lần** — lý tưởng cho third-party library init; đăng ký lại thì chạy lại.
4. **`afterEveryRender`: chạy mỗi render cycle** — dùng thận trọng vì performance; resource tạo trong callback phải dispose qua `DestroyRef.onDestroy`; dừng callback sớm bằng `AfterRenderRef.destroy()` (method duy nhất của ref).
5. **Mặc định auto-cleanup** — `manualCleanup: false` → Angular tự hủy đăng ký theo `DestroyRef` khi destroy; chỉ tự quản lý khi đặt `manualCleanup: true`.
6. **Tránh layout thrashing** — chia đúng phase: đọc trước, ghi sau (`earlyRead → write → mixedReadWrite → read`); v17 chỉ định qua `options.phase` (enum, không phải chuỗi), v18.1+ dùng object spec.
7. **Object spec `afterRender({write, read, ...})` là v18.1+**, không dùng cho ví dụ v17; `phase` deprecated từ v18.1 (có migration schematic).
8. **Từ v20 dùng `afterEveryRender`** — `afterRender` bị đổi tên và **gỡ hẳn, không còn alias**, `ng update` không tự migrate; `afterNextRender` giữ nguyên tên và stable.

> **Tóm gọn 1 câu:** Hooks chỉ sống trên client, trong injection context; chia đúng phase, dispose resource bằng `DestroyRef`, dừng sớm bằng `ref.destroy()` — và lên v20 thì nhớ đổi tên thành `afterEveryRender`.

---

## Cách chạy demo

Mục này hướng dẫn chạy project demo trong folder.

> 📄 **Code ví dụ:** [`examples/08-cach-su-dung.sh`](examples/08-cach-su-dung.sh)

- Hai lệnh duy nhất để chạy demo: cài dependencies rồi serve — sau đó mở browser và gõ mật khẩu demo:

Mở `http://localhost:4200`, gõ `angular17` vào input — khối `#wordBlock` đổi nền đỏ → xanh; Console in dòng "First render done, DOM ready: ..." đúng một lần.

> **Tóm gọn 1 câu:** `npm install && ng serve` rồi gõ đúng mật khẩu `angular17` để xem afterRender phase `write` tô màu.

---

## Tài liệu tham khảo

- [afterEveryRender — Angular API](https://angular.dev/api/core/afterEveryRender)
- [afterNextRender — Angular API](https://angular.dev/api/core/afterNextRender)
- [AfterRenderRef — Angular API](https://angular.dev/api/core/AfterRenderRef)
- [After render hooks — Angular Lifecycle Guide](https://angular.dev/guide/components/lifecycle)
- Lịch sử version: [Angular v16.2 release notes](https://github.com/angular/angular/releases/tag/16.2.0) · [v18.1 release notes](https://github.com/angular/angular/releases/tag/18.1.0) · [v20.0 changelog (rename + breaking)](https://github.com/angular/angular/releases/tag/20.0.0) · [PR #60999 — rename afterRender → afterEveryRender](https://github.com/angular/angular/pull/60999)
