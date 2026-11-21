# Performance Optimization — Tổng quan

Kỹ thuật tối ưu hiệu năng Angular v22: change detection, subscription, virtual scroll, signals.

Mục này là "menu tối ưu": bảng dưới liệt kê từng bài kèm chủ đề. Đọc để chọn đúng bài cho vấn đề hiệu năng bạn đang gặp.

| # | Folder | Chủ đề |
|---|---|---|
| 2 | [2-angular-change-detection/](2-angular-change-detection/README.md) | Change Detection & OnPush deep-dive (đã mở rộng) |
| 20 | [20-when-to-unsubscribe-subscription/](20-when-to-unsubscribe-subscription/README.md) | Khi nào cần unsubscribe, tránh memory leak |
| 24 | [24-table-virtual-scroll/](24-table-virtual-scroll/README.md) | Virtual scroll cho bảng dữ liệu lớn |
| 26 | [26-signals-performance/](26-signals-performance/README.md) | Performance với Signals: fine-grained reactivity, zoneless |

> **Cách đọc bảng này:** mỗi dòng là một bài; cột `#` khớp tên folder, cột Folder là link vào chi tiết, cột Chủ đề cho biết bài đó giải quyết nỗi đau hiệu năng nào.

> **Tóm gọn 1 câu:** Bốn bài, bốn mặt trận hiệu năng: giảm lần quét (change detection), khóa vòi subscription (memory leak), vẽ phần nhìn thấy được (virtual scroll), và signals + zoneless (fine-grained reactivity).

## Checklist nhanh

Mục này là "bảng-health-check" — nếu app của bạn chưa đạt các dòng dưới thì đó là chỗ bắt đầu tối ưu.

- ✅ Zoneless là mặc định từ Angular v21 — không cần Zone.js, change detection theo signals.
- ✅ Component dùng `signal()`/`input()`/`computed()` thay vì property thường.
- ✅ List lớn: `@for` + `track`, hoặc `cdkVirtualFor` với dữ liệu hàng nghìn row.
- ✅ Lazy load route + `@defer` cho khối UI nặng.
- ✅ Dùng Angular DevTools profile change detection trước khi tối ưu.

> **Tóm gọn 1 câu:** Năm tick xanh cần có: zoneless, signal-based state, list có track/virtual scroll, lazy load khối nặng, và luôn profile bằng DevTools trước khi tối ưu.

## Tham khảo

- [Change detection — angular.dev](https://angular.dev/best-practices/skipping-subtrees)
- [Zoneless](https://angular.dev/guide/zoneless)
- [Angular DevTools](https://angular.dev/devtools)
