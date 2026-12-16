# 6. NgClass to Class Binding — Migration Schematic (Angular 21)

## Mục này về cái gì?

Mục này chốt: v21 bổ sung **migration schematic** `ngclass-to-class` để dọn `[ngClass]` sang `[class]` binding — đồng thời xin đính chính sớm rằng `NgClass` **không bị deprecate** ở v21.

Ví von: `NgClass` như chiếc remote riêng phải cầm (import directive) để bật đèn; `[class]` là công tắc gắn thẳng trên tường — cùng một việc, ít thiết bị hơn.

**Sự thật đã kiểm chứng trên changelog v21.0.0 + docs:**

- Có thật: commit `migrations: add migration to convert ngClass to use class` (#62983), lệnh `ng generate @angular/core:ngclass-to-class`, trang docs `/reference/migrations/ngclass-to-class`.
- Có thật: Angular **khuyến nghị** class binding thay `NgClass` ("using ngClass is not recommended" — docs usage notes).
- **Không đúng** nếu nói "NgClass bị deprecated trong v21": section Deprecations của v21.0.0 chỉ liệt kê **một** mục http (`HttpResponseBase.statusText`). `NgClass` vẫn nhãn **stable** trên angular.dev, vẫn hoạt động bình thường, không có lịch gỡ bỏ.
- Binding `[class]`/`[class.x]` **không phải API mới của v21** — class binding tồn tại từ nhiều version trước; v21 chỉ thêm công cụ tự động hóa việc chuyển đổi.

> **Tóm gọn 1 câu:** V21 cho sẵn "đội dọn dẹp" `[ngClass]` → `[class]`, còn bản thân `NgClass` vẫn stable — đây là migration tùy chọn, không phải lệnh cấm.

## Vấn đề giải quyết

Mục này nói vì sao Angular đẩy mạnh hướng `[class]` dù `NgClass` còn sống.

| Góc nhìn | `NgClass` (directive) | `[class]` (property binding) |
|---|---|---|
| Import | Phải `imports: [NgClass]` (hoặc CommonModule) | Không cần gì — binding native của compiler |
| Bundle | Kéo theo directive code | Zero-cost với usage đơn giản |
| Template clarity | Một object-lộ-trình cho mọi logic | `[class.foo]="cond"` đọc-tới-đâu-hiểu-đó |
| Dynamic keys | `Set<string>`, string space-separated, object key chứa nhiều class | Chuỗi/array/object thuần; object key "a b" (nhiều class/1 key) không tương thích 1-1 |
| Tương thích runtime | Cả hai update cùng timing với CD | Như nhau |

Cái giá thật của `[class]` so với `NgClass`: các form input "khó" của NgClass (key object chứa nhiều class cách nhau bởi space, `Set`) — đúng chỗ mà schematic mặc định **bỏ qua** vì không an toàn.

> **Tóm gọn 1 câu:** `[class]` gọn hơn vì không cần import và không tốn directive runtime; `NgClass` chỉ thắng ở các input "dẻo" kiểu `Set` hay multi-class-per-key.

## Cú pháp

Mục này dùng đúng code demo của folder — trước và sau migration.

### Lệnh migration

- Lệnh: `ng generate @angular/core:ngclass-to-class`.

> 📄 **Code ví dụ:** [`examples/01-migration-command.sh`](examples/01-migration-command.sh)

Schematic sẽ: tìm template dùng `[ngClass]`, đổi sang `[class]` ở những vị trí **an toàn**, và dọn import `NgClass` thừa (chạy kèm migration `cleanup-unused-imports` nếu bạn muốn chắc sạch import).

### Trước migration

- Component giữ nguyên selector/logic; khác biệt nằm ở `imports: [NgClass]` và binding `[ngClass]="{ 'isNew': isNew() }"` trong template.

> 📄 **Code ví dụ:** [`examples/02-truoc-migration.ts`](examples/02-truoc-migration.ts)

### Sau migration

- Sau migration: dòng import biến mất (chuyển thành comment), `[ngClass]` đổi tên thành `[class]`, phần class không đổi.

> 📄 **Code ví dụ:** [`examples/03-sau-migration.ts`](examples/03-sau-migration.ts)

### Các biến thể binding (từ demo)

> 📄 **Code ví dụ:** [`examples/04-1-import-bi-xoa.ts`](examples/04-1-import-bi-xoa.ts) — import bị xóa
> 📄 **Code ví dụ:** [`examples/05-2-template-binding-thay-oi.html`](examples/05-2-template-binding-thay-oi.html) — `[ngClass]="{...}"` → `[class]="{...}"`
> 📄 **Code ví dụ:** [`examples/06-3-class-based-condition-hoat-ong-tuong-tu.html`](examples/06-3-class-based-condition-hoat-ong-tuong-tu.html) — nhiều key điều kiện giữ nguyên hành vi

Và dạng "công tắc tường" đích thực — không cần object:

> 📄 **Code ví dụ:** [`examples/07-class-dot-isnew-khong-can-object.html`](examples/07-class-dot-isnew-khong-can-object.html)

> **Tóm gọn 1 câu:** Một lệnh đổi `[ngClass]="expr"` thành `[class]="expr"` + xóa import; ai viết kỹ hơn thì dùng `[class.foo]="cond"` cho từng class.

## Cách hoạt động chi tiết

Mục này mô tả flow của schematic và flow runtime sau migration.

### Flow schematic chạy migration

- Bốn bước: quét parse mọi template locate `[ngClass]` → phân loại usage an toàn vs risk (key `'a b'` nhiều class được GIỮ NGUYÊN trừ khi chạy `--migrate-space-separated-key`) → rewrite đổi tên binding (hoặc expand thành `[class.a]`/`[class.b]`) → dọn import `NgClass` khỏi metadata nếu không còn dùng.

> 📄 **Sơ đồ:** [`examples/08-flow-schematic-chay-migration.txt`](examples/08-flow-schematic-chay-migration.txt)

### Flow runtime (không đổi bản chất)

- `isNew().set(true)` → CD đọc binding `[class]="{'isNew': isNew()}"` → renderer add/remove class trên DOM; trước migration cùng flow, chỉ khác engine đi qua directive NgClass + KeyValueDiffer thay vì class binding instruction dựng sẵn.

> 📄 **Sơ đồ:** [`examples/09-flow-runtime-khong-doi-ban-chat.txt`](examples/09-flow-runtime-khong-doi-ban-chat.txt)

> **Tóm gọn 1 câu:** Schematic làm 4 việc (quét–phân loại–rewrite–dọn import) và chỉ đụng chỗ an toàn; hành vi DOM sau migration y hệt vì bản chất cùng một cơ chế class binding.

## So sánh schematic liên quan

| Schematic | Đổi cái gì | Có từ | Lưu ý |
|---|---|---|---|
| `@angular/core:ngclass-to-class` | `[ngClass]` → `[class]` | v21.0.0 (#62983) | Option `--migrate-space-separated-key` |
| `@angular/core:ngstyle-to-style` | `[ngStyle]` → `[style]` | v21.0.0 (#63517) | Xem folder `7_ngstyle-to-style` |
| `@angular/core:cleanup-unused-imports` | Xóa imports thừa | v17+ | Hữu ích chạy kèm sau migration |

> **Cách đọc bảng này:** hai hàng đầu là cặp song sinh của "chiến dịch" v21 — cùng mẫu thiết kế "nhẹ tay": migrate khi an toàn, để lại khi risky, không deprecate directive gốc.

> **Tóm gọn 1 câu:** Đây là bộ đôi migration class/style của v21 — thiết kế "thà bỏ sót còn hơn phá code".

## Khi nào dùng?

**Chạy schematic khi:**

- Bạn dọn codebase đón v21+ và muốn template tối giản, không import directive "gần như thừa"
- Onboarding team hay quên `imports: [NgClass]` — `[class]` miễn nhiễm lỗi này

**Không cần/cẩn trọng khi:**

- Bạn phụ thuộc input "dẻo" của NgClass (`Set<string>`, object multi-class key) — schematic sẽ bỏ qua hoặc phải bật flag và review
- Codebase đóng băng, không có nhu cầu dọn — `NgClass` vẫn stable, vẫn chạy, không có deadline gỡ bỏ

> **Tóm gọn 1 câu:** Migration là "mượn tay dao automat", không phải bắt buộc; dùng khi muốn code gọn, không dùng cũng chẳng sao.

## Lưu ý khi dùng (pitfalls + version note)

1. **Đính chính quan trọng nhất:** trước đây tài liệu khu vực này gợi ý "`NgClass` giờ là hàng cũ/deprecated" — thực tế ở v21 nó **chưa bị deprecated** (Deprecations v21.0.0 chỉ có `HttpResponseBase.statusText`); docs chỉ "prefer class bindings when possible".
2. **`[class] != 100% superset hành vi cũ**: object key chứa nhiều class (`{'a b': cond}`) — `[class]` object binding không hiểu key multi-class; đó là lý do tồn tại `--migrate-space-separated-key` để expand thành `[class.a]` + `[class.b]`.
3. **Schematic chỉ migrate usage an toàn** — bắt buộc diff review sau khi chạy; edge case (dynamic key từ biến) bị bỏ qua.
4. **Đã có bugfix riêng cho schematic** (#63617 "fix bug in ngclass-to-class migration" ngay trong 21.0.0) — chứng tỏ hãy chạy trên git sạch và kiểm tra kết quả.
5. **Version note:** schematic vào v21.0.0 (19/11/2025); docs migration page vẫn nằm trên angular.dev/reference/migrations/ngclass-to-class.

> **Tóm gọn 1 câu:** Nhớ ba điều: NgClass chưa chết, schematic chọn-safe-mà-dọn, và diff review là bước bắt buộc.

## Reference

- [NgClass to Class migration — angular.dev](https://angular.dev/reference/migrations/ngclass-to-class)
- [PR #62983 — add migration to convert ngClass to use class](https://github.com/angular/angular/pull/62983)
- [NgClass API — angular.dev](https://angular.dev/api/common/NgClass)
- [Binding dynamic text, properties and attributes — angular.dev](https://angular.dev/guide/templates/binding)
- [Release notes 21.0.0 — GitHub](https://github.com/angular/angular/releases/tag/21.0.0)
- [Announcing Angular v21 — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Angular 21 – what's new — angular.love](https://angular.love/angular-21-whats-new)
