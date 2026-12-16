# Directive Composition API (Angular 15)

> Directive Composition API cho phép combine multiple directives trên host element, tương tự multiple inheritance trong OOP.

Ví von cho dễ hình dung: thay vì một component phải "sinh ra" từ một cha duy nhất (inheritance), Directive Composition giống như lắp bộ đồ thiết bị phụ trợ — một component khoác lên mình nhiều "bộ kỹ năng" (directives) cùng lúc, muốn thêm/bớt mảnh nào thì tháo lắp mảnh đó.

## Tổng quan

Mục này trả lời: cái gì mới so với việc dán nhiều directives lên template như trước? Đọc để hiểu cơ chế `hostDirectives` và điều kiện bắt buộc.

Angular vốn đã cho phép nhiều directives trên 1 element (vd `<div *ngIf appHighlight>`).
Cái mới của v15 là **composition qua `hostDirectives`**: component/directive có thể "mang theo"
behavior của các `standalone` directives khác, kèm khả năng chọn lọc/rename `inputs`/`outputs`,
compiler kiểm tra conflict. Không tạo DOM mới, khác với inheritance.

> Điều kiện official: chỉ `standalone: true` directives mới dùng được trong `hostDirectives`.
> Động lực official: top GitHub feature request, dùng nhiều cho CDK/Material reuse.

> **Tóm gọn 1 câu:** `hostDirectives` cho component "khoác" nhiều bộ kỹ năng từ standalone directives — chọn lọc, đổi tên inputs/outputs được, và compiler đứng ra làm trọng tài phát hiện xung đột.

## Ví dụ 1: Basic Composition

Mục này mở màn bằng ví dụ đơn giản nhất: một component mang theo behaviors của directives khác ngay từ lúc định nghĩa.

> 📄 **Code ví dụ:** [`examples/01-vi-du-1-basic-composition.ts`](examples/01-vi-du-1-basic-composition.ts)

Component `MatMenu` kế thừa behavior từ:
- `HasColor` – color management
- `CdkMenu` – menu behavior

## Ví dụ 2: Selective Inputs/Outputs

Mục này nói về cách "kiểm soát cửa": chỉ mở đúng inputs/outputs cần thiết cho bên ngoài dùng, thay vì bung hết ra.

> 📄 **Code ví dụ:** [`examples/02-vi-du-2-selective-inputs-outputs.ts`](examples/02-vi-du-2-selective-inputs-outputs.ts)

> 📄 **Code ví dụ:** [`examples/03-vi-du-2-selective-inputs-outputs.html`](examples/03-vi-du-2-selective-inputs-outputs.html)

## Ví dụ 3: Rename Inputs/Outputs

Mục này nói về chuyện "đổi tên nhãn" để hai bộ kỹ năng không va chạm tên với nhau.

> 📄 **Code ví dụ:** [`examples/04-vi-du-3-rename-inputs-outputs.ts`](examples/04-vi-du-3-rename-inputs-outputs.ts)

> 📄 **Code ví dụ:** [`examples/05-vi-du-3-rename-inputs-outputs.html`](examples/05-vi-du-3-rename-inputs-outputs.html)

## Ví dụ 4: Compose Directives với Directives

Mục này cho thấy composition không chỉ dành cho component — directive này cũng có thể "khoác" directive khác.

> 📄 **Code ví dụ:** [`examples/06-vi-du-4-compose-directives-voi-directives.ts`](examples/06-vi-du-4-compose-directives-voi-directives.ts)

## Ví dụ 5: Selective Inputs Exposing

Mục này đi sâu thêm vào việc chọn lọc inputs — chỉ để lộ đúng những gì người dùng cần đụng tới.

> 📄 **Code ví dụ:** [`examples/07-vi-du-5-selective-inputs-exposing.ts`](examples/07-vi-du-5-selective-inputs-exposing.ts)

> 📄 **Code ví dụ:** [`examples/08-vi-du-5-selective-inputs-exposing.html`](examples/08-vi-du-5-selective-inputs-exposing.html)

## Flow Diagram

Sơ đồ dưới đây so sánh "một bộ kỹ năng" với "nhiều bộ kỹ năng" cùng khoác lên host element.

```
Traditional (single directive):
  Component → Directive A → Host Element

Composition (multiple directives):
  Component → Directive A ─┐
                          ├→ Host Element
                Directive B ─┘
```

## So sánh với Inheritance

Mục này đặt Directive Composition cạnh class inheritance trên 4 tiêu chí — đọc để biết khi nào nên chọn cách nào.

| Feature | Class Inheritance | Directive Composition |
|---------|-------------------|----------------------|
| Coupling | Tight | Loose |
| Reuse | Single parent | Multiple sources |
| Input conflict | Cần rename/expose rõ, nếu không lỗi compile | Compiler báo lỗi nếu trùng mà không xử lý |
| Flexibility | Limited | High |

> **Cách đọc bảng này:** so ngang từng dòng giữa hai cách; cột bên trái là tiêu chí, cột giữa là inheritance truyền thống, cột phải là composition. Ví dụ dòng "Reuse": inheritance chỉ cho một cha, composition cho nhiều nguồn cùng lúc.

> **Tóm gọn 1 câu:** Composition là "nhiều cha nuôi" cho behavior: lỏng lẻo, linh hoạt hơn inheritance, và compiler là trọng tài báo lỗi khi inputs xung đột.

## Best Practices

Mục này là "quy tắc lắp ghép" để dùng `hostDirectives` không sinh ra nợ kỹ thuật.

1. **Chỉ expose needed inputs** – Không expose tất cả
2. **Rename để tránh conflict** – `menuId: id`
3. **Compose theo behavior** – Mỗi directive = 1 concern
4. **Sử dụng standalone directives** – Bắt buộc cho hostDirectives

> **Tóm gọn 1 câu:** Directive Composition là cách "lắp lego behavior": chỉ expose cái cần, rename khi trùng tên, mỗi directive gánh đúng một concern.

---

**Summary**: Directive Composition API là paradigm mới cho code reuse trong Angular. Cho phép combine multiple behaviors trên host element, tương tự multiple inheritance nhưng với conflict resolution từ compiler.