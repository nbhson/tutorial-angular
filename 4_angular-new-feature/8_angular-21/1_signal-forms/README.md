# 1. Signal Forms (Angular 21 — Experimental)

## Tổng quan

Mục này trả lời: Signal Forms là gì và nó đáng chú ý ở đâu? Hãy hình dung reactive forms cũ như bộ hồ sơ giấy cần nhiều con dấu (FormBuilder, OnInit, directives); Signal Forms như một biểu mẫu điện tử — điền xong tự động lưu, tự động kiểm tra, không cần cầm thủ công từng tờ.

Angular 21 giới thiệu **Signal Forms** — một cách mới để xây dựng reactive forms sử dụng Signals thay vì `FormBuilder` truyền thống. Đây là API experimental, cho phép forms tương tác trực tiếp với Signal system, giúp forms tự động reactive mà không cần `OnInit` hay `FormBuilder`.

> ⚠️ **Lưu ý**: Signal Forms vẫn đang ở giai đoạn experimental. API và behavior có thể thay đổi trước khi release stable.

> **Tóm gọn 1 câu:** Signal Forms thay bộ hồ sơ giấy FormBuilder bằng biểu mẫu điện tử dựa trên signals — tự reactive, ít boilerplate, nhưng vẫn experimental nên chờ stable rồi dùng production.

## API mới

Mục này giới thiệu bộ ba cốt lõi: `signal()` làm model, `form()` với schema validation, và `[field]` directive trong template.

> 📄 **Code ví dụ:** [`examples/01-api-moi.ts`](examples/01-api-moi.ts)

## Tại sao cần Signal Forms?

Mục này kể "nỗi đau" của reactive forms truyền thống — mỗi cách làm đều có một chi phí kèm theo.

Trước Angular 21, reactive forms yêu cầu `FormBuilder`, `OnInit`, và boilerplate khá nhiều:

| Cách làm | Nhược điểm |
|---|---|
| `FormBuilder.group()` | Phải inject `FormBuilder`, implement `OnInit` |
| `formControlName` directive | Template coupling, không typesafe cho validation |
| Validation với `Validators.*` | Validation logic tách rời khỏi model definition |

> **Cách đọc bảng này:** cột Cách làm là phương án truyền thống, cột Nhược điểm chỉ ra cái giá phải trả — cả ba đều bị Signal Forms "gỡ gạc" bằng cách gắn form vào signal system.

Signal Forms giải quyết bằng cách kết hợp forms với Signal system — form state tự động reactive.

> **Tóm gọn 1 câu:** Cách cũ mỗi bước một thủ tục; Signal Forms gộp tất cả vào model signal — validation viết cạnh model, form tự reactive.

## Ví dụ thực tế

Bốn khối dưới đây so sánh trước/sau Angular 21 — cùng một form, viết theo hai phong cách.

### Component Class — Trước Angular 21

> 📄 **Code ví dụ:** [`examples/02-component-class-truoc-angular-21.ts`](examples/02-component-class-truoc-angular-21.ts)

### Template — Trước Angular 21

> 📄 **Code ví dụ:** [`examples/03-template-truoc-angular-21.html`](examples/03-template-truoc-angular-21.html)

### Component Class — Sau Angular 21 (Signal Forms)

> 📄 **Code ví dụ:** [`examples/04-component-class-sau-angular-21-signal-forms.ts`](examples/04-component-class-sau-angular-21-signal-forms.ts)

### Template — Sau Angular 21 (Signal Forms)

> 📄 **Code ví dụ:** [`examples/05-template-sau-angular-21-signal-forms.html`](examples/05-template-sau-angular-21-signal-forms.html)

## Phân tích chi tiết

Mục này mổ xẻ 5 mảnh ghép của Signal Forms: từ tạo model, tạo form, binding template, xử lý lỗi, tới two-way sync. Đọc theo thứ tự sẽ lắp được bức tranh trọn vẹn.

### 1. `signal()` — Tạo Form Model

Mục này nói về bước đầu tiên: thay cả `FormBuilder.group()` bằng một `signal()` thuần.

> 📄 **Code ví dụ:** [`examples/06-1-signal-tao-form-model.ts`](examples/06-1-signal-tao-form-model.ts)

- Thay thế `FormBuilder.group()` bằng một `signal()` đơn giản
- Model là một signal reactive — thay đổi tự động trigger update
- Không cần `OnInit` để init form

> **Tóm gọn 1 câu:** Model của form giờ chỉ là một `signal()` — dữ liệu form "sống" ngay từ khi khai báo, không cần lễ ra mắt `OnInit`.

### 2. `form()` — Tạo Signal Form

Mục này nói về bước "đội mũ validation": `form()` nhận model signal và schema callback, gắn luật kiểm tra ngay cạnh từng field.

> 📄 **Code ví dụ:** [`examples/07-2-form-tao-signal-form.ts`](examples/07-2-form-tao-signal-form.ts)

