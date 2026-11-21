# Day 10: Form — Reactive Forms & Validation

## Muc tieu

- Hieu ro san pham giua Reactive Forms va Template-driven Forms.
- Xay dung form voi `FormGroup`, `FormControl`, `FormArray`.
- Them validation: `required`, `minlength`, `email`, `Validators.compose`.
- Hien thi error message theo trang thai `dirty`, `touched`, `invalid`.
- Xu ly form async: call API khi submit, loading state, error handling.
- So sanh voi React (form library + uncontrolled vs controlled).

## Khoi niem coi loi

Mục này nói về những khái niệm nền của form trong Angular. Đọc để biết có mấy cách xây form và các "viên gạch" (control, group, array) tạo nên một form.

### Reactive Forms vs Template-driven Forms

Angular co hai cach xay dung form:

1. **Reactive Forms** (khuyen nghi): khai bao form structure trong TypeScript, dua vao `FormGroup`/`FormControl`. De test, de quan ly state, ho tro typed forms (v14+).

2. **Template-driven Forms**: khai bao form structure ngay trong template voi `ngModel`, phu thuoc vao Two-way binding. Phu hop voi form don gian, nhung khong manh bang Reactive.

Ví von dễ hiểu: Reactive Forms giống như lập bản đồ ngôi nhà trước khi xây (form định nghĩa trong TS, rõ ràng, kiểm soát được), còn Template-driven giống như xây tự do trên mảnh đất (viết ngay trong HTML, nhanh nhưng khó kiểm soát khi nhà to).

> **Tóm gọn 1 câu:** Form lớn, cần test và kiểm soát thì dùng Reactive Forms; form nhỏ, đơn giản thì Template-driven là đủ — tutorial này tách phần Reactive Forms làm trọng tâm.

### FormGroup, FormControl, FormArray

- `FormControl`: quan ly mot field don le.
- `FormGroup`: quan ly mot nhom field (tuong tu nhu object).
- `FormArray`: quan ly danh sach cac field (tuong tu nhu array).

Ví von: `FormControl` là một chiếc "hộp đựng một giá trị", `FormGroup` là chiếc "thùng chứa nhiều hộp", còn `FormArray` là "kệ chồng nhiều hộp giống nhau" — thêm bớt hộp thoải mái.

Cu phap co ban:

> 📄 **Code ví dụ:** [`examples/01-formgroup-formcontrol-formarray.ts`](examples/01-formgroup-formcontrol-formarray.ts)

Voi standalone component (v14+), khai bao trong `app.config.ts`:

> 📄 **Code ví dụ:** [`examples/02-formgroup-formcontrol-formarray.ts`](examples/02-formgroup-formcontrol-formarray.ts)

> **Tóm gọn 1 câu:** `FormControl` đựng một field, `FormGroup` gom nhiều field thành nhóm, `FormArray` chứa danh sách field — ba viên gạch tạo nên mọi form Reactive.

## Vi du chi tiet

Mục này là 3 ví dụ đi từ cơ bản đến nâng cao: form login có validation, form động với `FormArray`, và typed forms an toàn kiểu. Đọc kèm code để thấy các khái niệm trên được ráp vào thực tế thế nào.

### 1. Login form co validation

> 📄 **Code ví dụ:** [`examples/03-1-login-form-co-validation.ts`](examples/03-1-login-form-co-validation.ts)

### 2. Form co FormArray — danh sach cong viec

> 📄 **Code ví dụ:** [`examples/04-2-form-co-formarray-danh-sach-cong-viec.ts`](examples/04-2-form-co-formarray-danh-sach-cong-viec.ts)

### 3. Typed Forms (v14+) — type-safe form

> 📄 **Code ví dụ:** [`examples/05-3-typed-forms-v14-type-safe-form.ts`](examples/05-3-typed-forms-v14-type-safe-form.ts)

## So sanh Angular vs React

| Khai niem | Angular | React |
|---|---|---|
| Form khai bao | `FormGroup`/`FormControl` trong TS | `useState` + controlled input |
| Validation | `Validators.*` trong FormControl | Custom hook hoac `react-hook-form` |
| Error hien thi | `formControl.touched && formControl.invalid` | `touched && error` trong state |
| Async submit | Observable/async handler | `async function` + `await` |
| Form library | Built-in ReactiveFormsModule | `react-hook-form`, Formik |
| Array field | `FormArray` | Array state + `.map()` |
| Typed forms | v14+ typed `FormControl<T>` | `react-hook-form` zod resolver |

