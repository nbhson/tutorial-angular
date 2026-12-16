# Form Control State Change Events

## Tổng quan

Angular 18 giới thiệu property **`events`** mới trên `AbstractControl` (nên cả `FormControl`, `FormGroup`, `FormArray` đều có), cho phép developer **subscribe vào unified Observable stream** để theo dõi các thay đổi state như value, status, touched, pristine, submit, reset. Đây là cách declarative hơn so với việc dùng `valueChanges` / `statusChanges` riêng lẻ. Ví von: trước đây phải nghe hai đường dây nóng riêng (một cho value, một cho status), giờ `events` là một tổng đài duy nhất nhận mọi cuộc gọi về form.

> Lưu ý: `FormSubmittedEvent` / `FormResetEvent` chỉ emit từ `FormGroup` (submit/reset là hành động của cả form), không có trên `FormControl` lẻ.

> **Tóm gọn 1 câu:** `events` là tổng đài duy nhất gom mọi thay đổi của form control — khỏi rẽ hai đường `valueChanges`/`statusChanges`.

### Trước Angular 18

> 📄 **Code ví dụ:** [`examples/01-truoc-angular-18.ts`](examples/01-truoc-angular-18.ts)

### Angular 18+

> 📄 **Code ví dụ:** [`examples/02-angular-18.ts`](examples/02-angular-18.ts)

## Cấu trúc files

```
4_form-new-control-state/
├── src/
│   ├── app/
│   │   ├── app.component.ts              # Root component — demo events API
│   │   ├── config/
│   │   │   └── app.config.ts             # Application config
│   │   └── router/
│   │       └── app.routes.ts             # Routes
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── angular.json
└── package.json
```

## Chi tiết từng file

### `src/app/app.component.ts` — Form Events Demo

Đây là file chính demo tính năng `events` trên FormControl. Component tạo reactive form với validation và subscribe vào events stream để theo dõi thay đổi.

> 📄 **Code ví dụ:** [`examples/03-src-app-app-component-ts-form-events-demo.ts`](examples/03-src-app-app-component-ts-form-events-demo.ts)

**Giải thích:**
- `events` property — trả về một Observable stream các events của control (có trên `AbstractControl`, nên `FormControl` / `FormGroup` / `FormArray` đều dùng được; riêng `FormSubmittedEvent` / `FormResetEvent` chỉ emit từ `FormGroup`)
- Official API là **class hierarchy**, không phải `event.type === 'valueChange'`:
  `ValueChangeEvent<{value, source}>`, `StatusChangeEvent`, `PristineChangeEvent`, `TouchedChangeEvent`, `FormSubmittedEvent`, `FormResetEvent` — lọc bằng `event instanceof ValueChangeEvent` (kết hợp `filter()` từ rxjs), lấy giá trị mới qua `event.value`
- `event.source` — reference đến control gốc, cho phép truy cập `value`, `status`, v.v.
- **Dynamic validation**: Khi status là `INVALID` và value chứa '1', validators được override thành `minLength(1)` thay vì `minLength(4)`
- Luôn `unsubscribe` trong `ngOnDestroy` để tránh memory leaks

## Event Types trong Forms (class hierarchy)

Mục này liệt kê các "loại cuộc gọi" đi vào tổng đài `events` — đọc để biết mỗi loại event mang theo thông tin gì.

Official API dùng class riêng cho từng loại event — check bằng `instanceof`, không check string `event.type`:

- `ValueChangeEvent<T>` — `{value: T, source}`: giá trị mới của control
- `StatusChangeEvent` — `{source}` + đọc `source.status` (`VALID` / `INVALID` / `PENDING` / `DISABLED`)
- `TouchedChangeEvent` — thay đổi touched state
- `PristineChangeEvent` — thay đổi pristine/dirty state
- `FormSubmittedEvent` / `FormResetEvent` — chỉ emit từ `FormGroup` khi submit/reset

### ValueChangeEvent

Khi giá trị của control thay đổi:

> 📄 **Code ví dụ:** [`examples/04-valuechangeevent.ts`](examples/04-valuechangeevent.ts)

