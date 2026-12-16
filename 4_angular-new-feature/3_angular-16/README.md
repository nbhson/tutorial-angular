# Angular 16 New Features

Tổng hợp các feature mới trong Angular 16. Mỗi folder chứa một demo project minh họa cho feature cụ thể.

## Tổng quan theo nhóm

Mục này nói về danh mục feature của v16 chia theo nhóm. Đọc để có bản đồ trước khi đi vào từng demo.

### Signals & State Management

Angular 16 giới thiệu Signals – paradigm mới cho reactivity. Ví von: nếu RxJS là hệ thống dây điện chạy khắp tường, Signals là cách "bắt sóng không dây" — ít dây hơn, vẫn truyền tín hiệu tốt cho nhu cầu thường ngày.

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [Angular Signals](1_signals-state-management/1-angular-signals/README.md) | Reactive primitives mới |
| 2 | [Signals - Small Example](1_signals-state-management/1.1-angular-signals-small-example/README.md) | Ví dụ nhỏ về signals usage |
| 3 | [Signals - State Management](1_signals-state-management/1.2-angular-signals-state-management/README.md) | Dùng signals quản lý state |

> **Cách đọc bảng này:** cột `#` trùng thứ tự demo, cột Feature là link tới demo project, cột Mô tả tóm tắt nó làm gì.

> **Tóm gọn 1 câu:** Nhóm này dạy bạn Signals từ lý thuyết tới ví dụ nhỏ rồi tới quản lý state thật.

### SSR & Developer Experience

Mục này nói về hai mảng còn lại của v16: server-side rendering và các cải thiện nhỏ giúp dev "sống dễ hơn".

| # | Feature | Mô tả |
|---|---------|-------|
| 4 | [SSR and Hydration](2_ssr-devex/2-ssr-and-hydration/README.md) | Server-side rendering improved |
| 5 | [Developer Experience Improvements](2_ssr-devex/3-four-improving-developer-experience/README.md) | 4 cải thiện DX |

> **Tóm gọn 1 câu:** Nhóm này gồm SSR/hydration tốt hơn và một đống cải thiện DX nhỏ nhưng đáng giá.

## ĐÁNH GIÁ TỔNG QUAN

### Điểm mạnh:

1. **Signals** – Paradigm mới, efficient reactivity không cần RxJS cho simple cases
2. **SSR & Hydration** – Performance improvements lớn cho server-rendered apps
3. **Developer Experience** – Nhiều cải thiện nhỏ nhưng ý nghĩa

> **Tóm gọn 1 câu:** V16 mạnh nhất ở ba chữ: Signals, SSR, và DX — mỗi mặt một bước tiến đáng nhớ.

### Điểm cần lưu ý:

1. **Signals vẫn developer preview** – Chưa stable trong Angular 16
2. **SSR configuration phức tạp** – Cần setup đúng cách

> **Tóm gọn 1 câu:** Hai chỗ phải thận trọng: Signals chưa stable và SSR dễ cấu hình sai nếu làm vội.

### Lời khuyên:

- Bắt đầu học Signals nhưng chưa dùng production
- Nâng cấp SSR nếu đang dùng server-side rendering
- Tham gia community discussions về Signals best practices

> **Tóm gọn 1 câu:** Học Signals từ bây giờ, nhưng giữ nó khỏi production cho tới khi stable.

## Yêu cầu

Mục này nói về điều kiện tối thiểu để chạy demo.

- Angular 16+
- Node.js v16 hoặc v18
- TypeScript >= 4.9.3 và < 5.2.0 (TS < 5.0 chưa hỗ trợ decorators chuẩn mới; Angular 16 chưa hỗ trợ TS >= 5.2)

> **Tóm gọn 1 câu:** Angular 16 + Node 16/18 + TS trong khoảng 4.9.3–5.2 là đủ chạy.

## Breaking changes cần lưu ý khi nâng cấp lên v16

Mục này nói về những thứ bị "dọn bớt" trong v16. Đọc trước khi nâng cấp để không bất ngờ build lỗi.

- **Xóa ngcc và View Engine:** Angular 16 xóa hoàn toàn `ngcc` (Angular compatibility compiler) và View Engine. Mọi library phải ở định dạng Ivy (partial-Ivy). Nếu còn dependency dùng View Engine thì phải nâng cấp library trước.
- **Xóa `ReflectiveInjector`:** đã bị xóa khỏi `@angular/core`. Dùng `Injector.create()` thay thế.
- **`TransferState` / `makeStateKey` chuyển package:** chuyển từ `@angular/platform-browser` sang `@angular/core` (import cũ vẫn tương thích ngược nhưng nên đổi sang `@angular/core`).

> **Tóm gọn 1 câu:** Nâng cấp v16 là dọn nhà: ngcc và View Engine bị quăng, `ReflectiveInjector` mất chỗ — phải đổi sang `Injector.create()` và import Ivy-only.

## Các nhóm feature mới trong v16 (bổ sung ngoài 3 demo chính)

Mục này liệt kê các tính năng không có demo riêng. Đọc để có cái nhìn trọn vẹn hơn ngoài 3 demo chính.

- **RxJS interop (developer preview):** `toSignal()` / `toObservable()` trong `@angular/core/rxjs-interop` giúp chuyển đổi Observable ↔ Signal; `takeUntilDestroyed()` hủy subscription tự động theo `DestroyRef`.
- **Standalone tooling:** `ng new --standalone` tạo app standalone mặc định; schematic migration `ng generate @angular/core:standalone` chuyển NgModule/component/pipe cũ sang standalone.
- **esbuild + Vite (developer preview):** builder `browser-esbuild` cho production build nhanh hơn; dev-server dùng Vite. Mức cải thiện build nhanh hơn đáng kể (con số 72% chỉ đo trên cold production builds minh họa, không phải mọi project).
- **Jest support (experimental):** builder `@angular-devkit/build-angular:jest` thử nghiệm, thay thế Karma/Jasmine.
- **Router:** chuyển sang `bootstrapApplication` + `provideRouter()` dạng functional là cách mặc định cho standalone; bật binding router data sang component input bằng `provideRouter(routes, withComponentInputBinding())`.

> **Tóm gọn 1 câu:** Ngoài 3 demo chính, v16 còn mang interop RxJS↔Signal, tooling standalone, build esbuild/Vite, Jest thử nghiệm và router functional.

Nguồn official:
- https://v16.angular.io/guide/update-to-version-16
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d
- https://angular.dev/guide/signals
- https://angular.dev/guide/rxjs-interop
- https://angular.dev/guide/ssr
- https://angular.dev/guide/hydration

## Chạy thử

```bash
cd 1_signals-state-management/1-angular-signals  # Hoặc project khác
npm install
ng serve