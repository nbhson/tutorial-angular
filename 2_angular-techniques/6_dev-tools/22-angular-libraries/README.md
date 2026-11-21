# Angular Libraries (Tạo & Publish Lib)

> Nguồn: https://angular.dev/tools/libraries

## Tổng quan
Repo chưa có guide tạo lib riêng. Chuẩn: `ng generate library <tên>` → build bằng `ng-packagr` → publish npm. Ví von: lib giống nồi lẩu gia truyền — nấu một lần ở một chỗ, cả nhà (mọi project) cùng xơi, khỏi mỗi nhà nấu một nồi.

## Điểm chính
- Mỗi lib có `public-api.ts` (barrel exports); secondary entry points cho module lớn.
- Build: `ng build my-lib`; test consumer qua `npm link` trước khi publish.

> **Tóm gọn 1 câu:** Tạo lib bằng `ng generate library`, xuất code qua `public-api.ts`, thử `npm link` trước khi publish lên npm.

## Ví dụ Code
> 📄 **Code ví dụ:** [`examples/01-vi-du-code.sh`](examples/01-vi-du-code.sh)

> 📄 **Code ví dụ:** [`examples/02-vi-du-code.ts`](examples/02-vi-du-code.ts)

## Tham khảo
- [Libraries](https://angular.dev/tools/libraries)
