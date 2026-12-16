# Angular 17 New Features

Tổng hợp các feature mới trong Angular 17. Mỗi folder chứa một demo project minh họa cho feature cụ thể.

> Note đặt tên folder (giữ nguyên để tránh break link): `1_hydration` thiếu chữ `d` (đúng là `hydration`), `3_deferrable-variable` đúng ra nên là `deferrable-views` (theo tên `@defer` / deferrable views).

## Tổng quan theo nhóm

### I. Rendering & Control Flow

Mục này nói về cách Angular 17 vẽ giao diện và điều khiển hiện/ẩn/lặp trong template. Đây là nhóm thay đổi lớn nhất của v17, nên đọc trước.

Angular 17 đại cải thiện rendering và introduces built-in control flow — một bước ngoặt lớn trong cách viết template:

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [Hydration](1_rendering-control-flow/1_hydration/) | Full non-destructive hydration stable cho SSR apps, cải thiện LCP 40-50% |
| 2 | [Built-in Control Flow](1_rendering-control-flow/2_built-in-control-flow/) | `@if`, `@for`, `@switch` thay thế `*ngIf`, `*ngFor`, `*ngSwitch` |
| 3 | [Deferrable Views](1_rendering-control-flow/3_deferrable-variable/) | `@defer` loading components on-demand với nhiều triggers |

> **Cách đọc bảng này:** cột `#` là số thứ tự demo project tương ứng, cột Feature là link tới demo project, cột Mô tả tóm tắt feature đó làm gì.

> **Tóm gọn 1 câu:** Nhóm này gồm 3 trụ cột của v17: hydration stable, control flow mới, và `@defer` để lazy load ngay trong template.

### II. Lifecycle & Performance

| # | Feature | Mô tả |
|---|---------|-------|
| 4 | [`afterRender` / `afterNextRender`](2_lifecycle-performance/4_afterRender-afterNextRender/) | Lifecycle hooks mới cho DOM access sau render |
| 5 | [Vite & esBuild Default](2_lifecycle-performance/5_vite-and-esbuild-the-default-for-new-projects/) | Build system mới mặc định, nhanh hơn 67-87% |
| 6 | [Experimental View Transitions](2_lifecycle-performance/6_experimental-view-transitions-support/) | Page transition animations dùng View Transitions API |

> **Cách đọc bảng này:** mỗi dòng là một feature về hiệu năng; Feature trỏ tới demo project, Mô tả cho biết nó giải quyết việc gì.

> **Tóm gọn 1 câu:** Nhóm này cho bạn hooks đụng DOM đúng lúc, build nhanh hơn, và hiệu ứng chuyển trang.

### III. Templates & Styling

| # | Feature | Mô tả |
|---|---------|-------|
| 7 | [Input Value Transforms](3_templates-styling/7_input-value-transforms/) | Transform input values khi set với `booleanAttribute` |
| 8 | [Style & styleUrls as Strings](3_templates-styling/8_style-and styleUrls-as-strings/) | `styleUrl` (string) thay vì `styleUrls` (array) |

> **Cách đọc bảng này:** hai dòng là hai tính năng dọn dẹp cú pháp template; Feature trỏ tới demo, Mô tả nêu thay đổi chính.

> **Tóm gọn 1 câu:** Nhóm này giúp khai báo input và style trong component gọn gàng, ít code rườm rà hơn.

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