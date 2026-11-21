# Zoneless Change Detection

## Tổng quan

Zoneless là một experimental feature trong Angular 18 cho phép chạy ứng dụng **không cần zone.js** — thư viện truyền thống chịu trách nhiệm kích hoạt change detection. Mục tiêu là loại bỏ overhead của zone.js, giúp ứng dụng nhanh hơn và developer có kiểm soát tốt hơn về thời điểm change detection xảy ra. Hãy hình dung zone.js như một bảo vệ đứng cửa canh mọi động tĩnh (click, timer, HTTP...) rồi chạy vào báo Angular; zoneless thì dứt với bảo vệ đó — developer và Signals tự quyết khi nào cần báo.

> Change detection has always been a hot topic, and it's no wonder – it's one of the core concepts of any framework.

### Vấn đề với Zone.js

- **Performance overhead**: Patch tất cả async operations (HTTP, events, timers), thêm chi phí không cần thiết
- **Debugging complexity**: Zone.js sửa đổi cách async hoạt động, khiến debug khó khăn hơn
- **Unnecessary change detection**: Change detection chạy ngay cả khi state không thay đổi
- **Compatibility issues**: Một số modern browser APIs và third-party libraries không hoạt động tốt với zone.js

### Zoneless giải quyết vấn đề gì?

- Loại bỏ zone.js → ứng dụng gọn gàng hơn, nhanh hơn
- Developer kiểm soát thời điểm chạy change detection
- Kết hợp với Signals để tự động cập nhật UI mà không cần gọi thủ công

> **Tóm gọn 1 câu:** Zoneless đuổi "bảo vệ canh cửa" zone.js ra khỏi app — nhẹ hơn, dễ debug hơn, đổi lấy trách nhiệm tự báo Angular khi cần vẽ lại.

## Cấu trúc files

```
1_zoneless/
├── src/
│   ├── app/
│   │   ├── app.component.ts              # Root component - demo 3 scenarios
│   │   ├── app.routes.ts                 # Routes
│   │   ├── config/
│   │   │   └── app.config.ts             # Cấu hình zoneless provider
│   │   ├── components/
│   │   │   ├── click-event/
│   │   │   │   └── click-event.component.ts    # Demo: click event binding
│   │   │   ├── http-request/
│   │   │   │   └── http-request.component.ts   # Demo: HTTP request
│   │   │   └── set-interval/
│   │   │       └── set-interval.component.ts   # Demo: setInterval async
│   │   └── services/
│   │       └── todo.service.ts            # Todo service với mock data
│   ├── index.html
│   ├── main.ts                            # Bootstrap
│   └── styles.scss
├── zonejs.md                              # Zone.js notes
├── angular.json
└── package.json
```

## Chi tiết từng file

### `src/app/config/app.config.ts` — Cấu hình Zoneless

Đây là file quan trọng nhất, nơi kích hoạt zoneless mode bằng cách sử dụng `provideExperimentalZonelessChangeDetection()` thay vì `provideZoneChangeDetection()`.

> 📄 **Code ví dụ:** [`examples/01-src-app-config-app-config-ts-cau-hinh.ts`](examples/01-src-app-config-app-config-ts-cau-hinh.ts)

**Giải thích:**
- `provideExperimentalZonelessChangeDetection()` — kích hoạt change detection không cần zone.js
- Khi dùng zoneless, Angular sẽ **không tự động** chạy change detection sau mỗi async operation
- Developer cần chủ động gọi `ChangeDetectorRef.detectChanges()` hoặc sử dụng Signals

### `src/app/app.component.ts` — Root Component

Demo 3 scenarios khác nhau: click event, setInterval, và HTTP request — tất cả đều chạy trong zoneless mode.

> 📄 **Code ví dụ:** [`examples/02-src-app-app-component-ts-root-component.ts`](examples/02-src-app-app-component-ts-root-component.ts)

**Giải thích:**
- Component sử dụng `ChangeDetectionStrategy.OnPush` kết hợp zoneless
- Các method `detectChanges()` bị comment out — trong zoneless mode, Angular không tự động detect
- Signal sẽ là giải pháp tốt hơn để tự động trigger change detection

### `src/app/components/click-event/click-event.component.ts` — Click Event Demo

So sánh 2 cách xử lý click: Angular Event Binding vs Vanilla JS addEventListener.

> 📄 **Code ví dụ:** [`examples/03-src-app-components-click-event-click-event-component.ts`](examples/03-src-app-components-click-event-click-event-component.ts)

**Giải thích:**
- **Event Binding `(click)`** — Angular tự động detect changes (kể cả trong zoneless mode vì Angular zoneless hỗ trợ event binding)
- **Vanilla JS addEventListener** — Không qua Angular, cần gọi `detectChanges()` thủ công

### `src/app/components/set-interval/set-interval.component.ts` — Interval Demo

Component nhận `@Input` tick từ parent, minh họa việc zoneless không tự động detect khi giá trị thay đổi qua setInterval.

