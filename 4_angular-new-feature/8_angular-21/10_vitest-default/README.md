# 10. Vitest là Default Test Framework (Angular 21)

## Tổng quan

Mục này trả lời: v21 đổi gì về test? Hãy hình dung chuyển từ Jasmine/Karma sang Vitest như thay chiếc xe tải cũ chạy bằng xăng thủ công lấy chiếc xe đua điện — nhẹ hơn, nổ máy là chạy, không cần lắp thêm phụ tùng (browser).

Angular 21 đưa **Vitest** trở thành **default test framework** cho project mới. Previously, Jasmine + Karma là default. Vitest là lightweight test framework với blazing fast test execution, support cho TypeScript, ESM, và source code transformation.

> **Tóm gọn 1 câu:** Từ v21, project mới mặc định chạy test bằng Vitest trên Node.js — nhanh, không cần browser, khỏi kéo Karma theo.

## Tại sao cần Vitest?

Mục này cho thấy sự khác biệt ngay trong code: cùng một test viết theo hai framework.

### Jasmine/Karma (trước)

> 📄 **Code ví dụ:** [`examples/01-jasmine-karma-truoc.sh`](examples/01-jasmine-karma-truoc.sh)

### Vitest (sau)

> 📄 **Code ví dụ:** [`examples/02-vitest-sau.sh`](examples/02-vitest-sau.sh)

## So sánh

| Jasmine/Karma (trước) | Vitest (sau) |
|---|---|
| Chậm khi project lớn | Blazing fast execution |
| Cần browser để chạy tests | Chạy trên Node.js |
| CommonJS-based | ESM-native |
| Config phức tạp hơn | Config đơn giản hơn |
| Karma browser launcher cần thiết | Không cần Karma |

> **Cách đọc bảng này:** đọc theo từng dòng — bên trái là chi phí của Jasmine/Karma, bên phải là Vitest gỡ gạc từng điểm, nổi bật nhất là không cần browser.

> **Tóm gọn 1 câu:** Vitest bỏ được cả "bộ khung" Karma: chạy trên Node, ESM-native, config đơn giản — test nhanh vì hành trang nhẹ.

## Setup

Hai đường dưới đây: project mới tạo thì có sẵn Vitest, project cũ thì migrate theo lệnh migration.

### Project Mới (Angular 21+)

> 📄 **Code ví dụ:** [`examples/03-project-moi-angular-21.sh`](examples/03-project-moi-angular-21.sh)

### Migration từ Jasmine/Karma

> 📄 **Code ví dụ:** [`examples/04-migration-tu-jasmine-karma.sh`](examples/04-migration-tu-jasmine-karma.sh)

## Ví dụ

### Test File với Vitest

> 📄 **Code ví dụ:** [`examples/05-test-file-voi-vitest.ts`](examples/05-test-file-voi-vitest.ts)

### Vitest Config (Angular builder chính thức)

Từ Angular 21, Vitest chạy qua builder **`@angular/build:unit-test`** (không cần plugin `@analogjs/vitest-angular` thủ công cho project mới). Cấu hình test nằm trong `angular.json` qua `runnerConfig`:

> 📄 **Code ví dụ:** [`examples/06-vitest-config-angular-builder-chinh-thuc.json`](examples/06-vitest-config-angular-builder-chinh-thuc.json)

> 📄 **Code ví dụ:** [`examples/07-vitest-config-angular-builder-chinh-thuc.ts`](examples/07-vitest-config-angular-builder-chinh-thuc.ts)

> ℹ️ Các project dùng `@analogjs/vitest-angular` trước đây vẫn chạy, nhưng project mới nên dùng builder `@angular/build:unit-test` + `runnerConfig` theo [blog v21](https://blog.angular.dev/announcing-angular-v21-57946c34f14b).

> **Tóm gọn 1 câu:** Từ v21 chạy Vitest qua builder chính thức `@angular/build:unit-test` cấu hình trong `angular.json` — khỏi cài plugin bên thứ ba cho project mới.

## Migration

Ba bước migrate dưới đây theo đúng thứ tự: chạy schematic, cập nhật scripts, dọn Karma config. Lưu ý danh sách bước nhảy từ 1 sang 3–4 là theo tài liệu gốc, không có bước 2.

### Bước 1 — Chạy schematic chính thức

> 📄 **Code ví dụ:** [`examples/08-buoc-1-chay-schematic-chinh-thuc.sh`](examples/08-buoc-1-chay-schematic-chinh-thuc.sh)

Schematic tự cài deps, sinh `runnerConfig`, gắn builder `@angular/build:unit-test` vào `angular.json`.

### Bước 3 — Cập nhật package.json scripts

> 📄 **Code ví dụ:** [`examples/09-buoc-3-cap-nhat-package-json-scripts.json`](examples/09-buoc-3-cap-nhat-package-json-scripts.json)

### Bước 4 — Xóa Karma config

> 📄 **Code ví dụ:** [`examples/10-buoc-4-xoa-karma-config.sh`](examples/10-buoc-4-xoa-karma-config.sh)

> **Tóm gọn 1 câu:** Migration gói gọn trong 3 việc: chạy schematic, chỉnh package.json scripts, rồi tiễn Karma config ra khỏi project.

## Best Practices

Mục này là 4 quy tắc để chuyển sang Vitest êm Ru — đặc biệt chiến lược migrate dần cho project lớn.

1. **Dùng Vitest cho project mới** — Đã là default từ Angular 21
2. **Migrate project lớn dần dần** — Có thể dùng song song Jasmine và Vitest
3. **Sử dụng `globals: true`** — Để không cần import `describe`, `it`, `expect`
4. **Test isolation** — Mỗi test chạy độc lập, không share state

> **Tóm gọn 1 câu:** Project mới dùng Vitest ngay, project lớn migrate từng phần, bật `globals: true` cho đỡ import, và giữ test độc lập như từng căn hộ riêng.

## Tham khảo

- [Angular 21 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Vitest Official](https://vitest.dev/)
- [Angular Vitest Migration Guide](https://angular.dev/reference/migrations/vitest-migration)