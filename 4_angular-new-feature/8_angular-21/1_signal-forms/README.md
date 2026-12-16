# 1. Signal Forms (Angular 21 — Experimental)

## Signal Forms là gì?

Mục này trả lời: Signal Forms là gì và nó đáng chú ý ở đâu? Hãy hình dung reactive forms cũ như bộ hồ sơ giấy cần nhiều con dấu (`FormBuilder`, `OnInit`, `formControlName`); Signal Forms như một biểu mẫu điện tử — model "sống" bằng signal, điền vào ô nào tự lưu ô đó, sai chỗ nào tự sáng chỗ đó, không phải cầm thủ công từng tờ.

Angular 21 ra mắt **Signal Forms** — cách xây dựng form dựa hoàn toàn trên Signal system: model form là một `signal()`, `form()` bọc model bằng schema validation, và directive `[field]` nối từng field vào UI. API này **experimental** ở v21 (package `@angular/forms/signals`).

> **Định nghĩa ngắn gọn:** Signal Forms = `signal()` làm model + `form()` gắn validation + `[field]` bind vào template — form và model **tự sync hai chiều**, không cần `FormBuilder`/`OnInit`.

Demo trong folder này lấy đúng ví dụ kinh điển: form `name / surname / telephoneNumber` viết theo hai phong cách — trước và sau v21.

> **Tóm gọn 1 câu:** Signal Forms thay bộ hồ sơ giấy FormBuilder bằng biểu mẫu điện tử dựa trên signals — tự reactive, ít boilerplate, nhưng còn experimental ở v21.

## Vấn đề giải quyết

Mục này nói về "nỗi đau" của reactive forms truyền thống mà Signal Forms nhắm tới.

Trước Angular 21, mỗi form reactive đều phải trả các "phí thủ tục" sau:

| Cách làm (trước v21) | Cái giá phải trả |
|---|---|
| `FormBuilder.group()` | Phải inject `FormBuilder`, khai báo form trong `ngOnInit` |
| `formControlName` | Template nối chặt vào control; muốn đọc giá trị phải đi qua `.value` của FormGroup |
| `Validators.*` gắn từng control | Validation logic nằm xa model; muốn đọc trạng thái field phải nhớ chuỗi `form.controls.x.invalid` |
| Custom input | Thường cần viết `ControlValueAccessor` để nói chuyện với form |

Hậu quả: state của form nằm ngoài hệ thống signals — muốn "reactive" phải subscribe, pipe `async`, hoặc auto-sync thủ công giữa form và model.

Signal Forms giải quyết bằng cách đặt form **ngay trong Signal system**: model là `signal()`, giá trị/validation là signal-derived, UI đọc ghi trực tiếp — và model tự cập nhật khi form đổi (không cần code trung gian).

> **Tóm gọn 1 câu:** Form cũ mỗi bước một thủ tục và đứng ngoài thế giới signals; Signal Forms kéo form vào thẳng signal system — đọc bằng signal, ghi bằng signal, sync tự động.

## Cú pháp

Mục này giới thiệu bộ ba cốt lõi: `signal()` làm model, `form()` với schema callback, và `[field]` trong template.

> 📄 **Code ví dụ:** [`examples/01-api-moi.ts`](examples/01-api-moi.ts)

- Hai bước đầu: (1) model là một signal thuần — `signal<PersonForm>({ name: '', surname: '', telephoneNumber: null })`; (2) `form(person, (path) => { ... })` với validation khai báo ngay cạnh từng field — `required(path.name)`, `required(path.surname)`, `minLength(path.name, 3)`, `maxLength(path.surname, 40)`.

- Bước 3-4: `[field]` nối field vào UI (`<input [field]="personForm.name">`), đọc trạng thái bằng signal call — `@for` trên `personForm.name().errors()` so `err.kind`, nút submit khóa bằng `[disabled]="personForm().invalid()"`.

> 📄 **Code ví dụ:** [`examples/18-3-4-field-binding-va-doc-trang-thai.html`](examples/18-3-4-field-binding-va-doc-trang-thai.html) (bản tách rời: [`examples/08-3-field-directive-binding-trong-template.html`](examples/08-3-field-directive-binding-trong-template.html), [`examples/09-4-error-handling-moi.html`](examples/09-4-error-handling-moi.html); bản form đầy đủ: [`examples/05-template-sau-angular-21-signal-forms.html`](examples/05-template-sau-angular-21-signal-forms.html))

