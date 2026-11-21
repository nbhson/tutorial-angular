# Architecture Patterns — Tổng quan

Các pattern kiến trúc áp dụng cho Angular v22: từ cấu trúc project, tách lớp, đến các mô hình state/view.

Mục này là "menu các trường phái kiến trúc": bảng dưới giới thiệu từng pattern kèm link tới bài chi tiết. Đọc để chọn pattern phù hợp với bài toán bạn đang gặp.

| # | Folder | Chủ đề |
|---|---|---|
| 5 | [5-angular-architecture/](5-angular-architecture/README.md) | Kiến trúc tổng thể của một Angular app |
| 6 | [6-angular-apply-mvvm-pattern/](6-angular-apply-mvvm-pattern/README.md) | Áp dụng MVVM với Angular |
| 7 | [7-angular-container-presentation-pattern/](7-angular-container-presentation-pattern/README.md) | Container/Presentation (Smart/Dumb component) |
| 10 | [10-angular-view-state-selector-pattern/](10-angular-view-state-selector-pattern/README.md) | View state selector pattern |
| 25 | [25-stop-using-service/](25-stop-using-service/README.md) | Khi nào KHÔNG nên dùng service |
| 26 | [26-port-adapters-vs-hexagonal/](26-port-adapters-vs-hexagonal/README.md) | Ports & Adapters (Hexagonal) với Angular |

> **Cách đọc bảng này:** mỗi dòng là một pattern/bài viết; cột `#` là số thứ tự bài gốc (khớp tên folder), cột Folder là link vào chi tiết, cột Chủ đề cho biết pattern đó giải quyết việc gì.

> **Tóm gọn 1 câu:** Folder này tập hợp các "sơ đồ tổ chức" cho code Angular — từ kiến trúc nền, MVVM, Container/Presentation đến Ports & Adapters — mỗi pattern một bài, có demo.

## Nguyên tắc chung

Mục này là ba "luật nhà" áp dụng xuyên suốt mọi pattern trong nhóm. Đọc trước khi vào bài chi tiết để có thước đo chung.

- **Smart container / Dumb presentation**: component presentation nhận `input()` thuần, container lo data.
- **Signals-first**: state dùng `signal()`/`computed()`, hoặc SignalStore (NgRx) khi phức tạp.
- **Dependency Inversion**: service giao tiếp backend đặt sau interface (port) để dễ test, đổi adapter.

> **Tóm gọn 1 câu:** Ghi nhớ ba chữ: tách (presentation khỏi data), signal (state hiện đại), đảo ngược (phụ thuộc đặt sau interface) — đủ để đi qua mọi pattern phía trên.

## Tham khảo

- [Style Guide — angular.dev](https://angular.dev/style-guide)
- [NgRx SignalStore](https://ngrx.io/guide/signals/signal-store)
