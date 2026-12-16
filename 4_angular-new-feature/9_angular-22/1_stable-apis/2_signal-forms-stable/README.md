# Signal Forms Trở Nên Stable

## Signal Forms là gì?

Mục này giới thiệu Signal Forms — hệ form dựa trên signal chính thức "tốt nghiệp" trong Angular 22. Đọc để biết bạn giờ có thể dùng form API này trong production mà không lo cảnh báo.

Signal Forms ra mắt dạng **experimental ở Angular 21** và trở thành **stable trong Angular 22** — Angular liệt kê nó trong nhóm "Stabilized APIs" của bản v22, và changelog ghi `graduate signal forms APIs to public API`. Điểm cốt lõi: bạn khai báo model form bằng `signal()`, rồi dùng `form()` + directive `FormField` để Angular **tự sinh** trạng thái UI (giá trị, touched, errors, disabled…) cho từng field. Ví von: experimental giống món đang "thử menu" — sang v22 đầu bếp ghi vào menu chính thức, vị không đổi.

> **Tóm gọn 1 câu:** Signal Forms = model là signal + `form()` tự lo trạng thái và validation cho từng field; từ v22 API này stable, import từ `@angular/forms/signals` không còn experimental providers.

## Vấn đề giải quyết

Mục này nói về khoảng trống mà Signal Forms lấp so với hai hệ form cũ (template-driven và reactive).

| Nhu cầu | Reactive Forms | Signal Forms |
|---|---|---|
| Model đồng bộ 2 chiều với UI | `FormControl` + `valueChanges`, dễ lệch pha | `form(signal)` — model là signal, tự đọc/ghi |
| Trạng thái field (`touched`, `errors`) | Phải tự quản lý hoặc qua `AbstractControl` | Có sẵn dạng signal: `field().touched()`, `field().errors()` |
| Validation async / debounced | Tự viết pipeline RxJS | `validateAsync()`, `validateHttp()`, `debounce()` dựng sẵn |
| Dynamic form từ dữ liệu | `FormArray` phức tạp | Schema từ chính shape của model |

Hậu quả với reactive forms: mỗi form là một "đồ án" wiring thủ công. Signal Forms cắt phần wiring đó vì mọi thứ đều nằm trong signal graph — giá trị đổi thì validation chạy lại, lỗi đổi thì UI đổi theo, không cần subscribe.

> **Cách đọc bảng này:** mỗi hàng một nhu cầu — cột Signal Forms chỉ ra cơ chế thay cho phần boilerplate từng phải tự viết.

> **Tóm gọn 1 câu:** Signal Forms bỏ hết boilerplate sync model↔UI của reactive forms: khai model bằng signal, còn lại Angular tự nối.

## Cú pháp

Mục này trích code thật từ `examples/` của demo.

### Form đăng nhập cơ bản — `form()` + `[formField]` + validator

> 📄 **Code ví dụ:** [`examples/01-login-form-voi-signal-forms.ts`](examples/01-login-form-voi-signal-forms.ts)

- Model khai báo bằng `signal<LoginData>({ email: '', password: '' })`, còn `form(this.loginModel, (f) => { required(f.email, …); email(f.email, …); })` dựng validation ngay trong schema.
- Template bind từng field qua `[formField]="loginForm.email"` rồi đọc `touched()/invalid()/errors()` — tất cả nằm trong file 01.

### Validator dựng sẵn — `required`, `email`, `minLength`, `maxLength`, `pattern`, `min`, `max`, `minDate`, `maxDate`

> 📄 **Code ví dụ:** [`examples/03-custom-validators.ts`](examples/03-custom-validators.ts)

- Schema gọi validator như hàm: `required(f.username, …)`, `minLength(f.username, { min: 3, … })`, `maxLength(f.username, { max: 20, … })`, `pattern(f.password, { pattern: /^(?=.*[A-Z])(?=.*[0-9])/ … })`.

> ⚠️ **Đính chính:** Signal Forms **không dùng `[formGroup]`** (đó là Reactive Forms cũ). Binding đúng là `[formField]`. Danh sách built-in validator theo docs: `required`, `email`, `min`, `max`, `minLength`, `maxLength`, `minDate`, `maxDate`, `pattern` — **docs chính thức không có validator tên `date` hay `limit`**; thông tin đó chỉ xuất hiện trong bài angular.love (single-source).

> **Tóm gọn 1 câu:** Ba nguyên liệu: `signal` model → `form(model, schema)` → `[formField]` trong template; validator dựng sẵn gọi như hàm trong schema.

## Flow hoạt động từng bước

Mục này mô tả vòng đời một field — đọc để thấy "ai chạy lúc nào" trong signal graph.

