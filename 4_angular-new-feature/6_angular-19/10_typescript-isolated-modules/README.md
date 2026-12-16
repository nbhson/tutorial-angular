# 10. TypeScript Isolated Modules Support

> Ghi chú version: feature này có từ **v18.2, không phải new v19** — tài liệu này nằm trong series v19 vì v19 kế thừa và khuyến nghị bật mặc định cho project mới.

## Mô tả

Angular hỗ trợ `isolatedModules` trong TypeScript compiler options. Khi bật, TypeScript code sẽ được transpile qua **esbuild bundler** thay vì TypeScript compiler trực tiếp — dẫn đến **performance boost lên đến 10%** trong production build times.

Hãy hình dung: trước đây mỗi file TypeScript được "dịch" sang JavaScript bởi đội TS compiler — chậm và cẩn thận kiểu thợ thủ công. Khi bật `isolatedModules`, Angular giao việc dịch lại cho esbuild — kiểu nhân viên làm việc nhanh theo từng file đơn lẻ, kết quả là build nhanh hơn hẳn.

> **Tóm gọn 1 câu:** `isolatedModules` = thuê "dịch giả" esbuild thay TS compiler để dịch từng file độc lập, build nhanh hơn tới 10%.

## Vấn đề giải quyết

Mục này nói về việc tại sao cần bật `isolatedModules` — đọc để hiểu những "nút thắt" của đường build cũ mà tính năng này gỡ bỏ.

Trước đây:
- TypeScript transpile qua TS compiler → chậm hơn
- Không tận dụng được esbuild optimizations
- Bundle size lớn hơn do thiếu optimization passes

> 📄 **Code ví dụ:** [`examples/01-van-e-giai-quyet.json`](examples/01-van-e-giai-quyet.json)

> 📄 **Code ví dụ:** [`examples/02-van-e-giai-quyet.json`](examples/02-van-e-giai-quyet.json)

> **Tóm gọn 1 câu:** Đường build cũ "dịch chậm, bundle nặng" — `isolatedModules` đổi tuyến xe sang esbuild để giải quyết cả ba vấn đề trên.

## Cách hoạt động

Mục này minh họa luồng dịch code trước và sau khi bật `isolatedModules`, giúp bạn thấy chính xác "nhân viên dịch" nào đứng giữa source và JS output.

- Luồng dịch code: trước — `TypeScript Source → TypeScript Compiler → JS Output`; sau — `TypeScript Source → esbuild Bundler → JS Output (optimized)`.

> 📄 **Sơ đồ:** [`examples/09-so-do-luong-dich-code-truoc-va-sau.txt`](examples/09-so-do-luong-dich-code-truoc-va-sau.txt)

**esbuild optimizations:**
- Inline `const` enums where possible
- Inline regular enums where possible
- Remove Babel-based optimization passes for TypeScript
- Better tree-shaking
- Faster transpilation

## Files trong project

### tsconfig.json — Configuration

> 📄 **Code ví dụ:** [`examples/03-tsconfig-json-configuration.json`](examples/03-tsconfig-json-configuration.json)

### `src/app/app.component.ts` — Component example

> 📄 **Code ví dụ:** [`examples/04-src-app-app-component-ts-component-example.ts`](examples/04-src-app-app-component-ts-component-example.ts)

## Bật isolatedModules

### Bước 1: Update tsconfig.json

> 📄 **Code ví dụ:** [`examples/05-buoc-1-update-tsconfig-json.json`](examples/05-buoc-1-update-tsconfig-json.json)

### Bước 2: Đảm bảo useDefineForClassFields

> 📄 **Code ví dụ:** [`examples/06-buoc-2-am-bao-usedefineforclassfields.json`](examples/06-buoc-2-am-bao-usedefineforclassfields.json)

> `useDefineForClassFields: true` giúp đảm bảo output code size tối ưu.

### Bước 3: Kiểm tra TypeScript errors

> 📄 **Code ví dụ:** [`examples/07-buoc-3-kiem-tra-typescript-errors.sh`](examples/07-buoc-3-kiem-tra-typescript-errors.sh)

## Performance Improvements

| Metric | isolatedModules: false | isolatedModules: true |
|--------|----------------------|----------------------|
| Production build time | Baseline | **-10% faster** |
| Enum handling | TypeScript compiler | esbuild inline |
| Babel passes | TypeScript → Babel | JavaScript only |
| Source maps | TS-based | Bundler-based |

> **Cách đọc bảng này:** mỗi dòng là một "khía cạnh" của build (thời gian, enum, Babel, sourcemap); so sánh cột giữa (bật `false`) và cột phải (bật `true`) để thấy đổi gì. Dòng quan trọng nhất là dòng đầu — thời gian build production.

## isolatedModules Rules

Mục này liệt kê các quy tắc TypeScript ép bạn tuân theo khi bật `isolatedModules`. Đọc để tránh gặp error bất ngờ sau khi bật.

Khi bật `isolatedModules`, TypeScript enforce thêm rules:

> 📄 **Code ví dụ:** [`examples/08-isolatedmodules-rules.ts`](examples/08-isolatedmodules-rules.ts)

## Khi nào dùng isolatedModules?

Mục này giúp bạn quyết định có nên bật ngay hay không, dựa trên loại project đang làm.

- **Mọi project mới** (Angular 18.2+) — nên bật ngay
- **Existing projects** — enable khi upgrade Angular
- **Performance critical** projects — cần build time optimization
- **CI/CD pipelines** — giảm build time

> **Tóm gọn 1 câu:** Project mới bật luôn, project cũ bật khi upgrade — gần như mọi trường hợp đều có lợi, không có lý do để chần chừ.

## Lưu ý quan trọng

Mục này nêu những cái bẫy thường gặp với `isolatedModules`. Đọc kỹ để không ngỡ là feature "thay thế được hết".

- **Type checking**: `isolatedModules` KHÔNG thay thế type checking. Vẫn cần chạy `tsc --noEmit` riêng (không có lệnh `ng build --type-check`)
- **Source maps**: Khi bật script sourcemaps + isolatedModules, sourcemap behavior có thể khác
- **Third-party libraries**: Các library code vẫn được xử lý qua Babel, không thay đổi

Giống như đổi sang dùng robot gấp hàng: gấp nhanh hơn, nhưng việc kiểm tra chất lượng hàng (type checking) vẫn phải làm thủ công như cũ.

> **Tóm gọn 1 câu:** `isolatedModules` chỉ tăng tốc việc dịch code, không thay thế type checking — vẫn phải chạy `tsc --noEmit` riêng.

## Reference

- [TypeScript isolatedModules](https://www.typescriptlang.org/tsconfig#isolatedModules)
- [Angular Build Optimization](https://angular.dev/tools/cli/build)
- [Angular 18.2 Release Notes](https://blog.angular.dev/angular-v18-2-is-now-available-7c66a836b01e)
- [esbuild in Angular](https://angular.dev/tools/cli/builders/application-builder)