Điểm cú pháp cần nhớ:

- `form()` **không bắt buộc** schema callback — `form(user)` cho form không validation (xem [`examples/15-1-form-on-gian-khong-validation.ts`](examples/15-1-form-on-gian-khong-validation.ts)).
- `path` trong schema callback là "bản đồ" trỏ tới từng field — dùng được cả cho nested object/array.
- Mỗi field là một signal getter: `personForm.name()` trả về field state với `.value()`, `.errors()`, `.dirty()`, `.touched()`...; `personForm()` trả state của cả form (`.valid()`, `.invalid()`, `.value()`).
- Ở v21, để dùng `[field]` với custom control bạn **không cần viết `ControlValueAccessor`** nữa — đây là một trong những lý do Angular sinh ra API này (custom control chỉ cần khai báo input/output theo khuôn `FormField`).

> **Tóm gọn 1 câu:** Ba dòng là xong một form: `signal()` làm model, `form(model, schema)` gắn luật, `[field]` cắm vào input — trạng thái đọc bằng signal call.

## Ví dụ đối chiếu (code từ demo)

Bốn file dưới đây là cùng một form viết theo hai thời kỳ — mở từng file để so.

### Component class — Trước Angular 21

> 📄 **Code ví dụ:** [`examples/02-component-class-truoc-angular-21.ts`](examples/02-component-class-truoc-angular-21.ts)

### Template — Trước Angular 21

> 📄 **Code ví dụ:** [`examples/03-template-truoc-angular-21.html`](examples/03-template-truoc-angular-21.html)

### Component class — Sau Angular 21 (Signal Forms)

> 📄 **Code ví dụ:** [`examples/04-component-class-sau-angular-21-signal-forms.ts`](examples/04-component-class-sau-angular-21-signal-forms.ts)

### Template — Sau Angular 21 (Signal Forms)

> 📄 **Code ví dụ:** [`examples/05-template-sau-angular-21-signal-forms.html`](examples/05-template-sau-angular-21-signal-forms.html)

> **Tóm gọn 1 câu:** Bản "sau" ngắn hơn hẳn: hết `OnInit`, hết `FormBuilder`, lỗi hiển thị bằng `@for` trên mảng `errors()`.

## Cách hoạt động chi tiết

Mục này mô tả luồng dữ liệu từng bước của demo — đọc để thấy **ai ghi, ai tính lại, UI đổi lúc nào**.

### Kịch bản 1: user gõ vào ô Name

- Ba bước: input event → FormField đẩy giá trị vào model signal (form không giữ bản sao dữ liệu); schema chạy lại validation — với "Ng" thì `minLength(3)` FAIL; template re-render targeted, Submit vẫn xám vì form chưa hợp lệ.

> 📄 **Kịch bản:** [`examples/19-kich-ban-1-user-go-vao-o-name.txt`](examples/19-kich-ban-1-user-go-vao-o-name.txt)

### Kịch bản 2: ghi giá trị bằng code — two-way sync

> 📄 **Code ví dụ:** [`examples/10-5-two-way-binding-voi-signal-model.ts`](examples/10-5-two-way-binding-voi-signal-model.ts)
> 📄 **Kịch bản:** [`examples/20-kich-ban-2-ghi-gia-tri-bang-code.txt`](examples/20-kich-ban-2-ghi-gia-tri-bang-code.txt)

- `this.personForm.name().value.set('John')` lan NGƯỢC vào model — `this.person()` tự đọc ra `{ name: 'John', ... }`, validation chạy lại và pass, không có dòng sync thủ công nào.

Đây là điểm demo muốn nhấn: **không có dòng sync thủ công nào** — form đổi thì model đổi, model đổi (ví dụ nhận data từ server `.set()` cả object) thì form và UI đổi theo.

### Kịch bản 3: đọc trạng thái cả form để submit

> 📄 **Code ví dụ:** [`examples/17-3-programmatic-value-update.ts`](examples/17-3-programmatic-value-update.ts)
> 📄 **Kịch bản:** [`examples/21-kich-ban-3-doc-state-ca-form-de-submit.txt`](examples/21-kich-ban-3-doc-state-ca-form-de-submit.txt)

- `onSubmit()` đọc `personForm().valid()`: true thì log thẳng `this.person()` (không cần "commit" từ form), false thì errors từng field đã hiển thị sẵn bên dưới mỗi input.

