# `afterRender` / `afterNextRender`

## Tổng quan

Angular 17 giới thiệu hai lifecycle hooks mới — `afterRender` và `afterNextRender` — giúp truy cập DOM sau khi render một cách an toàn. Đây là sự thay thế hiện đại cho `ngAfterViewInit`, hỗ trợ phases (giai đoạn) để tách biệt đọc/ghi DOM, tránh layout thrashing.

> Note version: trong v17 API chỉ là `afterRender(cb, {phase})` / `afterNextRender(cb)` — `cb` nhận `AfterRenderRef` để cleanup bằng `.destroy()`. Object spec `{write, read, mixedReadWrite, earlyRead}` là từ v18.1+. `viewChild.required()` là v17.2 preview / v18 stable (v17.0 dùng `viewChild()` + optional check). Từ v20 `afterRender` được rename thành `afterEveryRender` (giữ alias).

> **Tóm gọn 1 câu:** Hai hooks này cho bạn chạm DOM sau khi Angular vẽ xong — thay thế an toàn cho `ngAfterViewInit` trong nhiều use cases.

## Cấu trúc files

```
4_afterRender-afterNextRender/
├── src/
│   ├── app/
│   │   ├── app.component.html    # Template demo — input với visual feedback
│   │   ├── app.component.ts      # Component dùng afterRender với phases
│   │   ├── app.component.scss    # Styles
│   │   ├── app.config.ts         # App configuration
│   │   └── app.routes.ts         # Routes
│   ├── main.ts
│   ├── styles.scss
│   └── index.html
├── angular.json
└── package.json
```

## Chi tiết từng file

### `src/app/app.component.ts` — AfterRender với Phases (v17 style)

Demonstrates `afterRender(cb, {phase})` và `afterNextRender(cb)` — object spec `{write, read, ...}` là từ v18.1+, không dùng cho ví dụ v17:

> 📄 **Code ví dụ:** [`examples/01-src-app-app-component-ts-afterrender-voi-phases.ts`](examples/01-src-app-app-component-ts-afterrender-voi-phases.ts)

**Giải thích:**
- `afterNextRender(cb)` — Chạy 1 lần sau render đầu tiên
- `afterRender(cb, {phase})` — Ghi vào DOM (phase `write`) / đọc DOM (phase `read`, `earlyRead`, `mixedReadWrite`)
- Luôn giữ `AfterRenderRef` để `.destroy()` khi cleanup
- Thứ tự thực thi: `earlyRead` → `write` → `mixedReadWrite` → `read`

### `src/app/app.component.html` — Template Demo

Template demo minh họa input với visual feedback qua afterRender:

> 📄 **Code ví dụ:** [`examples/02-src-app-app-component-html-template-demo.html`](examples/02-src-app-app-component-html-template-demo.html)

**Cách hoạt động:**
1. User nhập text vào input → `word` signal cập nhật
2. `success` computed tự động so sánh với `secretWord`
3. `afterRender` callback chạy sau mỗi render cycle
4. Background color chuyển sang `green` khi đúng, `red` khi sai
5. Width animation chạy mượt mà qua RxJS `interval`

## So sánh `afterRender` vs `afterNextRender`

Mục này nói về khác biệt giữa hai hooks anh em: một cái chạy mỗi render, một cái chạy một lần. Đọc để chọn đúng hook cho đúng việc.

| Aspect | `afterRender` | `afterNextRender` |
|--------|---------------|-------------------|
| Số lần chạy | Mỗi render cycle | Chỉ 1 lần (render tiếp theo) |
| Use case | Reactive DOM updates | Library init, setup observers |
| Performance | Sử dụng thận trọng | An toàn cho mọi use case |
| Ví dụ | Auto-resize elements | Initialize Chart.js, IntersectionObserver |

> **Cách đọc bảng này:** dòng đầu tiên (Số lần chạy) là khác biệt gốc, các dòng còn lại là hệ quả của nó — hook chạy mãi thì phải thận trọng, hook chạy một lần thì nhẹ nhàng.

> **Tóm gọn 1 câu:** `afterNextRender` là "tiệc một lần" cho init thư viện, `afterRender` là "trực ca mỗi render" — dùng thì nhớ `.destroy()`.

## Các phases trong `afterRender`

Mục này nói về cách chia công việc đọc/ghi DOM thành các giai đoạn có thứ tự. Đọc để tránh layout thrashing — kiểu đo–ghi–đo–ghi loạn xạ làm trang giật.

### Render Cycle

`afterRender` (với phases) là hook detect DOM đã render xong.

