# `afterRender` / `afterNextRender`

## Tổng quan

Angular 17 giới thiệu hai lifecycle hooks mới — `afterRender` và `afterNextRender` — giúp truy cập DOM sau khi render một cách an toàn. Đây là sự thay thế hiện đại cho `ngAfterViewInit`, hỗ trợ phases (giai đoạn) để tách biệt đọc/ghi DOM, tránh layout thrashing.

> Note version: trong v17 API chỉ là `afterRender(cb, {phase})` / `afterNextRender(cb)` — `cb` nhận `AfterRenderRef` để cleanup bằng `.destroy()`. Object spec `{write, read, mixedReadWrite, earlyRead}` là từ v18.1+. `viewChild.required()` là v17.2 preview / v18 stable (v17.0 dùng `viewChild()` + optional check). Từ v20 `afterRender` được rename thành `afterEveryRender` (giữ alias).

> **Tóm gọn 1 câu:** Hai hooks này cho bạn chạm DOM sau khi Angular vẽ xong — thay thế an toàn cho `ngAfterViewInit` trong nhiều use cases.

---

## `afterRender` — Chạy sau MỖI lần render

### Vấn đề nó giải quyết

Trong Angular, khi bạn cần **thao tác trực tiếp với DOM** (không phải qua template), bạn thường gặp vấn đề:

```
Change Detection → Component render → DOM update → ???
```

Angular không cung cấp hook nào để bạn biết "DOM đã update xong chưa". Các lifecycle cũ như `ngAfterViewInit` chỉ chạy 1 lần khi view khởi tạo, nhưng nếu data thay đổi sau đó, bạn không biết khi nào DOM được cập nhật.

`afterRender` giải quyết bằng cách: **sau mỗi lần Angular render xong, nó gọi callback của bạn.**

### Cách dùng cơ bản

```ts
import { Component, afterRender } from '@angular/core';

@Component({
  selector: 'app-example',
  template: `
    <div #container class="scroll-container">
      <div *ngFor="let item of items">{{ item }}</div>
    </div>
  `
})
export class ExampleComponent {
  items = ['A', 'B', 'C'];

  ngAfterViewInit() {
    // Đăng ký callback — nó sẽ chạy sau MỖI lần render
    afterRender(() => {
      // DOM đã được Angular cập nhật xong
      // Giờ bạn có thể thao tác trực tiếp
      const container = document.querySelector('.scroll-container');
      container?.scrollTo({ left: 100, behavior: 'smooth' });
    });
  }
}
```

### Điều gì xảy ra từng bước

```
1. User click → data thay đổi
2. Angular chạy Change Detection
3. Angular render template → DOM được update
4. ✅ afterRender callback chạy ← bạn ở đây!
5. Bạn thao tác DOM (scroll, animate, measure...)
```

### Cleanup function

`afterRender` trả về một function để hủy đăng ký:

```ts
ngAfterViewInit() {
  const cleanup = afterRender(() => {
    // callback
  });

  // Sau này muốn dừng không chạy nữa:
  cleanup();
}
```

### Khi nào thực sự cần?

| Tình huống | Dùng `afterRender` |
|---|---|
| Tích hợp thư viện chart (Chart.js, D3) | ✅ |
| Scroll tự động xuống cuối danh sách | ✅ |
| Animation không phải CSS/Triggers | ✅ |
| Đo kích thước element (`getBoundingClientRect`) | ✅ |
| Focus input sau khi render | ✅ |
| Chỉ cần hiển thị data qua template | ❌ (dùng template binding bình thường) |

### Ví dụ thực tế: Auto-scroll danh sách

```ts
@Component({
  template: `
    <div #chatWindow class="chat">
      <div *ngFor="let msg of messages">{{ msg }}</div>
    </div>
  `
})
export class ChatComponent {
  @ViewChild('chatWindow') chatWindow!: ElementRef;
  messages: string[] = [];

  ngAfterViewInit() {
    afterRender(() => {
      // Mỗi lần messages thay đổi → Angular render → sau đó scroll xuống
      const el = this.chatWindow.nativeElement;
      el.scrollTop = el.scrollHeight;
    });
  }

  addMessage(text: string) {
    this.messages.push(text); // → trigger render → afterRender chạy → auto-scroll
  }
}
```

### Lưu ý quan trọng

1. **Callback chạy sau mỗi render** — đừng làm việc nặng ở đây, nó sẽ chạy liên tục
2. **Không thay đổi state** trong callback — sẽ trigger render mới → vòng lặp vô hạn
3. **Không thay thế `ngAfterViewInit`** — nó là bổ sung, dùng cho trường hợp cần DOM sau render
4. **Chỉ chạy trong browser** — SSR không có DOM nên callback không chạy

---

## `afterNextRender` — Chạy 1 lần sau render tiếp theo

### Vấn đề nó giải quyết

`afterNextRender` giải quyết một tình huống đơn giản hơn: **bạn cần chạy một callback đúng 1 lần sau khi DOM được render xong**.

Thay vì dùng `ngAfterViewInit` + `setTimeout` hack, giờ bạn có thể đăng ký một callback an toàn, biết chính xác khi nào DOM đã sẵn sàng.

### Cách dùng cơ bản

```ts
import { Component, afterNextRender } from '@angular/core';

@Component({
  selector: 'app-example',
  template: `<div #chartContainer></div>`
})
export class ExampleComponent {
  @ViewChild('chartContainer') chartContainer!: ElementRef;

