# Signal Forms Trở Nên Stable

## Tổng quan

Mục này nói về việc Signal Forms chính thức "tốt nghiệp" experimental. Đọc để biết bạn giờ có thể dùng form API mới này trong production mà không lo cảnh báo.

Signal Forms phát hành dạng experimental ở Angular 21 và trở thành **stable** trong Angular 22. Các cảnh báo experimental đã biến mất. API bạn đã biết vẫn giữ nguyên. Ví von: experimental giống đồ ăn đang ở giai đoạn "thử menu" — giờ đầu bếp đã ghi món vào menu chính thức, vị không đổi.

## Tính năng chính

Mục này liệt kê 5 cải tiến của Signal Forms ở v22. Đọc để biết ngoài chuyện stable ra thì API còn được va vào đâu.

- **API stable**: Không còn cảnh báo experimental
- **Lỗi validation có kiểu**: `FieldState.getError()` được định kiểu đúng để hỗ trợ autocomplete
- **Validator mới (single-source: angular.love)**: Validator `date` và `limit` giờ là public
- **Hiệu năng**: `FormField.parseErrors` không còn tính toán lại vô lý
- **Model dạng plain-object (single-source: angular.love)**: Hỗ trợ rõ ràng hơn cho custom controls

## Ví dụ Code

### Login Form với Signal Forms

> 📄 **Code ví dụ:** [`examples/01-login-form-voi-signal-forms.ts`](examples/01-login-form-voi-signal-forms.ts)

### Registration Form với Validators

> 📄 **Code ví dụ:** [`examples/02-registration-form-voi-validators.ts`](examples/02-registration-form-voi-validators.ts)

> ⚠️ Đính chính: Signal Forms **không dùng `[formGroup]`** (đó là Reactive Forms cũ). Binding đúng là `[formField]` cho từng field (`[field]` là tên ở bản experimental v21, v22 dùng `[formField]`).

### Custom Validators

> 📄 **Code ví dụ:** [`examples/03-custom-validators.ts`](examples/03-custom-validators.ts)

## Cải Tiến trong Angular 22

| Tính năng | Mô tả |
|---------|-------------|
| **Validator date/limit public (single-source)** | Giờ thuộc hợp đồng (contract) stable — chỉ thấy trong bài angular.love, changelog chính thức chỉ ghi "graduate signal forms APIs to public API" |
| **getError có kiểu** | Autocomplete thật thay vì `any` — khớp changelog `add FieldState.getError()` |
| **Hướng dẫn field metadata (single-source)** | Ghi lại các pattern trước đây không chính thức |
| **Hiệu năng** | Giảm các lần tính toán lại không cần thiết — khớp changelog `avoid spurious recomputation in FormField.parseErrors`, `avoid redundant invalidations in parser errors signal` |
| **Model dạng plain-object (single-source)** | Hỗ trợ custom control tốt hơn |

> **Cách đọc bảng này:** đọc từng dòng là một cải tiến — cột Tính năng nói nó là gì, cột Mô tả ghi rõ phần nào khớp changelog chính thức, phần nào chỉ thấy trong bài angular.love.

> **Tóm gọn 1 câu:** Signal Forms v22 stable + lỗi validation có kiểu + validator `date`/`limit` công khai — form API mới này giờ đủ "thẻ hành nghề".

## Migration từ v21

Mục này trả lời câu hỏi bạn quan tâm nhất: đã dùng Signal Forms ở v21 thì phải sửa gì? Câu trả lời là không — đọc để an tâm.

Nếu bạn đã dùng Signal Forms ở v21, không cần thay đổi gì - API giống hệt:

> 📄 **Code ví dụ:** [`examples/04-migration-tu-v21.ts`](examples/04-migration-tu-v21.ts)

## Tham khảo
- [Angular 22: Key Features and Changes](https://angular.love/angular-22-key-features-and-changes)