```
Component update (signal thay đổi)
    │
    ▼
Angular Change Detection
    │
    ▼
DOM update (render)
    │
    ▼
afterRender phases chạy theo thứ tự:
    │
    ├── ① earlyRead        — Đọc DOM trước khi ghi (measurements)
    ├── ② write            — Ghi vào DOM (style, attributes)
    ├── ③ mixedReadWrite   — Đọc và ghi xen kẽ
    └── ④ read             — Đọc DOM sau khi ghi xong ✅ DOM 100% stable
```

```
Thứ tự thực thi: earlyRead → write → mixedReadWrite → read
```

### Phase nào "đúng nhất" để biết DOM render 100%?

| Phase | Khi nào dùng |
|-------|---------------|
| `earlyRead` | Đo kích thước element **trước khi** thay đổi |
| `write` | Ghi vào DOM, nhưng DOM chưa hoàn tất |
| `read` | ✅ DOM đã render xong, **an toàn để đọc** (measurements, positions) |

> **Cách đọc bảng này:** đọc theo thứ tự dòng vì phases chạy lần lượt — dòng `read` là điểm đến an toàn cuối cùng khi bạn cần đo DOM chính xác.

Ví von: ba phases như ba lượt trong một ván sửa nhà — `earlyRead` là đi đo đạc trước, `write` là thợ vào khoan đóng, `read` là nghiệm thu khi mọi thứ đã đứng yên.

> **Tóm gọn 1 câu:** Muốn đọc DOM chính xác thì đợi phase `read` — giai đoạn cuối khi DOM đã đứng yên hoàn toàn.

### Ví dụ thực tế (v17: callback + `options.phase` — object spec là v18.1+)

> 📄 **Code ví dụ:** [`examples/03-vi-du-thuc-te-v17-callback-options-phase.ts`](examples/03-vi-du-thuc-te-v17-callback-options-phase.ts)

### Parameter Passing Between Phases (v18.1+ object spec — chỉ để tham khảo)

> Trong v17 không có parameter passing giữa phases vì mỗi `afterRender(cb, {phase})` là độc lập. Từ v18.1+ object spec `afterRender({earlyRead, write, read})` mới cho phép return value của phase trước truyền vào phase sau.

## Use Cases thực tế

### 1. Initialize Third-party Library

> 📄 **Code ví dụ:** [`examples/04-1-initialize-third-party-library.ts`](examples/04-1-initialize-third-party-library.ts)

### 2. ResizeObserver

> 📄 **Code ví dụ:** [`examples/05-2-resizeobserver.ts`](examples/05-2-resizeobserver.ts)

### 3. Dynamic Styling với Signals (v17 style)

> 📄 **Code ví dụ:** [`examples/06-3-dynamic-styling-voi-signals-v17-style.ts`](examples/06-3-dynamic-styling-voi-signals-v17-style.ts)

## Custom Inject Function

Có thể đóng gói OnInit logic vào custom inject function:

> 📄 **Code ví dụ:** [`examples/07-custom-inject-function.ts`](examples/07-custom-inject-function.ts)

## Lưu ý quan trọng

Mục này gom các luật chơi bắt buộc nhớ khi dùng hai hooks này.

1. **Chỉ dùng trong injection context** — Constructor hoặc field initializer
2. **Không hoạt động trên SSR** — Chỉ chạy trên client-side
3. **`afterNextRender`: chạy 1 lần** — Lý tưởng cho third-party library init
4. **`afterRender`: chạy mỗi render cycle** — Dùng thận trọng vì performance, luôn giữ `AfterRenderRef` để `.destroy()` khi cleanup (tránh leak `interval().subscribe()` trong callback)
5. **Tránh layout thrashing** — Đọc trước, ghi sau trong các phases riêng (v17: qua `options.phase`)
6. **Object spec `afterRender({write, read, ...})` là v18.1+**, không dùng cho ví dụ v17
7. **Từ v20 `afterRender` rename thành `afterEveryRender`** (giữ alias `afterRender`)

> **Tóm gọn 1 câu:** Hai hooks chỉ sống trên client trong injection context — chia đúng phase đọc/ghi và luôn `.destroy()` để không leak.

## Cách sử dụng

> 📄 **Code ví dụ:** [`examples/08-cach-su-dung.sh`](examples/08-cach-su-dung.sh)

## Tài liệu tham khảo

- [Angular afterRender API](https://angular.dev/api/core/afterRender)
- [Angular afterNextRender API](https://angular.dev/api/core/afterNextRender)
- [afterRender & afterNextRender Hooks](https://medium.com/@amosisaila/angular-afterrender-afternextrender-new-phases-api-ddf2432455e2)