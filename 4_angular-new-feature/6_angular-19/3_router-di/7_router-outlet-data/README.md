# 7. RouterOutletData

## Mô tả

`RouterOutletData` là input mới trên `RouterOutlet` trong Angular 19, cho phép parent component **truyền data reactive (Signal)** xuống child components thông qua router outlet. Child component inject `ROUTER_OUTLET_DATA` token để nhận data.

Hãy hình dung: trước đây parent muốn nhắn gì cho child "ở trọ" trong `<router-outlet>` thì phải gửi qua bưu điện (shared service) — tốn kém và dễ thất lạc. Giờ parent chỉ cần treo tấm bảng `[routerOutletData]` ngay cửa phòng, child vào là inject token đọc được ngay.

## Vấn đề giải quyết

Mục này kể lại cách "gửi thư" cũ giữa parent và routed child — và vì sao nó rắc rối.

Trước Angular 19, truyền data từ parent → child qua router outlet rất hạn chế:
- Phải dùng shared service + signals/subjects
- Phased parameters không linh hoạt
- Không có cách direct từ outlet → child

> 📄 **Code ví dụ:** [`examples/01-van-e-giai-quyet.ts`](examples/01-van-e-giai-quyet.ts)

> 📄 **Code ví dụ:** [`examples/02-van-e-giai-quyet.ts`](examples/02-van-e-giai-quyet.ts)

> **Tóm gọn 1 câu:** `RouterOutletData` thay "bưu điện" shared service bằng một input binding duy nhất trên `<router-outlet>`.

## Cú pháp

### Parent Component

> 📄 **Code ví dụ:** [`examples/03-parent-component.html`](examples/03-parent-component.html)

> 📄 **Code ví dụ:** [`examples/04-parent-component.ts`](examples/04-parent-component.ts)

### Child Component (routed through outlet)

> 📄 **Code ví dụ:** [`examples/05-child-component-routed-through-outlet.ts`](examples/05-child-component-routed-through-outlet.ts)

## Files trong project

### `src/app/app.component.ts` — Parent component

> 📄 **Code ví dụ:** [`examples/06-src-app-app-component-ts-parent-component.ts`](examples/06-src-app-app-component-ts-parent-component.ts)

### `src/app/app.component.html` — Template

> 📄 **Code ví dụ:** [`examples/07-src-app-app-component-html-template.html`](examples/07-src-app-app-component-html-template.html)

### `src/app/interfaces/fighter-list.interface.ts`

> 📄 **Code ví dụ:** [`examples/08-src-app-interfaces-fighter-list-interface-ts.ts`](examples/08-src-app-interfaces-fighter-list-interface-ts.ts)

## Flow diagram

- Chain 5 bước: user chọn allegiance → `fighterIds` (computed) cập nhật → `[routerOutletData]="fighterIds()"` → token `ROUTER_OUTLET_DATA` sẵn có → child `inject()` nhận Signal data.

> 📄 **Sơ đồ:** [`examples/09-flow-duy-truyen-data-qua-router-outlet.txt`](examples/09-flow-duy-truyen-data-qua-router-outlet.txt)

## Đặc điểm quan trọng

| Đặc điểm | Mô tả |
|-----------|-------|
| **Signal-based** | Data truyền qua là reactive Signal |
| **Type-safe** | TypeScript generic support (nhớ ép kiểu `as Signal<T>`) |
| **Dynamic** | Data tự động update khi signal thay đổi |
| **Decoupled** | Child không cần biết parent là ai |
| **No shared service** | Không cần Injectable service để share data |
| **Unset behavior** | Nếu parent không bind `[routerOutletData]`, `ROUTER_OUTLET_DATA` là `null`/`undefined` — child cần check hoặc dùng `optional: true` |

> **Cách đọc bảng này:** mỗi dòng là một tính chất của cơ chế truyền data mới; dòng đầu (Signal-based) là điểm cốt lõi, dòng cuối (Unset behavior) là cái bẫy thường gặp khi parent quên bind.

## So sánh với approaches khác

| Feature | Shared Service | @Input | RouterOutletData |
|---------|---------------|--------|-----------------|
| Type-safe | ✅ | ✅ | ✅ |
| Reactive | ✅ (signal) | ✅ | ✅ |
| Coupling | Tight (service) | Tight (parent-child) | Loose |
| Boilerplate | Service + inject | @Input binding | 1 line |
| Across routes | ✅ | ❌ | ✅ |

> **Cách đọc bảng này:** mỗi dòng là một tiêu chí, ba cột là ba cách truyền data; đọc ngang để thấy `RouterOutletData` thắng ở cột nào (coupling lỏng, 1 dòng code, chạy được across routes).

## Khi nào dùng RouterOutletData?

- **Layout data** cần truyền xuống routed components
- **Dashboard** với sidebar selections affects main content
- **Wizard/stepper** — parent control thay đổi data cho steps
- **Multi-view** components cần shared context

> **Tóm gọn 1 câu:** Khi parent cần đẩy data reactive xuống component sống trong router outlet — dùng `[routerOutletData]`, khỏi tạo service trung gian.

## Reference

- [Angular RouterOutletData API](https://angular.dev/api/router/RouterOutlet)
- [Angular 19 Release Notes](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84)
- [Router Guide](https://angular.dev/guide/routing)