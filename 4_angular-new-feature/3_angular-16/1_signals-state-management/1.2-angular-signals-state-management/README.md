# Signals State Management (Angular 16)

> Ví dụ thực tế về cách sử dụng Signals để quản lý state trong Angular application.

## Tổng quan

Mục này nói về việc dùng Signals như một "kho state" cho app. Đọc để biết khi nào Signals đủ dùng, khi nào vẫn cần RxJS store.

Signals có thể được sử dụng như một state management solution đơn giản, thay thế cho RxJS-based stores trong nhiều use cases. Hãy hình dung: nếu NgRx là một kho hàng lớn với thủ kho, phiếu xuất nhập đầy đủ, thì Signals như cái tủ tại chỗ — mở lấy ngay, đủ dùng cho đồ ít, khỏi làm thủ tục.

> **Tóm gọn 1 câu:** Signals có thể làm state management "tủ tại chỗ" gọn nhẹ, thay kho hàng lớn NgRx cho những app không cần thủ tục nặng.

## Signal Service Pattern

Mục này nói về cách tổ chức state trong service — nơi tập trung tạo và chỉnh signal thay vì rải rác trong component.

> 📄 **Code ví dụ:** [`examples/01-signal-service-pattern.ts`](examples/01-signal-service-pattern.ts)

> **Tóm gọn 1 câu:** Đặt signal trong service để state có "một chỗ ở chung" — component nào cần cũng đến đó đọc và ghi.

## Component Usage

Mục này nói về cách component tiêu thụ state từ service ở trên.

> 📄 **Code ví dụ:** [`examples/02-component-usage.ts`](examples/02-component-usage.ts)

## Complex State with Signals

Mục này nói về cách gom nhiều signal thành state phức tạp hơn — như ghép nhiều ngăn tủ thành một tủ lớn có phân loại.

> 📄 **Code ví dụ:** [`examples/03-complex-state-with-signals.ts`](examples/03-complex-state-with-signals.ts)

## Flow Diagram

Sơ đồ dưới đây so đường đi của dữ liệu giữa hai kiểu quản lý state — đọc từ trên xuống để thấy flow của Signals ngắn hơn hẳn.

```
Traditional State Management (RxJS):
  Component → Dispatch Action → Store → Reducer → New State → Observable → Component

Signals State Management:
  Component → Call Service Method → Signal Update → Computed Recalculates → Template Updates
```

> **Tóm gọn 1 câu:** Flow của Signals cắt bớt các trạm trung gian (Action, Reducer) — dữ liệu đi đường tắt từ service tới template.

## So sánh với RxJS Store

| Tiêu chí | Signals | RxJS Store (NgRx) |
|---------|---------|-------------------|
| Boilerplate | Ít (signal + computed + service) | Nhiều (Actions, Reducers, Selectors, Effects) |
| Learning curve | Thấp | Cao |
| DevTools / time-travel debugging | Hạn chế ở v16 (ecosystem DevTools chưa tương đương Redux DevTools) | Mạnh (Redux DevTools, time-travel) |
| Xử lý async / side-effect phức tạp | Thủ công (kết hợp `effect` + RxJS, xem `rxjs-interop`) | Mạnh (Effects/middleware chuyên dụng) |
| Phù hợp | Simple–Medium apps, UI state cục bộ | Complex apps, nhiều event stream/async đan xen |

> **Cách đọc bảng này:** mỗi dòng là một tiêu chí; cột Signals cho biết signal xử lý tiêu chí đó thế nào, cột RxJS Store (NgRx) là đối trọng. Đọc để cân hai bên theo đúng nhu cầu của app bạn, không phải tìm "bên nào thắng".

> Đây là trade-off, không phải phán đoán "hơn/thua" tuyệt đối: nếu cần DevTools time-travel, middleware xử lý async phức tạp hoặc event sourcing thì NgRx/RxJS vẫn phù hợp hơn; nếu chỉ cần UI state đơn giản thì Signals gọn hơn nhiều.

> **Tóm gọn 1 câu:** Signals thắng ở sự gọn, NgRx thắng ở công cụ mạnh — chọn theo độ phức tạp của app chứ không theo mốt.

Nguồn official:
- https://angular.dev/guide/signals
- https://angular.dev/guide/rxjs-interop
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d

## Best Practices

1. **Private signal, public readonly** – Encapsulation
2. **Computed cho derived state** – Không store redundant data
3. **Service pattern** – Centralized state management
4. **Immutable updates** – Luôn dùng update/set, không mutate

> **Tóm gọn 1 câu:** Giấu signal, lộ readonly; tính derivation bằng computed; cập nhật luôn bằng `set`/`update`, đừng mutate.

## Lưu ý về equality với object state

Mục này nói về "bẫy so sánh object" — bạn cần đọc để hiểu vì sao đôi khi signal báo thay đổi dù dữ liệu nhìn chẳng khác gì.

Signal mặc định so sánh bằng `===` (`defaultEquals`). Với object/array, mỗi lần `set`/`update` tạo reference mới (dù data giống nhau) đều bị coi là thay đổi → `computed`/`effect`/template phụ thuộc chạy lại. Giống như đổi hộp đựng cùng một món đồ: với signal mặc định, đổi hộp là coi như đổi hàng. Cách xử lý:

> 📄 **Code ví dụ:** [`examples/04-luu-y-ve-equality-voi-object-state.ts`](examples/04-luu-y-ve-equality-voi-object-state.ts)

> **Tóm gọn 1 câu:** Mặc định signal so `===` theo reference — đổi hộp là tính đổi hàng, muốn so nội dung thì phải custom `equal`.

## Khi nào không nên dùng signals thay RxJS

Mục này nói về ranh giới của Signals — đọc để tránh ôm Signals vào chỗ nó yếu.

- Luồng async phức tạp, event stream đan xen (debounce, switchMap, retry, cancellation...): RxJS/NgRx phù hợp hơn.
- Cần time-travel debugging, middleware/Effects tập trung, DevTools mạnh.
- Interop: dùng `toSignal()` / `toObservable()` / `takeUntilDestroyed()` trong `@angular/core/rxjs-interop` (developer preview ở v16) để kết hợp Observable ↔ Signal thay vì thay thế hoàn toàn.

Nguồn official:
- https://angular.dev/guide/signals
- https://angular.dev/guide/rxjs-interop
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d

> **Tóm gọn 1 câu:** Async đan xen và cần DevTools mạnh thì hãy để RxJS/NgRx làm — Signals đi kèm chứ không thay thế.

---

**Summary**: Signals có thể được sử dụng như state management solution đơn giản. Với signal, computed, và service pattern, bạn có thể quản lý state hiệu quả mà không cần RxJS store phức tạp.