> **Tóm gọn 1 câu:** Mọi thao tác đều đi-về đúng một `signal()` model: input ghi vào model, schema tự chạy lại validation, UI đọc signal state — không có tầng FormGroup trung gian.

## So sánh với các API forms khác

| Tiêu chí | Template-driven | Reactive Forms | Signal Forms (v21) |
|---|---|---|---|
| Nơi khai báo validation | Attribute (`required`) | Từng `FormControl` | Schema callback của `form()` |
| Model data | Không có model tường minh | `FormGroup` (đứng ngoài signals) | `signal()` thuần — chính là model |
| Đọc giá trị | `ngForm.value` | `formGroup.value` | `personForm().value()` (signal) |
| Sync form ↔ model | — | Phải tự subscribe | Tự động hai chiều |
| Custom control | `ngModel` + name | `ControlValueAccessor` | Không cần CVA |
| Type-safety | Kém | Ổn (typed forms) | Tốt nhất — suy type từ model signal |
| Trạng thái ở v21 | Stable | Stable | **Experimental** |

> **Cách đọc bảng này:** quét cột Signal Forms — mọi ô "Tự động/Không cần/Tốt nhất" chính là danh sách thủ tục mà hai hệ form cũ bắt bạn làm tay; ô cuối cột nhắc đây chưa phải đồ production.

> **Tóm gọn 1 câu:** Signal Forms giữ sự gọn của template-driven và sự chặt của Reactive Forms, nhưng đổi toàn bộ tầng FormGroup lấy một `signal()` — với điều kiện API còn experimental.

## Khi nào dùng?

Mục này nói về các tình huống nên/không nên nhảy vào Signal Forms ngay ở v21.

**Nên thử khi:**

- Form mới, scope vừa phải — muốn cắt boilerplate `FormBuilder`/`OnInit`
- App đã theo signal-based architecture (model vốn đã là signals)
- Custom control ngại viết `ControlValueAccessor`

**Chưa nên dùng khi:**

- Form phức tạp, nhiều dynamic control đã "bất động" trên Reactive Forms — ở v21 hai hệ **có thể nằm chung project** (import `form` từ `@angular/forms/signals` song song `FormGroup`), nên cứ form nào mới thì thử, form cũ giữ nguyên
- Production cần API đóng băng — experimental có thể breaking-change mà không cần migration

> **Tóm gọn 1 câu:** Form mới + app signals-heavy thì thử ngay; form cũ phức tạp hoặc production khắt khe thì chờ stable.

## Lưu ý khi dùng (pitfalls + version note)

1. **Version note:** Signal Forms vào v21.0.0 dưới nhãn **experimental** (`@angular/forms/signals`, commit "add experimental signal-based forms" #63408); docs v21 đánh dấu `form`/`FormField` là *experimental since v21.0*. API **lên stable ở Angular v22** — cân nhắc chờ stable nếu cần hợp đồng API bền.
2. **Khai báo validation trong class, đừng rải trong template** — schema callback của `form()` là nơi tập trung luật; template chỉ việc `@for` qua `errors()`.
3. **Mảng `errors()` là nguồn sự thật** — mỗi error có nhãn `kind` (`'required'`, `'minLength'`...), đừng so sánh chuỗi tự chế.
4. **`[field]` phải bind field, không phải tên field** — `personForm.name` (không ngoặc); muốn đọc state mới gọi `personForm.name()`.
5. **Đổi model là đổi form** — vì cùng một nguồn dữ liệu, mọi `.set()` trên model (fetch data về, reset...) đều kéo UI chạy theo; tận dụng nhưng phải kiểm soát.

> **Tóm gọn 1 câu:** Hãy nhớ hai chữ "experimental": validation nằm ở schema, lỗi đọc theo `kind`, model-signal là nguồn duy nhất — và tốt nhất chờ stable ở v22 cho production.

## Reference

- [Announcing Angular v21 — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Signal Forms guide — angular.dev](https://angular.dev/guide/forms/signals/overview)
- [form() API — angular.dev](https://angular.dev/api/forms/signals/form)
- [Release notes 21.0.0 — GitHub](https://github.com/angular/angular/releases/tag/21.0.0)
- [Angular 21 – what's new — angular.love](https://angular.love/angular-21-whats-new)
- [Angular Signals (nền tảng cần nắm trước) — angular.love](https://angular.love/angular-signals-a-new-feature-in-angular-16)
- [Angular Typed Forms — angular.love](https://angular.love/typed-forms-2)
