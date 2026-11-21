# Signals-Based Performance — Fine-grained Reactivity & Zoneless

> Nguồn: https://angular.dev/guide/signals — https://angular.dev/guide/zoneless — https://angular.dev/best-practices/skipping-subtrees

## Ý tưởng cốt lõi

Mục này giải thích "trái tim" của tối ưu hiệu năng v22: signals đổi cách Angular biết cái gì cần vẽ lại. Đọc để hiểu tại sao cả hệ sinh thái đang chuyển hẳn sang signals + zoneless.

Change detection cổ điển quét **toàn bộ component tree** mỗi lần có sự kiện. Hãy ví von như tòa nhà chung cư: có chuông cửa nhà nào reo là cả tòa nhà bật đèn soi. Signals đổi cách chơi: mỗi chỗ đọc dữ liệu trong template được **đăng ký chính xác** với signal đã đọc — khi signal thay đổi, chỉ những chỗ đó được tính lại và render lại, giống như chỉ căn hộ có khách mới sáng đèn:

```
Zone.js:     mọi event → quét toàn bộ cây → tìm chỗ đổi → patch DOM
Signals:     signal.set() → chỉ graph phụ thuộc bị ảnh hưởng → patch DOM nhỏ nhất
```

Đây là lý do Angular chuyển hẳn sang signals + zoneless: **fine-grained reactivity** — chi phí change detection tỉ lệ với phần UI thực sự thay đổi, không còn tỉ lệ với tổng số component.

> **Tóm gọn 1 câu:** Signals biến change detection từ "quét cả tòa nhà" thành "chỉ sáng đúng căn phòng có người" — chi phí render tỉ lệ với phần UI thật sự đổi.

## Các building block hiệu năng

Mục này giới thiệu bốn viên gạch nền của hệ signals. Đọc từng viên để biết dùng công cụ nào cho loại state nào.

### 1. `signal()` — state gốc

> 📄 **Code ví dụ:** [`examples/01-1-signal-state-goc.ts`](examples/01-1-signal-state-goc.ts)

Gọi `count()` trong template là **đăng ký phụ thuộc** — không cần `OnPush`, không cần `markForCheck`.

> **Tóm gọn 1 câu:** `signal()` là viên gạch đầu tiên — nơi đọc là nơi đăng ký, gọi `count()` trong template tức là Angular tự biết phải render lại chỗ nào khi nó đổi.

### 2. `computed()` — tính lại đúng chỗ cần

Mục này nói về "giá trị phái sinh có nhớ": tính lại chỉ khi nguyên liệu đổi. Đọc để thấy vì sao `computed()` rẻ hơn getter thường.

`computed()` cache kết quả và **chỉ tính lại khi dependency thực sự đổi**:

> 📄 **Code ví dụ:** [`examples/02-2-computed-tinh-lai-ung-cho-can.ts`](examples/02-2-computed-tinh-lai-ung-cho-can.ts)

So sánh với getter thường (mỗi lần CD chạy sẽ tính lại toàn bộ) — computed tiết kiệm hẳn phần tính toán thừa.

> **Tóm gọn 1 câu:** `computed()` giống nồi cơm điện giữ ấm — nấu lại chỉ khi hết cơm, chứ không nấu lại mỗi lần ai đó mở nắp.

### 3. `input()` / `output()` — component graph gọn

Mục này nói về cách truyền dữ liệu vào/ra component bằng signal. Đọc để thấy nó xử lý "từ gốc" cái cạm bẫy mutate input của `@Input` cũ.

> 📄 **Code ví dụ:** [`examples/03-3-input-output-component-graph-gon.ts`](examples/03-3-input-output-component-graph-gon.ts)

Signal input chỉ kích hoạt render khi **reference** đổi — thay thế phần lớn cạm bẫy mutation của `@Input` cũ.

> **Tóm gọn 1 câu:** `input()`/`output()` là phiên bản signal của "cửa vào/cửa ra" component — chỉ render khi reference thật sự đổi, khỏi sợ mutate ngầm.

### 4. `linkedSignal` — state phụ thuộc

Mục này giới thiệu viên gạch cuối: state mà giá trị "bám theo" một state khác. Đọc để biết dùng khi nào.

