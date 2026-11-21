# 11. Angular Diagnostics — Unused Standalone Imports

> Ghi chú đánh số: folder đang tên `10_new-angular-diagnostics` trùng số với `10_typescript-isolated-modules` — đúng ra nên là `11_` để tránh trùng thứ tự. Giữ nguyên tên để tránh gãy link.

## Mô tả

Angular 19 giới thiệu **extended diagnostics** mới — phát hiện các standalone imports không được sử dụng trong templates. Tính năng này giúp giảm bundle size và improve compile time bằng cách identify unused declarations. Ví von: giống như soát vé tại cửa — compiler giờ kiểm tra từng "vé import", vé nào không ai dùng sẽ bị gạch ngay khỏi đoàn, đoàn (bundle) nhờ thế nhẹ đi.

> **Tóm gọn 1 câu:** Extended diagnostics của v19 gạch tên import thừa ngay lúc compile — bundle nhẹ hơn, compile nhanh hơn.

## Vấn đề giải quyết

Mục này nói về hiện trạng "âm thầm phình to" của bundle trước v19.

> 📄 **Code ví dụ:** [`examples/01-van-e-giai-quyet.ts`](examples/01-van-e-giai-quyet.ts)

Trước Angular 19:
- Không có warning khi import unused components
- Bundle size tăng vô hình
- Compile time chậm hơn

> **Tóm gọn 1 câu:** Trước v19, import thừa là "kẻ ăn trộm vô hình" — không ai báo, bundle cứ phình và compile cứ chậm.

## Cú pháp — Configuration trong tsconfig.json

Mục này nói về cách bật/tinh chỉnh diagnostics qua tsconfig.

> 📄 **Code ví dụ:** [`examples/02-cu-phap-configuration-trong-tsconfig-json.json`](examples/02-cu-phap-configuration-trong-tsconfig-json.json)

## Diagnostic Levels

Mục này nói về ba mức độ phản ứng khi phát hiện import thừa. Đọc để chọn mức phù hợp cho từng loại project.

### `warning` (Default)

> 📄 **Code ví dụ:** [`examples/03-warning-default.json`](examples/03-warning-default.json)

Hiển thị warning nhưng **KHÔNG** fail compilation. Developers có thể thấy message nhưng build vẫn thành công.

### `error`

> 📄 **Code ví dụ:** [`examples/04-error.json`](examples/04-error.json)

Fail toàn bộ compilation nếu có unused imports. **Strict mode** — buộc developers phải clean up.

### `suppress`

> 📄 **Code ví dụ:** [`examples/05-suppress.json`](examples/05-suppress.json)

Tắt hoàn toàn diagnostic. Hữu ích khi bạn cố ý giữ unused imports (ví dụ: re-export purposes).

Ví von: ba mức giống ba thái độ của quản lý với nhân viên đi muộn — `warning` nhắc nhẹ, `error` phạt cứng, `suppress` giả bộ không thấy.

> **Tóm gọn 1 câu:** Ba mức `warning`/`error`/`suppress` cho bạn tuỳ quyền "soát vé": nhắc nhẹ, chặn cứng, hoặc giả điếc.

## Files trong project

### `src/app/app.component.ts`

> 📄 **Code ví dụ:** [`examples/06-src-app-app-component-ts.ts`](examples/06-src-app-app-component-ts.ts)

> Component này minh họa concept — trong thực tế bạn sẽ có unused imports trigger diagnostic.

### tsconfig.json configuration

> 📄 **Code ví dụ:** [`examples/07-tsconfig-json-configuration.json`](examples/07-tsconfig-json-configuration.json)

## So sánh với trước Angular 19

Mục này đặt trước và sau v19 cạnh nhau để thấy giá trị của diagnostics.

| Feature | Trước Angular 19 | Angular 19 |
|---------|------------------|------------|
| Unused import detection | ❌ Không có | ✅ Extended diagnostics |
| Bundle size warning | ❌ Không | ✅ Warning/Error |
| Configurable | ❌ | ✅ warning/error/suppress |
| Compile time impact | ❌ Không detect | ✅ Giảm khi clean imports |

> **Cách đọc bảng này:** so từng dòng giữa cột "Trước" và "v19" — cả bốn dòng đều có sự chênh lệch, càng xác nhận đây là tính năng "từ không có thành có đủ".

> **Tóm gọn 1 câu:** Bảng này chứng minh v19 biến việc dọn import thừa từ "không ai quản" thành "có máy soát vé 4 lớp".

## Các loại extended diagnostics khác

Angular 19 hỗ trợ nhiều diagnostics khác:

> 📄 **Code ví dụ:** [`examples/08-cac-loai-extended-diagnostics-khac.json`](examples/08-cac-loai-extended-diagnostics-khac.json)

### `uninvokedFunction` (mới v19)

Phát hiện function được tham chiếu mà không invoke trong template — lỗi hay gặp khi quên `()`:

> 📄 **Code ví dụ:** [`examples/09-uninvokedfunction-moi-v19.html`](examples/09-uninvokedfunction-moi-v19.html)

> 📄 **Code ví dụ:** [`examples/10-uninvokedfunction-moi-v19.json`](examples/10-uninvokedfunction-moi-v19.json)

### `strictStandalone` (mới v19)

Enforce mọi component/directive/pipe đều khai báo `standalone` explicit (hoặc tuân thủ standalone-by-default), bắt lỗi khi còn component non-standalone lẫn vào graph:

> 📄 **Code ví dụ:** [`examples/11-strictstandalone-moi-v19.json`](examples/11-strictstandalone-moi-v19.json)

Kết hợp với schematic migration standalone:

> 📄 **Code ví dụ:** [`examples/12-strictstandalone-moi-v19.sh`](examples/12-strictstandalone-moi-v19.sh)

### Schematic dọn unused imports

Sau khi bật `unusedStandaloneImports: warning/error`, dùng schematic để auto-cleanup:

> 📄 **Code ví dụ:** [`examples/13-schematic-don-unused-imports.sh`](examples/13-schematic-don-unused-imports.sh)

## Use Cases phổ biến

Mục này gợi ý cấu hình theo từng bối cảnh thực tế — đọc để chọn ngay cấu hình hợp với project của bạn.

### CI/CD pipeline
> 📄 **Code ví dụ:** [`examples/14-ci-cd-pipeline.json`](examples/14-ci-cd-pipeline.json)

### Development — warning only
> 📄 **Code ví dụ:** [`examples/15-development-warning-only.json`](examples/15-development-warning-only.json)

### Legacy project — suppress temporarily
> 📄 **Code ví dụ:** [`examples/16-legacy-project-suppress-temporarily.json`](examples/16-legacy-project-suppress-temporarily.json)

## Khi nào dùng?

- **New projects**: bật `warning` ngay từ đầu
- **Existing projects**: bật `warning` trước, fix dần, rồi chuyển sang `error`
- **CI/CD**: set `error` để enforce code quality
- **Performance critical**: giảm bundle size bằng cách remove unused imports

> **Tóm gọn 1 câu:** Đi dần từ `warning` lên `error` theo độ trưởng thành của project, và để CI/CD làm "chốt chặn cuối".

## Reference

- [Angular Extended Diagnostics](https://angular.dev/reference/configuration/extended-diagnostics)
- [unusedStandaloneImports](https://angular.love/angular-19-whats-new)
- [Angular 19 Release Notes](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84)
- [krishnamohan.dev — Angular 19 Diagnostics](https://krishnamohan.dev/blog/angular-19-new-diagnostic/)