# 3. Template Type Checking (đã hiệu chỉnh)

> Đính chính: `strictTemplates` có từ **v9**, KHÔNG phải mới v20.
> Mới trong v20 chỉ là **host-bindings polish** (#60267) + extended diagnostics
> (#60495/#60279/#59443).

## Trạng thái đúng

Mục này định vị đúng mốc thời gian: `strictTemplates` có từ v9, còn v20 chỉ thêm polish và extended diagnostics — đọc để tránh ghi nhận nhầm "mới v20".

> 📄 **Code ví dụ:** [`examples/01-trang-thai-ung.ts`](examples/01-trang-thai-ung.ts)

> **Tóm gọn 1 câu:** `strictTemplates` là hàng cũ từ v9 — v20 chỉ "bổ sung ăn khớp" thêm host-bindings và diagnostics.

## Tại sao cần feature này?

Mục này nói về cái giá của template "không được check kiểu" — những lỗi chỉ bật ra lúc runtime mà bạn phải trả giá bằng đêm trực production.

| Vấn đề | Giải thích |
|---|---|
| **Runtime errors** | Template errors chỉ xuất hiện khi chạy app |
| **Loose typing** | Template không check types nghiêm ngặt |
| **IDE support** | Không có autocomplete trong template |
| **Refactoring** | Rename property trong class không update template |

> **Cách đọc bảng này:** mỗi dòng là một rủi ro khi template không được check kiểu; tất cả đều được `strictTemplates` + diagnostics giảm thiểu — đọc để nhận ra lỗi mình hay gặp thuộc dòng nào.

Ví von: template không check kiểu giống như đi thi không được soát lại bài — sai sót chỉ phát hiện khi đã nộp bài (app đã chạy). Bật `strictTemplates` là có "người soát đề" soi ngay khi viết.

Angular 20 cải thiện (không phải mới hoàn toàn):
- Host-bindings type-check polish (#60267)
- Extended diagnostics (#60495/#60279/#59443)

## Ví dụ thực tế

Mục này gom các snippet cho thấy `strictTemplates` bắt lỗi ở đâu — input, method call, directive, two-way. Đọc để biết compiler soi được gì.

### 1. Strict Input Type Checking

> 📄 **Code ví dụ:** [`examples/02-1-strict-input-type-checking.ts`](examples/02-1-strict-input-type-checking.ts)

> 📄 **Code ví dụ:** [`examples/03-1-strict-input-type-checking.html`](examples/03-1-strict-input-type-checking.html)

### 2. Safe Method Calls

> 📄 **Code ví dụ:** [`examples/04-2-safe-method-calls.ts`](examples/04-2-safe-method-calls.ts)

> 📄 **Code ví dụ:** [`examples/05-2-safe-method-calls.html`](examples/05-2-safe-method-calls.html)

### 3. Directive Type Checking

> 📄 **Code ví dụ:** [`examples/06-3-directive-type-checking.ts`](examples/06-3-directive-type-checking.ts)

> 📄 **Code ví dụ:** [`examples/07-3-directive-type-checking.html`](examples/07-3-directive-type-checking.html)

### 4. Two-way Binding Safety

> 📄 **Code ví dụ:** [`examples/08-4-two-way-binding-safety.ts`](examples/08-4-two-way-binding-safety.ts)

## So sánh đúng

Mục này đặt code "trước" (strictTemplates từ v9) cạnh "polish v20" — điểm khác chỉ là độ chặt tăng thêm, không phải bật lên từ số 0. Đọc để khỏi tưởng nó mới hoàn toàn.

### Trước (strictTemplates đã có từ v9)

> 📄 **Code ví dụ:** [`examples/09-truoc-stricttemplates-a-co-tu-v9.ts`](examples/09-truoc-stricttemplates-a-co-tu-v9.ts)

### Polish trong v20 (#60267 + extended diagnostics)

> 📄 **Code ví dụ:** [`examples/10-polish-trong-v20-60267-extended-diagnostics.ts`](examples/10-polish-trong-v20-60267-extended-diagnostics.ts)

**Lợi ích:**
- ✅ Catch errors khi build, không phải runtime
- ✅ Better IDE support (autocomplete, errors)
- ✅ Safe refactoring
- ✅ Better code quality

## Best practices

1. **Bật `strictTemplates: true`** trong tsconfig.json
2. **Dùng `@Input({ required: true })`** cho required inputs
3. **Handle null values** trong template
4. **Update templates** khi refactor component
5. **Use strict TypeScript config**

> **Tóm gọn 1 câu:** Bật `strictTemplates` là cho compiler "soát bài" template ngay lúc build — bắt lỗi sớm, refactor an toàn, IDE đoán đúng ý hơn.

> **Tóm gọn 1 câu:** So sánh chỉ để thấy v20 "ăn khớp" tốt hơn — `strictTemplates` vẫn là nền từ v9, đừng ghi công nhầm cho v20.

## Chạy thử

Mục này hướng dẫn kiểm chứng type checking template. **Lưu ý:** folder này chỉ chứa `examples/` (snippet), **không có `package.json`** — tính năng nằm ở compiler, hãy chép code vào một project Angular 20 có `strictTemplates: true` trong `tsconfig` rồi `ng build` để thấy lỗi ngay lúc build.

- Lệnh kiểm chứng build-time: tạo project Angular 20 bật `strictTemplates`, chép snippet vào rồi `ng build` — lỗi template hiện ngay ở bước build.

> 📄 **Code ví dụ:** [`examples/11-chay-thu-ng-build.sh`](examples/11-chay-thu-ng-build.sh)

> **Tóm gọn 1 câu:** Đây là tính năng build-time — folder chỉ có `examples/` để chép vào project Angular 20 bật `strictTemplates`, rồi `ng build` để compiler bắt lỗi template.

## Reference URL chính thức

- [Template type checking — Angular guide](https://angular.dev/tools/cli/template-typecheck)
- [Extended diagnostics — Angular](https://angular.dev/extended-diagnostics)
- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0)
