# OnPush Là Mặc Định Mới

## Tổng quan

Mục này nói về thay đổi mặc định lớn nhất của Angular 22: cách Angular "kiểm tra" component để cập nhật màn hình. Đọc để hiểu vì sao component mới của bạn tự động nhanh hơn mà không cần cấu hình.

Trong Angular 22, các component mặc định dùng `ChangeDetectionStrategy.OnPush` thay vì hành vi "check always" cũ. Đây là kết quả tự nhiên của định hướng zoneless, signal-first. Ví von: trước đây mỗi lần có tiếng động, cả căn nhà dậy kiểm tra cửa — giờ chỉ kiểm đúng căn phòng có tiếng động thôi.

## Điểm chính

Mục này tách thay đổi thành 4 gạch đầu dòng. Đọc để nắm nhanh: default mới là gì, `Eager` là gì, và migration lo gì cho bạn.

- **Mặc định mới**: Component không khai báo thuộc tính `changeDetection` sẽ tự động dùng `OnPush`
- **`ChangeDetectionStrategy.Eager`**: Tên mới cho mặc định "check always" cũ
- **Migration tự động**: Angular tự động thêm `Eager` vào các component hiện có khi cần
- **Hoạt động với zoneless**: OnPush quyết định view nào được check; zoneless loại bỏ zone.js làm trigger

## Ví dụ Code

### Component mới (mặc định Angular 22 - OnPush)

> 📄 **Code ví dụ:** [`examples/01-component-moi-mac-inh-angular-22-onpush.ts`](examples/01-component-moi-mac-inh-angular-22-onpush.ts)

### Component cũ (migration thêm Eager)

> 📄 **Code ví dụ:** [`examples/02-component-cu-migration-them-eager.ts`](examples/02-component-cu-migration-them-eager.ts)

### Cấu hình app zoneless (v21+ đã là default, không cần provider)

> 📄 **Code ví dụ:** [`examples/03-cau-hinh-app-zoneless-v21-a-la-default.ts`](examples/03-cau-hinh-app-zoneless-v21-a-la-default.ts)

> ℹ️ Zoneless ổn định từ v20.2 và thành default cho app mới từ v21 (xem `8_angular-21/2_zoneless-default`). Sang v22, thay đổi thêm là **OnPush thành default** — hai khái niệm bổ trợ nhau: zoneless loại bỏ zone.js làm trigger, OnPush quyết định view nào được check.

## Vì Sao Điều Này Quan Trọng

Mục này trả lời câu hỏi "được gì, mất gì khi mặc định đổi". Đọc để yên tâm rằng app hiện có vẫn chạy và biết đường đi migration.

1. **Hiệu năng**: Component mới được tận hưởng change detection hiệu năng cao miễn phí
2. **Đường migration**: Các marker `Eager` đóng vai trò danh sách việc cần làm để dọn dẹp từng bước
3. **Signal-first**: Khi dùng signals, bạn thường không cần nghĩ về change detection
4. **Tương thích ngược**: Các app hiện có vẫn hoạt động nhờ migration tự động

> **Tóm gọn 1 câu:** OnPush mặc định cho bạn hiệu năng miễn phí trên component mới, còn các marker `Eager` là "to-do list" Angular tự viết giúp bạn khi dọn dẹp app cũ.

## Chiến Lược Migration

Mục này nói về 2 bước để dọn app hiện có sau khi upgrade: chạy migration và tìm chỗ còn `Eager`. Đọc để biết việc cần làm theo thứ tự.

> 📄 **Code ví dụ:** [`examples/04-chien-luoc-migration.sh`](examples/04-chien-luoc-migration.sh)

Sau khi migration, tìm kiếm `Eager` trong codebase để xác định các component cần dọn dẹp:

> 📄 **Code ví dụ:** [`examples/05-chien-luoc-migration.ts`](examples/05-chien-luoc-migration.ts)

> **Tóm gọn 1 câu:** Migration rồi thì tìm kiếm `Eager` trong codebase — mỗi chỗ tìm thấy là một component chưa "làm vệ sinh" xong.

## Tham khảo
- [Angular v22 changelog — Set default Component changeDetection strategy to OnPush](https://github.com/angular/angular/releases/tag/v22.0.0)
- [What's new in Angular 22.0? — Ninja Squad (OnPush by default)](https://blog.ninja-squad.com/2026/06/03/what-is-new-angular-22.0)
- [Angular 22 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v22-c52bb83a4664)