> **Cách đọc bảng này:** mỗi dòng là một nhu cầu khi làm form (khai báo, validation, hiển thị lỗi, submit...); so theo chiều ngang để thấy Angular làm sẵn gì còn React phải dùng thêm library gì.

**React voi react-hook-form**:

> 📄 **Code ví dụ:** [`examples/06-so-sanh-angular-vs-react.tsx`](examples/06-so-sanh-angular-vs-react.tsx)

Angular Reactive Forms co loi ich la khai bao rong rai, de test (co the mock `FormControl` khong can DOM), va ho tro `nonNullable: true` de tranh null-check lien tuc.

> **Tóm gọn 1 câu:** Angular đóng gói sẵn cả "bộ đồ nghề" form (group, validator, typed forms) còn React ghép từ nhiều mảnh — đổi lại bạn phải học cách Angular làm việc.

## Loi thuong gap

### 1. Form va Change Detection

Angular Reactive Forms tu dong chay tren khi gia tri thay doi. Neu ban dung `OnPush` change detection, form van hoat dong binh thuong vi Reactive Forms trigger change detection tu dong.

### 2. FormControl voi gia tri null

> 📄 **Code ví dụ:** [`examples/07-2-formcontrol-voi-gia-tri-null.ts`](examples/07-2-formcontrol-voi-gia-tri-null.ts)

Tu v14, dung `nonNullable: true` de TypeScript yeu cau gia tri khong bao gio null.

### 3. markAllAsTouched() de hien thi tat ca loi

Khi user click Submit ma form chua touched, cac loi khong hien thi. Dung `markAllAsTouched()` truoc khi kiem tra `invalid`.

### 4. formControlName khong hoat dong

`formControlName` chi hoat dong trong `<form [formGroup]="myForm">`. Neu ban dung ngoai form, dung `[formControl]="myControl"` thay vi `formControlName`.

### 5. Validator chay khi nao

Validators chay moi khi gia tri thay doi (on change), KHONG phai khi touched. Vi the check `formControl.invalid` luon hien thi loi sau khi user da nhap (dung).

> **Tóm gọn 1 câu:** Các lỗi thường gặp của form đều xoay quanh hai gốc: state của control (touched/dirty/null) và chỗ khai báo (`formGroup` vs `formControl`).

## Best practices

1. **Dung Reactive Forms cho moi form moi**: de test, de quan ly state, ho tro typed forms.
2. **Tach validation ra service**: neu nhieu form cung validation logic, tao mot `ValidationService`.
3. **Dung `nonNullable: true`** (v14+): tra ve gia tri luon la typed, khong can null check.
4. **Dung custom validator khi can thiet**:

> 📄 **Code ví dụ:** [`examples/08-best-practices.ts`](examples/08-best-practices.ts)

5. **Hien thi loi thong minh**: chi hien thi loi sau khi field da duoc `touched`, tranh tat ca loi hien thi ngay khi form load.

> **Tóm gọn 1 câu:** Chọn Reactive Forms mặc định, gom validation dùng chung, luôn bật `nonNullable`, và chỉ hiển thị lỗi sau khi user đã chạm vào field.

## Bai tap

1. **Bai 1**: Xay dung form dang ky gom: firstName, lastName, email, password, confirmPassword. Hien thi loi rieng le cho tung field. Kiem tra password va confirmPassword trung nhau.

2. **Bai 2**: Xay dung form cho phep them/xoa/sua mot danh sach san pham (FormArray). Moi san pham co: name, price, quantity.

3. **Bai 3**: Viet custom validator `phoneValidator` kiem tra so dien thoai VN (10 chu so, bat dau bang 0).

## Reference

- [Reactive Forms — Angular.dev](https://angular.dev/guide/forms/reactive-forms)
- [Form validation](https://angular.dev/guide/form-validation)
- [Typed Forms](https://angular.dev/guide/typed-forms)
- [FormControl API](https://angular.dev/api/forms/FormControl)
- [Validators](https://angular.dev/api/forms/Validators)