> 📄 **Code ví dụ:** [`examples/04-src-app-components-set-interval-set-interval-component.ts`](examples/04-src-app-components-set-interval-set-interval-component.ts)

### `src/app/components/http-request/http-request.component.ts` — HTTP Request Demo

Component hiển thị danh sách todos với `@for` control flow, sử dụng event emission để trigger HTTP request từ parent.

> 📄 **Code ví dụ:** [`examples/05-src-app-components-http-request-http-request-component.ts`](examples/05-src-app-components-http-request-http-request-component.ts)

### `src/app/services/todo.service.ts` — Todo Service

Service trả về mock data với delay 1.5s, mô phỏng HTTP request.

> 📄 **Code ví dụ:** [`examples/06-src-app-services-todo-service-ts-todo-service.ts`](examples/06-src-app-services-todo-service-ts-todo-service.ts)

## Cách kích hoạt Zoneless

Mục này nói về 4 bước chuyển app sang zoneless. Đọc theo thứ tự bước 1 → 4.

### Bước 1: Loại bỏ zone.js

> 📄 **Code ví dụ:** [`examples/07-buoc-1-loai-bo-zone-js.sh`](examples/07-buoc-1-loai-bo-zone-js.sh)

### Bước 2: Bootstrap không có zone.js

> 📄 **Code ví dụ:** [`examples/08-buoc-2-bootstrap-khong-co-zone-js.ts`](examples/08-buoc-2-bootstrap-khong-co-zone-js.ts)

### Bước 3: Trigger change detection thủ công

**Sử dụng ChangeDetectorRef:**
> 📄 **Code ví dụ:** [`examples/09-buoc-3-trigger-change-detection-thu-cong.ts`](examples/09-buoc-3-trigger-change-detection-thu-cong.ts)

**Sử dụng ApplicationRef:**
> 📄 **Code ví dụ:** [`examples/10-buoc-3-trigger-change-detection-thu-cong.ts`](examples/10-buoc-3-trigger-change-detection-thu-cong.ts)

### Bước 4: Tối ưu với Signals (Recommended)

> 📄 **Code ví dụ:** [`examples/11-buoc-4-toi-uu-voi-signals-recommended.ts`](examples/11-buoc-4-toi-uu-voi-signals-recommended.ts)

## Tạo Zoneless App mặc định

> 📄 **Code ví dụ:** [`examples/12-tao-zoneless-app-mac-inh.sh`](examples/12-tao-zoneless-app-mac-inh.sh)

> Flag `--experimental-zoneless` đúng cho **v18**. Từ **v20.2** `provideZonelessChangeDetection()` thành stable (thay `provideExperimentalZonelessChangeDetection`), và từ **v21** zoneless là default cho new apps.

## ChangeDetectionScheduler + Coalescing trong Angular 18

Mục này nói về "bộ điều phối" mới của change detection và cách nó gộp bớt các lượt render thừa.

Bắt đầu từ Angular 18, Angular dùng **ChangeDetectionScheduler mới** chung cho cả zone.js và zoneless apps (thay cho cụm từ cũ "Merged event coalescing"). Event coalescing được bật **theo mặc định** cho ứng dụng mới kể cả khi vẫn dùng ZoneJS:

> 📄 **Code ví dụ:** [`examples/13-changedetectionscheduler-coalescing-trong-angular-18.ts`](examples/13-changedetectionscheduler-coalescing-trong-angular-18.ts)

Coalescing gộp nhiều change detection cycles thành một, giảm rendering không cần thiết.

### Khi nào zoneless app chạy change detection?

Angular chỉ schedule change detection khi có một trong các triggers:

1. `markForCheck()` / `detectChanges()` thủ công (`ChangeDetectorRef`)
2. `setInput()` trên component
3. Signal update (signal thay đổi giá trị)
4. Bound event listeners trong template (`(click)`, `(input)`...)
5. Attach dirty view (dynamic component attach)
6. Remove view (view bị destroy)
7. Render hook (ví dụ `afterRender` / `afterNextRender` callbacks)

> `setInterval`, `setTimeout`, Promise, HTTP callbacks **không** tự trigger — phải gọi `markForCheck()`/`detectChanges()` thủ công hoặc dùng Signals/`async` pipe.

Coalescing gộp nhiều change detection cycles thành một, giảm rendering không cần thiết. Ví von: thay vì mỗi khách gọi món là vào bếp nấu một lần, nhân viên gom đơn cả 10 bàn rồi nấu một lượt.

### Khi nào zoneless app chạy change detection?

Mục này liệt kê các "còi" được phép báo Angular chạy change detection trong zoneless mode.

Angular chỉ schedule change detection khi có một trong các triggers:

1. `markForCheck()` / `detectChanges()` thủ công (`ChangeDetectorRef`)
2. `setInput()` trên component
3. Signal update (signal thay đổi giá trị)
4. Bound event listeners trong template (`(click)`, `(input)`...)
5. Attach dirty view (dynamic component attach)
6. Remove view (view bị destroy)
7. Render hook (ví dụ `afterRender` / `afterNextRender` callbacks)

