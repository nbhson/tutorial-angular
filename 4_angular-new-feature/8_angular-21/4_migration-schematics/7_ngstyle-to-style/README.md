# 7. NgStyle to Style Binding — Migration Schematic (Angular 21)

## Mục này về cái gì?

Mục này chốt: v21 bổ sung migration `ngstyle-to-style` — "song sinh" của `ngclass-to-class` (folder 6) — và đính chính giống folder 6: `NgStyle` **không bị deprecate** ở v21.

Ví von: như với class — `NgStyle` là remote rời phải import để chỉnh độ sáng; `[style]` là núm vặn ngay trên đèn. Cùng việc, ít thiết bị hơn.

**Đã kiểm chứng trên changelog + docs:**

- Có thật: commit `migrations: add migration to convert ngStyle to use style` (#63517) trong v21.0.0; lệnh `ng generate @angular/core:ngstyle-to-style`; trang `/reference/migrations/ngstyle-to-style`.
- Style bindings (`[style]`, `[style.prop]`) **không phải API mới** — tồn tại từ lâu; docs cũ của `NgStyle` vốn đã ghi "For more simple use cases you can use the style bindings directly".
- **Không có chuyện deprecated:** mục Deprecations của v21.0.0 chỉ liệt kê `HttpResponseBase.statusText`. `NgStyle` vẫn nhãn stable trên angular.dev.

> **Tóm gọn 1 câu:** V21 thêm cỗ máy tự đổi `[ngStyle]` → `[style]`, còn `NgStyle` vẫn sống khỏe — chạy migration là chọn lọc theo sở thích gọn, không phải né lệnh deprecate.

## Vấn đề giải quyết

Mục này liệt kê chi phí của `NgStyle` so với binding native — tương tự bài toán của NgClass nhưng thêm mảng giá trị style.

| Khía cạnh | `NgStyle` | `[style]` / `[style.prop]` |
|---|---|---|
| Import | `imports: [NgStyle]` | Không cần — binding dựng sẵn của compiler |
| Cú pháp per-property | Nhét tất cả vào 1 object | `[style.color]="c()"` — đọc tách bạch từng cái |
| Diff theo key | Qua `KeyValueDiffers` của directive | Style binding instruction trực tiếp |
| Unit conversion `'max-width.px'` | Key suffix được hỗ trợ | `[style.max-width.px]="v"` cũng có cú pháp tương đương |
| Type-check property name | Không | ✅ compiler check tên CSS property (từ thời template type-checking của v17 — **không phải mới ở v21**) |

> **Tóm gọn 1 câu:** Bỏ `NgStyle` là bỏ một import + một tầng directive, đổi lấy binding ngắn hơn và được compiler soi giúp tên property.

## Cú pháp

Mục này trình bày đúng luật biến đổi của schematic kèm code demo folder.

### Lệnh

- Lệnh: `ng generate @angular/core:ngstyle-to-style`.

> 📄 **Code ví dụ:** [`examples/01-migration-command.sh`](examples/01-migration-command.sh)

### Luật biến đổi (từ docs chính thức)

- **Object một key** → binding tới đúng property đó:

- Một key: `[ngStyle]="{ 'background-color': color() }"` rewrite thẳng thành binding per-property `[style.background-color]="color()"`.

> 📄 **Code ví dụ:** [`examples/06-3-style-property-binding-khong-can-object.html`](examples/06-3-style-property-binding-khong-can-object.html)

- **Object nhiều key** → một binding `[style]` nguyên khối:

- Nhiều key: giữ nguyên object hai property (`'background-color'` + `'font-size'`), chỉ đổi tên binding `[ngStyle]` → `[style]` và bỏ import.

> 📄 **Code ví dụ:** [`examples/02-truoc-migration.ts`](examples/02-truoc-migration.ts) → [`examples/03-sau-migration.ts`](examples/03-sau-migration.ts)

> 📄 **Code ví dụ:** [`examples/04-1-import-bi-xoa.ts`](examples/04-1-import-bi-xoa.ts) — import bị xóa
> 📄 **Code ví dụ:** [`examples/05-2-template-binding-thay-oi.html`](examples/05-2-template-binding-thay-oi.html) — binding đổi tên

- **Bind thẳng object reference** (`[ngStyle]="styleObject"`): mặc định schematic **bỏ qua**; thêm `--best-effort-mode` mới đổi thành `[style]="styleObject"` — và flag này được cảnh báo là *unsafe nếu object bị mutate*.

> **Tóm gọn 1 câu:** Một key thành `[style.prop]`, nhiều key thành `[style]="{...}"`, object-reference chỉ migrate khi bạn tự bấm `--best-effort-mode` — kèm cảnh báo "tự chịu trách nhiệm".

## Cách hoạt động chi tiết

Mục này mô tả flow schematic và flow runtime trước→sau.

### Flow schematic

- Bốn bước: quét template tìm `[ngStyle]` → đọc expression (object 1 key rewrite thành `[style.<prop>]`, n key thành `[style]="{...}"`, biến/expr trả object mặc định bỏ qua trừ `--best-effort-mode`) → xóa import NgStyle nếu không còn dùng → kết quả nằm trong git diff, review bắt buộc.

> 📄 **Sơ đồ:** [`examples/07-flow-schematic-bon-buoc.txt`](examples/07-flow-schematic-bon-buoc.txt)

### Flow runtime

- Trước: signal đổi → CD → directive NgStyle chạy KeyValueDiffers → `renderer.setProperty(...)` từng key. Sau: CD → style binding instruction diff trực tiếp → `renderer.updateStyle(element, 'background-color', '#00f')`. UI kết quả giống hệt — chỉ bớt một directive trong cây imports.

> 📄 **Sơ đồ:** [`examples/08-flow-runtime-truoc-va-sau.txt`](examples/08-flow-runtime-truoc-va-sau.txt)

> **Tóm gọn 1 câu:** Schematic chỉ "dịch" cú pháp theo 3 luật; engine vẫn render style y như cũ, bớt mỗi tầng directive trung gian.

## So sánh hai schematic v21

| Tiêu chí | ngclass-to-class | ngstyle-to-style |
|---|---|---|
| Binding đích | `[class]` / `[class.x]` | `[style]` / `[style.x]` |
| Edge case mặc định skip | key object nhiều class (`'a b'`) | object reference |
| Flag mở liều | `--migrate-space-separated-key` | `--best-effort-mode` |
| Type-check giúp gì | class name khó sai nghiêm trọng | **CSS property name bị compiler soi** (từ v17) |
| Deprecate directive gốc? | ❌ không | ❌ không |

> **Cách đọc bảng này:** đối xứng gần như từng hàng — điểm khác biệt lớn nhất nằm ở hàng "type-check": style sai chính tả (`postion`) bắt được ở compile-time, còn class sai tên thì không ai biết cho tới khi nhìn UI.

> **Tóm gọn 1 câu:** Cặp schematic cùng chiến lược "an toàn trước"; riêng style ăn thêm điểm nhờ template type-checking bắt sai tên property.

## Khi nào dùng?

**Chạy migration khi:**

- Bạn dọn app đón v21+, muốn template gọn và import tối thiểu
- Hay debug vụ "style không chạy" vì typo property name — về `[style.x]` + type-check sẽ chặn sớm

**Cẩn trọng/không cần khi:**

- Style của bạn đến từ object động (`[ngStyle]="dynamicObj"` — schematic bỏ qua; bật `--best-effort-mode` thì phải test mutation)
- Bạn dùng unit suffix phức tạp (`'max-width.px'`) — kiểm tra kỹ output của schematic tại các site này
- Không có nhu cầu gì đặc biệt: `NgStyle` vẫn stable, vẫn chạy mãi mãi cho tới khi Angular công bố deprecated (chưa có)

> **Tóm gọn 1 câu:** Migration hợp ai mê template tối giản; còn dynamic object + unit suffix là vùng phải đọc diff thật kỹ trước khi merge.

## Lưu ý khi dùng (pitfalls + version note)

1. **Đính chính version:** docs gốc của folder này từng nói "TypeScript tự kiểm tra style property names" như thể mới — thực tế năng lực check `[style.prop]` đến từ template type-checking (v17+); v21 chỉ thêm **schematic migration**, không thêm type-check.
2. **Không phải deprecate:** nhắc lại — Deprecations v21.0.0 chỉ có `HttpResponseBase.statusText`; đừng viết code comment "NgStyle deprecated" khi chưa có.
3. **`--best-effort-mode` với object mutate:** nếu object bind vào `[ngStyle]` được sửa in-place, NgStyle (impure, DoCheck) bắt được mutation; sau migration, `[style]` binding với object... behavior diff khác nhau — bắt buộc QA lại các chỗ này.
4. **Thứ tự chạy gợi ý:** `ngstyle-to-style` → `cleanup-unused-imports` → build/test → review diff từng template khó.

> **Tóm gọn 1 câu:** Nhớ vị trí từng món: type-check = của compiler từ v17, schematic = của v21, deprecate = chưa hề có; và object mutable là vùng test-lại.

## Reference

- [NgStyle to Style migration — angular.dev](https://angular.dev/reference/migrations/ngstyle-to-style)
- [PR #63517 — add migration to convert ngStyle to use style](https://github.com/angular/angular/pull/63517)
- [NgStyle API — angular.dev](https://angular.dev/api/common/NgStyle)
- [Binding guide (style & class) — angular.dev](https://angular.dev/guide/templates/binding)
- [Release notes 21.0.0 — GitHub](https://github.com/angular/angular/releases/tag/21.0.0)
- [Announcing Angular v21 — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