  ngAfterViewInit() {
    // Chạy ĐÚNG 1 LẦN sau render đầu tiên
    afterNextRender(() => {
      // DOM đã sẵn sàng — init thư viện bên thứ 3
      const container = this.chartContainer.nativeElement;
      new Chart(container, { /* config */ });
    });
  }
}
```

### Điều gì xảy ra từng bước

```
1. Component khởi tạo → ngAfterViewInit chạy
2. afterNextRender đăng ký callback
3. Angular render template → DOM được tạo
4. ✅ afterNextRender callback chạy ← bạn ở đây! (chỉ 1 lần)
5. Bạn init thư viện, setup observer, đo kích thước...
```

### Cleanup function

`afterNextRender` cũng trả về một cleanup function. Nhưng tại sao? Có **2 trường hợp** xảy ra:

#### Trường hợp 1: Component render xong → callback chạy ✅

```
User click → data thay đổi → Angular render → afterNextRender callback chạy
```

Đây là trường hợp bình thường, callback chạy 1 lần rồi xong. Không cần cleanup.

#### Trường hợp 2: Component bị destroy TRƯỚC khi render xong ⚠️

```
User click → data thay đổi → Component bị destroy (navigate đi chỗ khác) → Angular render → ???
```

Trong trường hợp này:
- `afterNextRender` đã đăng ký callback
- Nhưng component bị destroy **trước khi** DOM render xong
- Callback **không bao giờ chạy**
- Nhưng nếu trong callback có `interval().subscribe()` hoặc resource nặng → **memory leak!**

### Ví dụ cụ thể

```ts
ngAfterViewInit() {
  const cleanup = afterNextRender(() => {
    // Nếu callback này chạy → interval chạy mãi → leak!
    interval(1000).subscribe(() => {
      console.log('Tick');
    });
  });

  // Nếu component bị destroy trước khi render xong:
  // → callback không chạy
  // → interval không được subscribe
  // → Nhưng nếu callback ĐÃ chạy rồi thì interval vẫn chạy → leak!
  
  // Cleanup function giúp đảm bảo:
  cleanup(); // Hủy đăng ký callback
}
```

### So sánh cleanup giữa 2 hooks

| Hook | Cleanup cần thiết? | Lý do |
|---|---|---|
| `afterRender` | ✅ **Luôn luôn** | Chạy mỗi render → callback có thể chạy nhiều lần → leak nếu không destroy |
| `afterNextRender` | ⚠️ **Thỉnh thoảng** | Chỉ chạy 1 lần, nhưng nếu callback đã chạy rồi mà component destroy → leak |

### Tóm lại

- `afterRender` → cleanup **bắt buộc** vì callback chạy liên tục
- `afterNextRender` → cleanup **nên có** để an toàn, dù ít khi cần hơn

Thực tế, `afterNextRender` ít khi leak hơn vì nó chỉ chạy 1 lần, nhưng best practice là vẫn giữ cleanup function để phòng trường hợp edge case.

### Khi nào thực sự cần?

| Tình huống | Dùng `afterNextRender` |
|---|---|
| Init thư viện chart (Chart.js, D3, Leaflet) | ✅ |
| Setup IntersectionObserver | ✅ |
| Đo kích thước element lần đầu | ✅ |
| Focus input lần đầu tiên | ✅ |
| Scroll đến element sau render | ✅ |
| Callback chạy mỗi render | ❌ (dùng `afterRender`) |

### Ví dụ thực tế: Init Chart.js

```ts
@Component({
  template: `<canvas #chartCanvas></canvas>`
})
export class ChartComponent {
  @ViewChild('chartCanvas') chartCanvas!: ElementRef;

  ngAfterViewInit() {
    afterNextRender(() => {
      // Chỉ chạy 1 lần — Chart.js chỉ cần init 1 lần
      const canvas = this.chartCanvas.nativeElement;
      new Chart(canvas, {
        type: 'bar',
        data: {
          labels: ['T1', 'T2', 'T3'],
          datasets: [{
            data: [10, 20, 30]
          }]
        }
      });
    });
  }
}
```

### Ví dụ thực tế: Setup ResizeObserver

```ts
@Component({
  template: `<div #resizable class="box"></div>`
})
export class ResizableComponent {
  @ViewChild('resizable') resizable!: ElementRef;

  ngAfterViewInit() {
    afterNextRender(() => {
      const el = this.resizable.nativeElement;

      // Setup observer — chỉ cần chạy 1 lần
      const observer = new ResizeObserver(entries => {
        for (const entry of entries) {
          console.log('Kích thước:', entry.contentRect);
        }
      });

      observer.observe(el);

      // Cleanup khi component destroy
      this.destroyRef?.destroy(() => observer.disconnect());
    });
  }
}
```

### Ví dụ thực tế: Scroll đến element sau render

```ts
@Component({
  template: `
    <div *ngFor="let item of items; let i = index"
         [id]="'item-' + i">
      {{ item }}
    </div>
    <button (click)="scrollToLast()">Cuộn xuống cuối</button>
  `
})
export class ScrollComponent {
  items = ['A', 'B', 'C', 'D', 'E'];

  scrollToLast() {
    afterNextRender(() => {
      // DOM đã có item cuối cùng → scroll đến đó
      const lastItem = document.getElementById('item-4');
      lastItem?.scrollIntoView({ behavior: 'smooth' });
    });
  }
}
```

### Lưu ý quan trọng

1. **Chạy đúng 1 lần** — không phải mỗi render, nên không lo performance
2. **Có thể gọi từ bất kỳ đâu trong injection context** — không chỉ `ngAfterViewInit`
3. **Nếu component bị destroy trước khi render xong** — callback không chạy, nhưng cleanup function vẫn hữu ích
4. **Chỉ chạy trong browser** — SSR không có DOM nên callback không chạy
5. **Lý tưởng cho third-party library init** — Chart.js, D3, Leaflet, map libraries..."}]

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