# 3. Linked Signals Stable (stable TRONG v20 — #60741/#60865)

> `linkedSignal()` chính thức stable **trong v20** — thuộc batch stable v20
> cùng `effect`, `toSignal` (#60442), `toObservable` (#60449).

## Tổng quan

Mục này trả lời: `linkedSignal()` là gì và vì sao v20 đưa nó lên stable? Hãy hình dung `computed()` như chiếc gương — chỉ phản chiếu, không cầm được lên tay; `linkedSignal()` như chiếc gương thông minh: mặc định phản chiếu theo nguồn, nhưng bạn vẫn có thể vẽ lên đó nét của riêng mình (override).

Angular 20 chính thức đưa `linkedSignal()` từ **Developer Preview** sang **Stable** (#60741/#60865). `linkedSignal()` tạo signal có giá trị phụ thuộc vào signal khác, nhưng có thể **ghi đè độc lập** — kết hợp giữa `computed()` (reactive) và `signal()` (writable).

> **Tóm gọn 1 câu:** `linkedSignal()` = `computed()` reactive + được phép ghi đè — gương vừa phản chiếu vừa vẽ được, và trong v20 đã chính thức lên menu.

## API mới

Mục này so `linkedSignal()` với hai anh em `signal()`/`computed()` để thấy nó đứng đâu trong gia đình signals.

> 📄 **Code ví dụ:** [`examples/01-api-moi.ts`](examples/01-api-moi.ts)

**So với các Signal APIs khác:**

| API | Reactive | Writable | Use case |
|---|---|---|---|
| `signal()` | ❌ | ✅ | State cơ bản |
| `computed()` | ✅ | ❌ | Derived state read-only |
| `linkedSignal()` | ✅ | ✅ | Derived state nhưng có thể override |

> **Cách đọc bảng này:** quét 3 dòng để thấy mối quan hệ dần dần — `signal()` writable nhưng không reactive, `computed()` reactive nhưng không writable, `linkedSignal()` giữ được cả hai ưu điểm.

## Tại sao cần feature này?

Mục này liệt kê 4 tình huống mà cả `signal()` lẫn `computed()` đều "kém một chân", nên cần `linkedSignal()`.

| Vấn đề | Giải thích |
|---|---|
| `computed()` không writable | Không thể override giá trị derived |
| `signal()` không reactive | Không tự cập nhật khi source thay đổi |
| Form state | Cần reactive nhưng cũng cần user override |
| Selection state | Reset selection khi list thay đổi, nhưng giữ selection hiện tại |

> **Cách đọc bảng này:** cột Vấn đề là tình huống thật, cột Giải thích nói vì sao API hiện có chưa đủ — trường hợp selection state là ví dụ kinh điển nhất.

> **Tóm gọn 1 câu:** Khi state vừa cần tự cập nhật theo nguồn, vừa cần người dùng "can thiệp tay" — đó chính là đất diễn của `linkedSignal()`.

## Ví dụ thực tế

Bốn ví dụ dưới đây đi từ usage cơ bản tới các tình huống override — đọc theo thứ tự sẽ thấy dần sức mạnh của linkedSignal.

### 1. Basic Usage

> 📄 **Code ví dụ:** [`examples/02-1-basic-usage.ts`](examples/02-1-basic-usage.ts)

### 2. Form Auto-reset

> 📄 **Code ví dụ:** [`examples/03-2-form-auto-reset.ts`](examples/03-2-form-auto-reset.ts)

### 3. Selection State

> 📄 **Code ví dụ:** [`examples/04-3-selection-state.ts`](examples/04-3-selection-state.ts)

### 4. Computed Override

> 📄 **Code ví dụ:** [`examples/05-4-computed-override.ts`](examples/05-4-computed-override.ts)

## Flow chi tiết

Mục này chạy thử `linkedSignal()` từng bước trong đầu: tự cập nhật theo source, nhưng vẫn ghi đè được độc lập.

- Sơ đồ ASCII: linkedSignal tự update theo source nhưng vẫn set() override được.

> 📄 **Sơ đồ:** [`examples/06-flow-linked-signal.txt`](examples/06-flow-linked-signal.txt)

> **Tóm gọn 1 câu:** `linkedSignal()` theo nguồn tự động như bóng đổ, nhưng khi bạn ghi đè thì giữ nguyên lựa chọn riêng cho tới khi nguồn đổi tiếp.

## Best practices

Mục này là 5 quy tắc chọn đúng loại signal và dùng linkedSignal an toàn.

1. **Dùng `linkedSignal()`** khi cần derived state có thể override
2. **Dùng `computed()`** khi chỉ cần derived state read-only
3. **Dùng `signal()`** khi cần standalone state
4. **Reset logic** trong linkedSignal callback
5. **Test override behavior** khi viết tests

> **Tóm gọn 1 câu:** Chọn signal theo nhu cầu: chỉ đọc thì `computed()`, độc lập thì `signal()`, vừa theo nguồn vừa được ghi đè thì `linkedSignal()`.

## Chạy thử

Mục này hướng dẫn kiểm chứng `linkedSignal()`. **Lưu ý:** folder chỉ chứa `examples/` (snippet), **không có `package.json`** — hãy chép code vào một project Angular 20 để chạy.

- Lệnh chạy: tạo project Angular 20, chép snippet từ `examples/` vào rồi `npm install` + `ng serve`.

> 📄 **Code ví dụ:** [`examples/07-chay-thu.sh`](examples/07-chay-thu.sh)

> **Tóm gọn 1 câu:** `linkedSignal()` lên stable ngay trong v20 — folder chỉ có `examples/` để chép vào project, không chạy `ng serve` trực tiếp.

## Reference URL chính thức

- [`linkedSignal()` — Angular API](https://angular.dev/api/core/linkedSignal) · [Derived state guide](https://angular.dev/guide/signals#linked-signals)
- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0)