> 📄 **Code ví dụ:** [`examples/04-4-linkedsignal-state-phu-thuoc.ts`](examples/04-4-linkedsignal-state-phu-thuoc.ts)

> **Tóm gọn 1 câu:** `linkedSignal` là state "đi theo" — nguồn đổi thì nó tự đặt lại giá trị hợp lệ, khỏi viết effect để đồng bộ tay.

## So sánh với các kỹ thuật cũ

Mục này là bảng "dịch giả" từ code cũ sang code signals. Đọc ngang từng dòng để biết cú pháp cũ thay bằng gì và được gì về hiệu năng.

| Kỹ thuật cũ | Thay bằng signal | Lợi ích hiệu năng |
|---|---|---|
| `@Input()` + `ngOnChanges` | `input()`, `computed()` | Không chạy code thừa khi input không đổi thật |
| `async` pipe + BehaviorSubject | `toSignal()` / `resource()` | Bỏ subscribe/unsubscribe, tự track |
| `markForCheck()` tay | `signal.set()` | Không quét cả ancestor chain |
| Zone.js quét toàn cây | Zoneless + signal | Không có overhead zone, render đúng chỗ |
| `ngDoCheck` hack | `effect()`/`computed()` | Chạy đúng lúc, tránh CD storm |

> **Cách đọc bảng này:** đọc ngang từng dòng — cột 1 là cách viết cũ quen thuộc, cột 2 là "người kế nhiệm" signal, cột 3 nêu bạn được gì về hiệu năng khi đổi.

> **Tóm gọn 1 câu:** Bảng này là bản đồ chuyển đổi: mỗi kỹ thuật tối ưu thời Zone.js đều đã có người kế nhiệm signals gọn nhẹ hơn.

## RxJS ↔ Signals: dùng đúng công cụ

Mục này chặn ngay câu hỏi "vậy bỏ RxJS luôn?": chưa — mỗi công cụ có sân riêng. Đọc để biết khi nào dùng cái nào.

- **State + derived state** → `signal`/`computed` (sync, push-based, fine-grained).
- **Luồng sự kiện async** (debounce, retry, stream) → RxJS, rồi chuyển sang signal bằng `toSignal`.
- **Async data fetch** → `resource`/`httpResource` (stable từ v22) — có loading/error state sẵn.

> 📄 **Code ví dụ:** [`examples/05-rxjs-signals-dung-ung-cong-cu.ts`](examples/05-rxjs-signals-dung-ung-cong-cu.ts)

> **Tóm gọn 1 câu:** Signal lo state đồng bộ, RxJS lo dòng sự kiện async, `resource` lo fetch — đúng việc đúng người là hiệu năng đẹp.

## Zoneless: bỏ overhead cuối cùng

Mục này nói về mảnh ghép cuối: bỏ hẳn Zone.js. Đọc để hiểu zoneless cho lại gì ngoài việc "không quét thừa".

Từ v21 zoneless là mặc định, v22 tiếp tục chuẩn hóa — bỏ Zone.js nghĩa là:

- Bundle nhẹ hơn (không zone.js ~40KB gzipped gồm cả patch monkey).
- Mọi update đi qua **signal graph** → Angular biết chính xác cái gì đổi.
- `setTimeout`/Promise/timer ngoài template **không** gây re-render thừa.

> Ví von: bỏ Zone.js giống như sa thải "trọng tài" chạy quanh ghi chép mọi động tĩnh — giờ mỗi người tự báo cáo khi mình có việc, hết cảnh báo động thời giả.

> 📄 **Code ví dụ:** [`examples/06-zoneless-bo-overhead-cuoi-cung.ts`](examples/06-zoneless-bo-overhead-cuoi-cung.ts)

> App cũ có zone: migration `ng generate @angular/core:zoneless` (schematic chuyển đổi từng bước). Trước khi bỏ Zone, đảm bảo mọi nơi update state đều qua signal hoặc gọi `markForCheck` đúng chỗ.

> **Tóm gọn 1 câu:** Zoneless là mảnh ghép cuối: bớt ~40KB bundle, không còn "trọng tài" quét mọi động tĩnh — mọi update đi thẳng qua signal graph.

