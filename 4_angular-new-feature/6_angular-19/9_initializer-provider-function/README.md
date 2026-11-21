# 9. Initializer Provider Functions

> Ghi chú tên folder: `9_initializer-provider-function` thiếu chữ `i` (đúng phải là `9_initializer-provider-function`). Giữ nguyên tên để tránh gãy link, không rename.

## Mô tả

Angular 19 giới thiệu các helper functions mới: `provideAppInitializer()`, `provideEnvironmentInitializer()`, và `providePlatformInitializer()` — thay thế cách dùng `APP_INITIALIZER`, `ENVIRONMENT_INITIALIZER`, và `PLATFORM_INITIALIZER` tokens truyền thống.

Ví von: cách cũ giống viết đơn xin bằng mẫu biểu nhiều lớp (token + multi + factory), cách mới là gọi thẳng điện thoại cho người phụ trách: "Chạy việc này trước khi mở cửa app nhé." Cùng một việc, ít giấy tờ hơn hẳn.

## Vấn đề giải quyết

Mục này cho thấy bộ ba token cũ rườm rà thế nào và helper function mới gọn ra ra sao.

> 📄 **Code ví dụ:** [`examples/01-van-e-giai-quyet.ts`](examples/01-van-e-giai-quyet.ts)

> 📄 **Code ví dụ:** [`examples/02-van-e-giai-quyet.ts`](examples/02-van-e-giai-quyet.ts)

> **Tóm gọn 1 câu:** Ba hàm `provide*Initializer()` thay cho ba token nhiều lớp giấy tờ — cùng công việc khởi tạo, nhưng viết ngắn và type-safe hơn.

## Cú pháp

> 📄 **Code ví dụ:** [`examples/03-cu-phap.ts`](examples/03-cu-phap.ts)

> `APP_INITIALIZER` (và 2 token còn lại) đã **deprecated** từ v19 — vẫn chạy (backward compatible) nhưng nên migrate sang `provide*Initializer()`. Dùng schematic tự động:
> ```bash
> ng generate @angular/core:cleanup-unused-imports
> # và migration APP_INITIALIZER:
> ng generate @angular/core:app-initializer-migration
> ```

## Files trong project

### `src/app/app.config.ts` — Tất cả 3 loại initializer

> 📄 **Code ví dụ:** [`examples/04-src-app-app-config-ts-tat-ca-3.ts`](examples/04-src-app-app-config-ts-tat-ca-3.ts)

## So sánh trước/sau

| Feature | Trước Angular 19 | Angular 19 |
|---------|------------------|------------|
| Syntax | Token-based (provide/useFactory/multi) | Function-based |
| Readability | Verbose, boilerplate nhiều | Clean, concise |
| Type safety | Less strict | Full TypeScript support |
| Async support | useFactory + Promise | Direct async/await |
| Migration | Manual refactor | Built-in migration tool |

> **Cách đọc bảng này:** mỗi dòng so sánh một mặt giữa cách token cũ và hàm helper mới; dòng "Readability" và "Async support" là nơi cải thiện cảm nhận rõ nhất khi viết code.

## Chi tiết từng loại

Mục này giải thích từng initializer mới chạy "đúng lúc nào" — từ lúc app khởi động đến lúc platform boot, kèm use case phù hợp.

### provideAppInitializer

Chạy khi Angular app khởi tạo — phù hợp cho:
- Load config từ server
- Initialize logging/analytics
- Pre-fetch user data

> 📄 **Code ví dụ:** [`examples/05-provideappinitializer.ts`](examples/05-provideappinitializer.ts)

### provideEnvironmentInitializer

Chạy khi specific environment được inject — phù hợp cho:
- Setup environment-specific services
- Register global event handlers

> 📄 **Code ví dụ:** [`examples/06-provideenvironmentinitializer.ts`](examples/06-provideenvironmentinitializer.ts)

### providePlatformInitializer

Chạy khi platform boot — phù hợp cho:
- Platform-level initialization
- Global DOM setup

> 📄 **Code ví dụ:** [`examples/07-provideplatforminitializer.ts`](examples/07-provideplatforminitializer.ts)

> **Tóm gọn 1 câu:** Ba initializer chia ba tầng khởi động: Platform (boot sớm nhất) → Environment (khi service được inject) → App (trước khi app mở cửa).

## Lưu ý quan trọng

- **Migration tool**: Angular 19 cung cấp migration command để convert code cũ sang format mới (`ng generate @angular/core:app-initializer-migration`)
- **Deprecated**: `APP_INITIALIZER` / `ENVIRONMENT_INITIALIZER` / `PLATFORM_INITIALIZER` tokens đã deprecated từ v19, vẫn hoạt động (backward compatible) nhưng không nên dùng cho code mới
- **Execution order**: Platform → Environment → App
- Tham khảo official: [Angular 19 Release Blog](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84)

> **Tóm gọn 1 câu:** Token cũ vẫn chạy nhưng đã bị đánh dấu "nghỉ hưu" — code mới hãy dùng `provide*Initializer()` và để migration tool lo phần chuyển đổi.

## Reference

- [Angular Initializer Providers](https://angular.dev/api/core/provideAppInitializer)
- [APP_INITIALIZER Migration](https://angular.dev/update-guide)
- [Angular 19 Release Notes](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84)