- Bốn bước: gõ → FormField ghi ngược vào model signal → validation trong schema chạy lại → field-state signals đổi, template chỉ re-render phần phụ thuộc thật; submit đọc `loginForm().valid()` và model.

> 📄 **Kịch bản:** [`examples/05-kich-ban-vong-doi-mot-field.txt`](examples/05-kich-ban-vong-doi-mot-field.txt)

Demo registration cho thấy pattern lặp lại với nhiều field:

> 📄 **Code ví dụ:** [`examples/02-registration-form-voi-validators.ts`](examples/02-registration-form-voi-validators.ts)

> **Tóm gọn 1 câu:** Gõ → model signal đổi → validation chạy lại → field-state signals đổi → UI cập nhật; submit chỉ cần đọc `loginForm().valid()` và model.

## Khi nào dùng Signal Forms?

Mục này nói phạm vi nên dùng — và khi nào cứ ở lại reactive forms.

**Nên dùng khi:**

- App mới viết, muốn ít boilerplate nhất có thể
- Form phụ thuộc dữ liệu reactive (dynamic form, cross-field logic) — mọi thứ vốn là signal
- Cần validation async/HTTP với debounce — dựng sẵn qua `validateAsync`/`validateHttp` + `debounce`

**Cân nhắc giữ reactive forms khi:**

- Codebase lớn đã stable với `FormGroup`, chưa có timebox migrate
- Cần thư viện/`ControlValueAccessor` cũ chưa tương thích (Signal Forms có lớp compat nhưng thêm phức tạp)

> Lưu ý version: experimental từ **v21**, **stable từ v22.0.0** — cùng một dòng code `import { form, FormField } from '@angular/forms/signals'` chạy được cả hai bản, chỉ khác cảnh báo experimental (xem [`examples/04-migration-tu-v21.ts`](examples/04-migration-tu-v21.ts)).

> **Tóm gọn 1 câu:** Project mới cứ Signal Forms mà tiến; project cũ cân nhắc theo timebox migrate vì API cùng mã nguồn chạy được từ v21.

## Cải tiến đi kèm trong v22 (theo changelog thật)

Mục này gom các cải tiến nhỏ quanh Signal Forms kèm theo việc stable. Đọc để biết ngoài chữ "stable" ra, API còn được va vào đâu.

| Thay đổi | Changelog v22.0.0 |
|---------|-------------------|
| API công khai chính thức | `graduate signal forms APIs to public API` |
| Lỗi validation có kiểu | `add FieldState.getError()` — autocomplete thật thay vì `any` |
| Reload validation thủ công | `add reloadValidation` |
| Debounce cho validation async | `add debounce option to validateAsync/validateHttp` |
| Hiệu năng | `avoid spurious recomputation in FormField.parseErrors` |

> **Cách đọc bảng này:** mỗi dòng là một cải tiến — cột phải trích nguyên văn changelog để bạn đối chiếu được với release notes chính thức.

> **Tóm gọn 1 câu:** Ngoài "nhấc cờ experimental", v22 thêm `getError()` có kiểu, `reloadValidation` và `debounce` cho validation async.

## Lưu ý khi dùng (pitfalls)

1. **Validator trả về gì khi lỗi?** Luật của `validate()`: trả object lỗi = invalid, trả `null`/`undefined` = valid — viết ngược là rule im lặng luôn pass.
2. **Mọi rule chạy hết, không short-circuit:** field có cả `required` lẫn `email` thì cả hai đều chạy và có thể cùng báo lỗi — đừng giả định "dừng ở lỗi đầu".
3. **Signal Forms không dùng constraint validation của trình duyệt** (bởi thiết kế): trạng thái nằm ở `valid()/invalid()/errors()`, không phải `element.validity`. Một số rule (`required`, `min`, `max`, `minLength`, `maxLength`) được phản chiếu xuống attribute native để assistive tech đọc được.
4. **Giá trị "rỗng" của validator:** một field coi là empty khi giá trị là `''`, `null`, `undefined` (kể cả `false`/`0` là NON-empty) — kiểm tra kỹ khi dùng với checkbox/number.

> **Tóm gọn 1 câu:** Nhớ luật validator (object = lỗi), không short-circuit, không dựa vào `element.validity`, và định nghĩa "empty" của Signal Forms khác JavaScript truthiness.

## Reference

- [Angular v22.0.0 changelog — graduate signal forms APIs to public API](https://github.com/angular/angular/releases/tag/v22.0.0)
- [Signal Forms overview](https://angular.dev/guide/forms/signals/overview)
- [Built-in validation rules](https://angular.dev/guide/forms/signals/validation)
- [Angular v22 Release — Stabilized APIs](https://angular.dev/events/v22)
- [Angular 22: Key Features and Changes](https://angular.love/angular-22-key-features-and-changes)
