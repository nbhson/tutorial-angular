# Performance Guide (v22)

> Nguồn: https://angular.dev/guide/performance

## Tổng quan
Công thức chuẩn v22: **zoneless (default v21) + OnPush (default v22) + signals + `@defer` + SSR/hybrid**. Ví von: đây giống như một "công thức nấu ăn chuẩn" — mỗi nguyên liệu lo một mặt (zoneless giảm việc kiểm tra thừa, signals chỉ cập nhật chỗ cần, `@defer` hoãn phần nặng), kết hợp lại thì app nhẹ và nhanh hơn hẳn.

> **Tóm gọn 1 câu:** Hiệu năng v22 đến từ công thức mặc định: zoneless + OnPush + signals + `@defer` + SSR — hầu như không cần cấu hình thêm.

## Điểm chính
1. Dùng signals (`signal/computed/linkedSignal`) để view chỉ check khi cần.
2. `@defer (on viewport)` cho phần nặng; `@for track` + virtual scroll cho list lớn.
3. `NgOptimizedImage` (`ngSrc`) + `httpResource` transfer-cache tránh fetch trùng server/client.
4. Đo bằng DevTools flame chart + `ng update` giữ bản mới nhất.

> **Tóm gọn 1 câu:** Bốn việc nên làm: chuyển hết sang signals, `@defer` phần nặng dưới màn hình, tối ưu ảnh + cache HTTP, và đo bằng DevTools.

## Ví dụ Code
> 📄 **Code ví dụ:** [`examples/01-vi-du-code.html`](examples/01-vi-du-code.html)

> 📄 **Code ví dụ:** [`examples/02-vi-du-code.ts`](examples/02-vi-du-code.ts)

## Tham khảo
- [Performance](https://angular.dev/guide/performance)
- `2_angular-techniques/3_performance-optimization/`, `9_angular-22/1_onpush-default/`
