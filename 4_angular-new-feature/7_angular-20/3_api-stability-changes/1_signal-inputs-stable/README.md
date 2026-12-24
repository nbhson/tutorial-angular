# 1. Signal Inputs (`input()`) — đã stable TRƯỚC v20, nhắc lại

> Đính chính: `input()` đã stable **trước v20** (v17–v19), KHÔNG phải mới/stable trong v20.
> Batch stable trong v20 là `effect`, `linkedSignal`, `toSignal`/`toObservable`.

## API mới

Mục này giới thiệu cú pháp `input()` — thay vì gán trực tiếp qua decorator, giờ bạn tạo một signal có sẵn.

> 📄 **Code ví dụ:** [`examples/01-api-moi.ts`](examples/01-api-moi.ts)

**Thay đổi so với trước:**

| Trước (`@Input`) | Sau (`input()`) |
|---|---|
| `@Input() name: string = ''` | `name = input<string>('')` |
| `@Input({ required: true })` | `name = input.required<string>()` |
| `@Input({ alias: 'userName' })` | `name = input<string>({ alias: 'userName' })` |
| Property binding | Signal binding |

> **Cách đọc bảng này:** đọc theo từng cặp cột — mỗi dòng là cùng một nhu cầu (default, required, alias) viết theo kiểu cũ bên trái và kiểu signal bên phải.

> **Tóm lại:** `input()` bản thân nó luôn là signal ở phía child, nhưng data binding từ parent có thể là signal hoặc data thường đều dùng được. Bạn chỉ "mất" tính reactive trực tiếp khi truyền data thường — bù lại vẫn có đầy đủ lợi ích của signal API (`computed`, `effect`, `transform`...).

## Tại sao cần feature này?

Mục này nêu 5 "nỗi đau" của `@Input` cũ mà `input()` chữa được. Đọc để hiểu vì sao nên chuyển.

| Vấn đề với `@Input` | Giải pháp với `input()` |
|---|---|
| Không có type safety | Full TypeScript type inference |
| Không reactive | Tự reactive qua signals |
| Cần `ngOnChanges` | Dùng `computed()` hoặc `effect()` |
| Không thể compose | Dùng `linkedSignal()` |
| `@Input` decorator | Functional API gọn hơn |

> **Cách đọc bảng này:** cột trái là điểm yếu của `@Input` decorator, cột phải là cách `input()` xử lý đúng điểm yếu đó — đọc theo cặp từng dòng.

> **Tóm gọn 1 câu:** `input()` biến input thành signal: type-safe, tự reactive, khỏi viết `ngOnChanges` — như nâng cấp khóa cơ lên khóa từ.

## Ví dụ thực tế

Năm ví dụ dưới đây đi từ basic tới parent component, mỗi cái minh họa một khả năng của `input()`.

### 1. Basic Input

> 📄 **Code ví dụ:** [`examples/02-1-basic-input.ts`](examples/02-1-basic-input.ts)

### 2. Required Input

> 📄 **Code ví dụ:** [`examples/03-2-required-input.ts`](examples/03-2-required-input.ts)

### 3. Input với Transform

> 📄 **Code ví dụ:** [`examples/04-3-input-voi-transform.ts`](examples/04-3-input-voi-transform.ts)

### 4. Input Alias

> 📄 **Code ví dụ:** [`examples/05-4-input-alias.ts`](examples/05-4-input-alias.ts)

### 5. Parent Component

> 📄 **Code ví dụ:** [`examples/06-5-parent-component.html`](examples/06-5-parent-component.html)

> 📄 **Code ví dụ:** [`examples/07-5-parent-component.ts`](examples/07-5-parent-component.ts)

## Flow chi tiết

Mục này mô tả hành trình của dữ liệu từ parent tới DOM — đọc để hiểu tại sao mọi thứ tự cập nhật mà không cần code tay.

- Sơ đồ ASCII: dữ liệu chảy từ binding của parent qua signal của child tới DOM, mọi bước tự kích hoạt.

> 📄 **Sơ đồ:** [`examples/10-flow-input-parent-toi-child.txt`](examples/10-flow-input-parent-toi-child.txt)

> **Tóm gọn 1 câu:** Dữ liệu chảy một đường thẳng từ binding parent qua signal tới DOM, mọi bước giữa tự kích hoạt như domino.

## So sánh trước và sau Angular 20

Hai đoạn code dưới đây viết cùng một component — cái trước rườm rà với `ngOnChanges`, cái sau gọn với `input()`.

### Trước Angular 20

> 📄 **Code ví dụ:** [`examples/08-truoc-angular-20.ts`](examples/08-truoc-angular-20.ts)

### Sau (dùng `input()` — đã stable trước v20)

> 📄 **Code ví dụ:** [`examples/09-sau-dung-input-a-stable-truoc-v20.ts`](examples/09-sau-dung-input-a-stable-truoc-v20.ts)

**Lợi ích:**
- ✅ Không cần `OnChanges` interface
- ✅ Không cần `SimpleChanges`
- ✅ Tự reactive qua signals
- ✅ Type-safe hơn
- ✅ Code gọn hơn

## Best practices

Mục này là 5 quy tắc để chuyển sang `input()` an toàn — đặc biệt giữ alias khi cần backward compatibility.

1. **Dùng `input()` thay `@Input()`** cho components mới
2. **Dùng `input.required()`** cho required inputs
3. **Dùng `computed()`** thay vì getters
4. **Dùng `effect()`** thay vì `ngOnChanges`
5. **Giữ backward compatibility** với alias khi cần

> **Tóm gọn 1 câu:** Component mới cứ dùng `input()` + `input.required()`, các việc `ngOnChanges` từng làm giao lại cho `computed()`/`effect()`.

## Chạy thử

Mục này hướng dẫn kiểm chứng `input()`. **Lưu ý:** folder này chỉ chứa `examples/` (snippet), **không có `package.json`** — hãy chép code vào một project Angular 20 để chạy.

- Lệnh chạy: tạo project Angular 20, chép snippet từ `examples/` vào rồi `npm install` + `ng serve`.

> 📄 **Code ví dụ:** [`examples/11-chay-thu.sh`](examples/11-chay-thu.sh)

> **Tóm gọn 1 câu:** Đây là tính năng đã stable trước v20 — folder chỉ có `examples/` để chép vào project, không `ng serve` trực tiếp.

## Reference URL chính thức

- [`input()` — Angular API](https://angular.dev/api/core/input) · [Signal inputs guide](https://angular.dev/guide/signals)
- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0)