> Không có `event.previousValue` — muốn so sánh giá trị cũ/mới hãy tự lưu biến hoặc dùng `pairwise()` từ rxjs.

### StatusChangeEvent

Khi status validation thay đổi (VALID, INVALID, PENDING, DISABLED):

> 📄 **Code ví dụ:** [`examples/05-statuschangeevent.ts`](examples/05-statuschangeevent.ts)

## Dynamic Validation Pattern

Ví dụ thực tế — thay đổi validators theo điều kiện:

> 📄 **Code ví dụ:** [`examples/06-dynamic-validation-pattern.ts`](examples/06-dynamic-validation-pattern.ts)

**Flow:**
1. User nhập giá trị chứa '1' → status chuyển sang `INVALID` (vì `minLength(4)` không thỏa)
2. Events subscription detect `statusChange` → `INVALID` + value có '1'
3. Override validator thành `minLength(1)` → gọi `updateValueAndValidity()`
4. Status tự động chuyển sang `VALID` (vì length >= 1)

## So sánh: events vs valueChanges/statusChanges

| Aspect | `valueChanges` | `statusChanges` | `events` (v18+) |
|--------|---------------|-----------------|------------------|
| Value tracking | ✅ | ❌ | ✅ (`ValueChangeEvent.value`) |
| Status tracking | ❌ | ✅ | ✅ (`StatusChangeEvent` + `source.status`) |
| Touched / Pristine tracking | ❌ | ❌ | ✅ (`TouchedChangeEvent` / `PristineChangeEvent`) |
| Submit / Reset (chỉ `FormGroup`) | ❌ | ❌ | ✅ (`FormSubmittedEvent` / `FormResetEvent`) |
| Unified stream | ❌ | ❌ | ✅ |
| Previous value | ❌ | ❌ | ❌ (không có `previousValue` — tự lưu hoặc dùng `pairwise()`) |
| Control reference | Cần inject riêng | Cần inject riêng | ✅ (`event.source`) |
| Phân loại event | N/A | N/A | ✅ (`instanceof ValueChangeEvent` / `StatusChangeEvent` / ...) |

> **Cách đọc bảng này:** quét theo cột `events` (cột phải) — hầu như chỉ có dấu ✅ trừ dòng "Previous value"; đó là điểm yếu duy nhất cần nhớ khi so với cách cũ.

> **Tóm gọn 1 câu:** `events` phủ gần như toàn bộ nhu cầu theo dõi form trong một stream — trừ việc nhớ giá trị cũ thì phải tự lo bằng `pairwise()`.

## Best Practices

Mục này gom các thói quen nên có khi dùng `events`.

1. **Luôn unsubscribe** — `events` là Observable, cần unsubscribe để tránh memory leaks
2. **Sử dụng `event.source`** — Để truy cập FormControl thay vì hardcode reference
3. **Dynamic validation** — Kết hợp `setValidators()` + `updateValueAndValidity()` để thay đổi validation logic
4. **Error handling** — Wrap subscription trong error handler để tránh app crash

> **Tóm gọn 1 câu:** Subscribe thì nhớ unsubscribe, và dùng `event.source` thay vì hardcode control.

## Lợi ích

Mục này chốt lại những gì `events` mang lại so với cách cũ.

1. **Unified event stream** — Theo dõi cả value và status changes trong một stream
2. **Declarative** — Reactive approach phù hợp với Angular ecosystem
3. **Dynamic validation** — Dễ dàng thay đổi validators theo runtime conditions
4. **Better debugging** — Log tất cả changes trong một nơi

> **Tóm gọn 1 câu:** Một stream cho mọi thay đổi của form — subscribe một nơi, theo dõi được cả value lẫn status.

## Yêu cầu

- Angular 18+
- Node.js 18+

## Tài liệu tham khảo

- [ValueChangeEvent API](https://angular.dev/api/forms/ValueChangeEvent)
- [Syncfusion - What's New in Angular 18](https://www.syncfusion.com/blogs/post/whats-new-in-angular-18)
- [Angular Reactive Forms Guide](https://angular.dev/guide/forms/reactive-forms)
- [FormControl API](https://angular.dev/api/forms/FormControl)