## Pattern hiệu năng điển hình với signals

Mục này là "công thức nấu nhanh": bốn pattern thực chiến dùng signals để tối ưu. Đọc và áp dụng theo thứ tự xuất hiện.

### 1. `computed` cho derived state — tránh tính lại trong template

> 📄 **Code ví dụ:** [`examples/07-1-computed-cho-derived-state-tranh-tinh-lai.ts`](examples/07-1-computed-cho-derived-state-tranh-tinh-lai.ts)

### 2. `@for` + `track` — cho phép Angular tái sử dụng DOM node

> 📄 **Code ví dụ:** [`examples/08-2-for-track-cho-phep-angular-tai-su.html`](examples/08-2-for-track-cho-phep-angular-tai-su.html)

Kết hợp `track` đúng + signal list → khi 1 row đổi, chỉ row đó re-render. Hãy hình dung mỗi row đeo thẻ tên: danh sách xáo trộn thì Angular đọc thẻ tên để biết ai ở đâu, chỉ dời đúng người đổi chỗ.

### 3. `untracked` — đọc signal không tạo phụ thuộc

Mục này giải thích kỹ thuật "đọc lén" signal. Đọc để biết khi nào bạn cần giá trị mà không muốn bị "dính" vào danh sách phụ thuộc.

> 📄 **Code ví dụ:** [`examples/09-3-untracked-oc-signal-khong-tao-phu-thuoc.ts`](examples/09-3-untracked-oc-signal-khong-tao-phu-thuoc.ts)

> **Tóm gọn 1 câu:** `untracked` là đọc giá trị "một lần, không đăng ký" — lấy số liệu để tính toán khác mà không muốn hiện tại re-run khi nó đổi.

### 4. `@defer` — chia nhỏ bundle theo tương tác

Mục này nói về tối ưu ở tầng tải: không render/tải gì cả cho tới khi người dùng cần. Đọc để kết hợp lazy loading với hệ signals.

> 📄 **Code ví dụ:** [`examples/10-4-defer-chia-nho-bundle-theo-tuong-tac.html`](examples/10-4-defer-chia-nho-bundle-theo-tuong-tac.html)

> **Tóm gọn 1 câu:** Bốn pattern trên là bộ công thức chuẩn: computed cho phái sinh, track cho list, untracked cho đọc lén, `@defer` cho tải đúng lúc.

## Đo lường trước — sau

Mục này nhắc một nguyên tắc làm hiệu năng: không đo thì đừng tối ưu. Đọc để có ba cách đo cụ thể trước và sau mỗi đợt thay đổi.

1. **Angular DevTools** (extension Chrome) → tab *Change Detection*: đếm số lần quét từng component.
2. `ng build` → so sánh **initial bundle size** trước/sau khi bỏ Zone.js.
3. Performance tab của Chrome: đo INP/LCP trước và sau khi zoneless — target là event handling không block main thread lâu.

> **Tóm gọn 1 câu:** Hiệu năng là môn đo đạc chứ không phải cảm tính — DevTools đếm lần quét, bundle size đo khối lượng, Chrome Performance đo thời gian thực.

## Checklist

Mục này là "soi lại trước khi gật đầu" — đủ các dòng dưới là app của bạn đã hưởng trọn signals + zoneless.

- [ ] State dùng `signal`, derived dùng `computed` — không dùng property thường cho render.
- [ ] Đã bỏ Zone.js (zoneless) — mọi update state qua signal.
- [ ] Không còn `markForCheck()` tay trong code mới.
- [ ] `@for` luôn có `track`, list lớn có virtual scroll.
- [ ] Đo bằng DevTools trước và sau mỗi tối ưu.

> **Tóm gọn 1 câu:** State qua signal, zoneless mặc định, `@for` có `track`, và luôn đo trước sau — đó là bộ tiêu chuẩn hiệu năng v22.

## Tham khảo

- [Signals — angular.dev](https://angular.dev/guide/signals)
- [Zoneless change detection](https://angular.dev/guide/zoneless)
- [Skipping subtrees](https://angular.dev/best-practices/skipping-subtrees)
- [NgRx SignalStore — state lớn trên signals](https://ngrx.io/guide/signals/signal-store)
