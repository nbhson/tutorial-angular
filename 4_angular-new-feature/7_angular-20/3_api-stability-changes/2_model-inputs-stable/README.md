# 2. Model Inputs (`model()`) — đã stable TRƯỚC v20, nhắc lại

> Đính chính: `model()` đã stable **trước v20**, KHÔNG phải mới/stable trong v20.

## Tổng quan

Mục này trả lời câu hỏi "model() là gì và v20 đổi gì?". Spoiler: v20 không đổi gì — chỉ nhắc lại vì API đã stable từ trước.

Angular 20 không đổi trạng thái `model()` — API này đã stable từ trước. `model()` cho phép tạo **two-way binding** inputs bằng signals, thay thế `@Input()` + `@Output()` cho các trường hợp cần sync data giữa parent và child.

Ví von: trước đây để hai bên "nói chuyện" bạn phải lắp dây điện hai chiều (1 input + 1 output); `model()` là một chiếc tai nghe đàm thoại 2 chiều — một thiết bị duy nhất, nghe và nói cùng lúc.

> **Tóm gọn 1 câu:** `model()` gói input + output thành một thiết bị two-way duy nhất, và trong v20 nó chỉ được nhắc lại vì đã stable từ trước.

## API mới

Mục này cho thấy cú pháp `model()` thay thế cặp `@Input()` + `@Output()` thế nào.

> 📄 **Code ví dụ:** [`examples/01-api-moi.ts`](examples/01-api-moi.ts)

> 📄 **Code ví dụ:** [`examples/02-api-moi.html`](examples/02-api-moi.html)

**Thay đổi so với trước:**

| Trước (`@Input` + `@Output`) | Sau (`model()`) |
|---|---|
| `@Input() count: number = 0` | `count = model<number>(0)` |
| `@Output() countChange = new EventEmitter()` | Tự tạo `countChange` signal |
| `[(count)]="value"` | `[(count)]="value"` |

> **Cách đọc bảng này:** đọc theo từng dòng — cột trái là bộ ba code cũ, cột phải là cách viết thay thế; riêng dòng cuối giữ nguyên vì cú pháp template `[(count)]` không đổi.

## Tại sao cần feature này?

Mục này đếm 4 lợi ích khi gộp input + output thành `model()`.

| Vấn đề với `@Input` + `@Output` | Giải pháp với `model()` |
|---|---|
| Phải tạo 2 properties (input + output) | Chỉ cần 1 `model()` |
| Không reactive | Tự reactive qua signals |
| Template boilerplate | Code gọn hơn 50% |
| Không thể compose | Dùng `linkedSignal()` |

> **Cách đọc bảng này:** cột trái là chi phí của cặp `@Input` + `@Output` truyền thống, cột phải cho biết `model()` tiết kiệm được gì tương ứng.

> **Tóm gọn 1 câu:** `model()` cắt một nửa boilerplate two-way binding: một property thay cho cặp input + output, reactive sẵn.

## Ví dụ thực tế

Bốn ví dụ dưới đây minh họa từ two-way binding cơ bản tới form component hoàn chỉnh.

### 1. Basic Two-way Binding

> 📄 **Code ví dụ:** [`examples/03-1-basic-two-way-binding.ts`](examples/03-1-basic-two-way-binding.ts)

### 2. Parent Template

> 📄 **Code ví dụ:** [`examples/04-2-parent-template.html`](examples/04-2-parent-template.html)

### 3. Custom Name

> 📄 **Code ví dụ:** [`examples/05-3-custom-name.ts`](examples/05-3-custom-name.ts)

> 📄 **Code ví dụ:** [`examples/06-3-custom-name.html`](examples/06-3-custom-name.html)

### 4. Form Component

> 📄 **Code ví dụ:** [`examples/07-4-form-component.ts`](examples/07-4-form-component.ts)

> 📄 **Code ví dụ:** [`examples/08-4-form-component.html`](examples/08-4-form-component.html)

## Flow chi tiết

Mục này theo dõi vòng đời một cú click: từ child update qua signal tới parent sync — đọc để hiểu hai bên "bắt tay" tự động thế nào.

- Sơ đồ ASCII vòng two-way binding: click ở child → signal update → emit → parent sync.

> 📄 **Sơ đồ:** [`examples/11-flow-model-two-way-binding.txt`](examples/11-flow-model-two-way-binding.txt)

> **Tóm gọn 1 câu:** Một cú click chạy cả vòng tròn: child đổi signal → event tự bay về parent → hai bên cùng đồng bộ, không cần bạn nối dây.

## So sánh trước và sau Angular 20

Hai đoạn code viết cùng một component two-way binding — trước dùng EventEmitter thủ công, sau dùng `model()` gọn hơn hẳn.

### Trước Angular 20

> 📄 **Code ví dụ:** [`examples/09-truoc-angular-20.ts`](examples/09-truoc-angular-20.ts)

### Sau Angular 20

> 📄 **Code ví dụ:** [`examples/10-sau-angular-20.ts`](examples/10-sau-angular-20.ts)

**Lợi ích:**
- ✅ Code gọn hơn 50%
- ✅ Không cần `@Output()` boilerplate
- ✅ Tự reactive qua signals
- ✅ Type-safe
- ✅ Dễ compose với `linkedSignal()`

## Best practices

Mục này là 5 quy tắc để dùng `model()` đúng chỗ — từ naming convention tới cách test.

1. **Dùng `model()`** cho two-way binding components
2. **Dùng `model()` với alias** khi cần backward compatibility
3. **Compose** với `linkedSignal()` cho complex logic
4. **Test** parent-child binding với signal testing utilities
5. **Naming convention**: `[(name)]` binding → `name = model()`

> **Tóm gọn 1 câu:** Mọi lúc cần two-way binding, nghĩ tới `model()` trước — ít code hơn, reactive hơn, và tên field khớp luôn tên binding.

## Chạy thử

Mục này hướng dẫn kiểm chứng `model()`. **Lưu ý:** folder chỉ chứa `examples/` (snippet), **không có `package.json`** — hãy chép code vào một project Angular 20 để chạy.

- Lệnh chạy: tạo project Angular 20, chép snippet từ `examples/` vào rồi `npm install` + `ng serve`.

> 📄 **Code ví dụ:** [`examples/12-chay-thu.sh`](examples/12-chay-thu.sh)

> **Tóm gọn 1 câu:** `model()` đã stable từ trước v20 — folder chỉ có `examples/` để chép vào project, không chạy `ng serve` trực tiếp.

## Reference URL chính thức

- [`model()` — Angular API](https://angular.dev/api/core/model) · [Signal inputs guide](https://angular.dev/guide/signals)
- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0)
