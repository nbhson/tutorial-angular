# Dynamic Component

> Demo gốc được sinh bằng Angular CLI v12. Các câu lệnh dưới đây đã chuẩn hoá theo Angular CLI v22 — xem [CLI Reference](https://angular.dev/cli).

Đây là README của một demo project. Các mục dưới là những lệnh CLI bạn sẽ dùng hằng ngày khi mở demo lên chạy, build và test — đọc một lượt để biết bắt đầu từ đâu.

## Development server

`ng serve` khởi động dev server tại `http://localhost:4200/`. Ứng dụng tự reload khi bạn thay đổi source (HMR).

> **Tóm gọn 1 câu:** `ng serve` là nút "chạy thử" — gõ một lệnh, mở `localhost:4200`, sửa code là thấy kết quả ngay nhờ HMR.

## Code scaffolding

`ng generate component component-name` (viết tắt `ng g c`). Cũng hỗ trợ `directive|pipe|service|class|guard|interface|enum`.

> **Tóm gọn 1 câu:** `ng generate` là "máy đúc khung sườn" — sinh component, service, guard... đúng cấu trúc chuẩn, khỏi gõ tay từng file.

## Build

`ng build` build ra thư mục `dist/`. Production build dùng `ng build --configuration production` — flag cũ `--prod` đã bị xoá từ Angular 15.

> **Tóm gọn 1 câu:** `ng build` đóng gói app ra `dist/`; bản production thêm `--configuration production` — đừng tìm `--prod`, nó đã bị xoá từ Angular 15.

## Running unit tests

`ng test` chạy unit test bằng **Vitest** — mặc định từ Angular 21, thay thế Karma/Jasmine.

> **Tóm gọn 1 câu:** `ng test` là "người chấm bài" cho logic của bạn — chạy bằng Vitest, không còn Karma/Jasmine.

## Running end-to-end tests

`ng e2e` cần cài thêm package E2E (Cypress hoặc Playwright). Protractor đã bị loại bỏ khỏi Angular CLI.

> **Tóm gọn 1 câu:** Muốn test "như người dùng thật bấm nút", cài thêm Cypress hoặc Playwright rồi chạy `ng e2e`.

## Further help

Dùng `ng help` hoặc xem [Angular CLI Reference](https://angular.dev/cli).

> **Tóm gọn 1 câu:** Kẹt ở lệnh nào thì gõ `ng help` hoặc xem CLI Reference — tài liệu chính thức luôn cập nhật theo phiên bản.