- `form()` nhận signal model và schema callback làm tham số
- Schema callback receives `path` object — đại diện cho từng field
- Validation functions (`required`, `minLength`, `maxLength`) nhận path để bind validation rules
- Kết quả: form object có method `.value()`, `.invalid()`, `.errors()` cho từng field

> **Tóm gọn 1 câu:** `form()` giống người kiểm hồ sơ: nhận model signal, gắn schema validation vào từng field, và luôn sẵn sàng trả lời "value gì, invalid chưa, lỗi đâu".

### 3. `[field]` Directive — Binding trong Template

Mục này nói về cách nối form vào UI: `[field]` thay thế `formControlName` quen thuộc.

> 📄 **Code ví dụ:** [`examples/08-3-field-directive-binding-trong-template.html`](examples/08-3-field-directive-binding-trong-template.html)

- Thay thế `formControlName` bằng `[field]` directive
- `[field]` chịu trách nhiệm bind form field đến UI component
- Cần import `field` directive trước khi sử dụng

> **Tóm gọn 1 câu:** `[field]` là cây cầu nối giữa form signal và ô input trên màn hình — một attribute thay cho cả cú pháp `formControlName`.

### 4. Error Handling Mới

Mục này nói về cách lỗi validation được trình bày: dạng array với thuộc tính `kind` thay vì object lộn xộn.

> 📄 **Code ví dụ:** [`examples/09-4-error-handling-moi.html`](examples/09-4-error-handling-moi.html)

- Validation errors được trả về dưới dạng array
- Mỗi error object có property `kind` (ví dụ: `'required'`, `'minLength'`)
- Dễ iterate và hiển thị lỗi cụ thể cho từng field

> **Tóm gọn 1 câu:** Lỗi giờ là một danh sách gọn gàng với nhãn `kind` rõ ràng — như phiếu kiểm tra chất lượng từng mục, dễ loop hiển thị cho user.

### 5. Two-Way Binding với Signal Model

Mục này nói về ưu điểm đắt giá nhất: form và model tự sync hai chiều như hai chiều gương soi.

> 📄 **Code ví dụ:** [`examples/10-5-two-way-binding-voi-signal-model.ts`](examples/10-5-two-way-binding-voi-signal-model.ts)

- Khi update giá trị qua `personForm`, model `person` **tự động sync** ngược lại
- Đây là ưu điểm lớn — không cần thủ công sync giữa form và model

> **Tóm gọn 1 câu:** Form đổi thì model đổi, model đổi thì form đổi — hai chiều soi gương tự động, không cần bạn làm trung gian.

## So sánh trước và sau Angular 21

Bốn file code dưới đây là bộ so sánh trọn vẹn: class + template của cả hai thời kỳ.

### Trước Angular 21

> 📄 **Code ví dụ:** [`examples/11-truoc-angular-21.ts`](examples/11-truoc-angular-21.ts)

> 📄 **Code ví dụ:** [`examples/12-truoc-angular-21.html`](examples/12-truoc-angular-21.html)

### Sau Angular 21 (Signal Forms)

> 📄 **Code ví dụ:** [`examples/13-sau-angular-21-signal-forms.ts`](examples/13-sau-angular-21-signal-forms.ts)

> 📄 **Code ví dụ:** [`examples/14-sau-angular-21-signal-forms.html`](examples/14-sau-angular-21-signal-forms.html)

## Các use case phổ biến

Ba tình huống dưới đây che phủ từ form đơn giản nhất tới form nhiều validation và update giá trị bằng code.

### 1. Form Đơn Giản Không Validation

> 📄 **Code ví dụ:** [`examples/15-1-form-on-gian-khong-validation.ts`](examples/15-1-form-on-gian-khong-validation.ts)

### 2. Form Với Nhiều Validation Rules

> 📄 **Code ví dụ:** [`examples/16-2-form-voi-nhieu-validation-rules.ts`](examples/16-2-form-voi-nhieu-validation-rules.ts)

### 3. Programmatic Value Update

> 📄 **Code ví dụ:** [`examples/17-3-programmatic-value-update.ts`](examples/17-3-programmatic-value-update.ts)

## Best Practices

Mục này là 4 quy tắc vàng khi làm việc với Signal Forms — dòng cuối quan trọng nhất vì API còn experimental.

1. **Hiểu rõ Signals trước khi dùng Signal Forms** — Signal Forms dựa hoàn toàn trên Signal system
2. **Schema validation nên được define ở component class** — Giữ template sạch, validation logic tập trung ở class
3. **Dùng `@for` với `errors()` để display errors** — Cleaner so với `@if` conditions
4. **Đợi stable release trước khi dùng production** — API hiện tại là experimental

> **Tóm gọn 1 câu:** Nắm vững signals trước, giữ validation ở class, hiển thị lỗi bằng `@for` — và kiên nhẫn đợi stable trước khi đưa lên production.

## Tham khảo

- [Angular Signals — angular.love](https://angular.love/angular-signals-a-new-feature-in-angular-16)
- [Angular Typed Forms — angular.love](https://angular.love/typed-forms-2)
- [Angular 21 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)