> `setInterval`, `setTimeout`, Promise, HTTP callbacks **không** tự trigger — phải gọi `markForCheck()`/`detectChanges()` thủ công hoặc dùng Signals/`async` pipe.

> **Tóm gọn 1 câu:** Zoneless chỉ vẽ lại khi có 7 "còi" trên hú — setInterval/Promise/HTTP không thuộc số đó, đừng mong nó tự chạy.

## So sánh: Zone.js vs Zoneless

Mục này đặt hai chế độ cạnh nhau để bạn cân nhắc có nên chuyển sớm không.

| Aspect | Zone.js (Default) | Zoneless |
|--------|-------------------|----------|
| Change Detection Trigger | Tự động bởi zone.js | Thủ công hoặc Signal-based |
| Performance | Có overhead từ zone.js patching | Nhanh hơn, ít overhead |
| Debugging | Khó hơn do zone.js patching | Dễ hơn |
| Control | Framework tự quyết định | Developer kiểm soát |
| Setup | Mặc định | Cần cấu hình thủ công |
| Signals Integration | Hỗ trợ nhưng không bắt buộc | Optimized cho Signals |

> **Cách đọc bảng này:** mỗi dòng là một mặt so sánh — cột Zone.js là "được phục vụ tận tay nhưng trả phí overhead", cột Zoneless là "tự phục vụ nhưng nhẹ và kiểm soát tốt hơn".

> **Tóm gọn 1 câu:** Zone.js lo mọi thứ cho bạn nhưng ăn phí hiệu năng; zoneless nhẹ hơn nhưng bạn phải tự bấm giờ cho change detection.

## Lợi ích

1. **Tăng hiệu suất** — Loại bỏ overhead của zone.js patching
2. **Developer control** — Bạn quyết định thời điểm cập nhật UI
3. **Compatibility** — Hoạt động tốt với modern browser APIs và third-party libraries
4. **Reactive programming** — Kết hợp hoàn hảo với Signals

> **Tóm gọn 1 câu:** Zoneless nhanh hơn, dễ debug hơn và "hợp cơ" với Signals — cái giá là tự chịu trách nhiệm trigger.

## Yêu cầu

- Angular 18+ (experimental)
- Node.js 18+

## Zoneless + OnPush: Vẫn cần hay không?

Mục này trả lời câu hỏi hay gặp nhất khi chuyển zoneless: còn phải bận tâm tới OnPush nữa không.

### Ngắn gọn: OnPush vẫn hữu ích nhưng vai trò thay đổi

### Khi dùng Zone.js (cũ)

- Zone.js tự động track tất cả async operations → trigger change detection toàn bộ app
- **OnPush** là cách tối ưu để **giới hạn** scope change detection, chỉ chạy khi `@Input` thay đổi reference hoặc `signal` thay đổi

### Khi dùng Zoneless (mới)

- Không còn Zone.js → Angular **không tự động** chạy change detection nữa
- Angular chỉ schedule change detection khi:
  1. Gọi `ChangeDetectorRef.markForCheck()` / `detectChanges()`
  2. `setInput()` trên component
  3. **Signal** thay đổi giá trị
  4. Bound event listeners trong template (click, input...)
  5. Attach dirty view (dynamic component)
  6. Remove view (view bị destroy)
  7. Render hook (`afterRender` / `afterNextRender`)

### So sánh nhu cầu OnPush

| Trường hợp | Cần OnPush? | Lý do |
|---|---|---|
| Dùng **Signals** hoàn toàn | **Không cần** | Signals tự track dependency, Zoneless tự biết khi nào re-render |
| Vẫn dùng **`@Input()`** truyền object | **Vẫn cần** | OnPush đảm bảo component chỉ re-render khi input reference thay đổi |
| Vẫn dùng **Observables** + `async` pipe | **Vẫn cần** | OnPush + `markForCheck()` vẫn là pattern tốt |
| Legacy code chưa convert sang signals | **Vẫn cần** | Giữ behavior tương tự trước đây |

> **Cách đọc bảng này:** đọc theo cột "Cần OnPush?" — chỉ đúng một trường hợp (Signals hoàn toàn) là khỏi cần, ba trường hợp còn lại vẫn nên giữ.

### Kết luận

```
Zoneless + Signals       = OnPush trở nên thừa
Zoneless + traditional   = OnPush vẫn hữu ích
```

Angular mới khuyến khích: **dùng Signals thay vì OnPush** vì Signals có **fine-grained reactivity** (chỉ re-render phần DOM thay đổi, không phải cả component). OnPush chỉ kiểm soát ở **component level**.

Vì vậy trong codebase mới với Zoneless, hãy ưu tiên **Signals** thay vì lo lắng về OnPush.

> **Tóm gọn 1 câu:** Zoneless + Signals thì OnPush thành thừa — codebase mới hãy đi thẳng với Signals.

## Tài liệu tham khảo

- [Angular Zoneless Change Detection](https://angular.dev/guide/components/change-detection)
- [Zone.js và Angular](https://angular.dev/guide/overview)
- [Angular Signals](https://angular.dev/guide/signals)