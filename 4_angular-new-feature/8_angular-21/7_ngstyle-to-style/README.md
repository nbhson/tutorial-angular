# 7. NgStyle to Style Binding — Migration Schematic (Angular 21)

## Tổng quan

Mục này chốt: `NgStyle` cũng gặp số phận như `NgClass` — schematic migration chuyển sang `[style]` binding. Ví von: giống như `NgClass`, đây là cất chiếc remote rời đi để bấm công tắc trực tiếp trên tường.

Tương tự `NgClass`, Angular 21 cung cấp **migration schematic** tự động chuyển đổi `NgStyle` directive thành `style` binding. Đây là một phần trong chiến lược "move to built-in directives" của Angular.

> **Tóm gọn 1 câu:** `NgStyle` cũng được "chuyển hộ" sang `[style]` binding theo cùng chiến dịch dọn dẹp như `NgClass` — ít import, template gọn hơn.

## Migration Command

Mục này là lệnh chạy migration — giống hệt luồng của NgClass: tìm, thay, dọn.

> 📄 **Code ví dụ:** [`examples/01-migration-command.sh`](examples/01-migration-command.sh)

> **Tóm gọn 1 câu:** Một lệnh schematic là `NgStyle` được thay toàn bộ bằng `[style]` — không phải đi sửa từng template.

## Ví dụ

Hai khối dưới đây đối chiếu cùng một component trước và sau migration.

### Trước Migration

> 📄 **Code ví dụ:** [`examples/02-truoc-migration.ts`](examples/02-truoc-migration.ts)

### Sau Migration

> 📄 **Code ví dụ:** [`examples/03-sau-migration.ts`](examples/03-sau-migration.ts)

## Phân tích thay đổi

Mục này mổ xẻ 3 điểm thay đổi: import bị xóa, binding đổi tên, và cách gán style từng property riêng lẻ không cần object.

### 1. Import bị xóa

> 📄 **Code ví dụ:** [`examples/04-1-import-bi-xoa.ts`](examples/04-1-import-bi-xoa.ts)

### 2. Template binding thay đổi

> 📄 **Code ví dụ:** [`examples/05-2-template-binding-thay-oi.html`](examples/05-2-template-binding-thay-oi.html)

### 3. Style property binding (không cần object)

> 📄 **Code ví dụ:** [`examples/06-3-style-property-binding-khong-can-object.html`](examples/06-3-style-property-binding-khong-can-object.html)

> **Tóm gọn 1 câu:** Sau migration: mất import `NgStyle`, `[ngStyle]` thành `[style]`, và gán từng property riêng còn gọn hơn cả object.

## Lợi ích

Mục này chốt 4 lợi ích — điểm riêng so với NgClass là type-safe trên tên style property.

1. **Bundle size giảm hơn** — Không import `NgStyle` directive
2. **Code ngắn hơn** — Ít boilerplate code
3. **Đọc dễ hơn** — `[style]` binding rõ ràng hơn `[ngStyle]`
4. **Type-safe** — TypeScript tự kiểm tra style property names

> **Tóm gọn 1 câu:** `[style]` vừa nhẹ bundle vừa có TypeScript soát tên property — sai chính tả style bị bắt ngay lúc gõ code.

## Best Practices

Mục này là 4 quy tắc chạy migration NgStyle an toàn.

1. **Chạy schematic trên project lớn** — Tự động migrate tất cả `NgStyle` usages
2. **Kiểm tra kết quả sau migration** — Đặc biệt với computed style values
3. **Dùng `[style]` binding** thay vì `[ngStyle]` cho project mới
4. **Tham khảo Angular Style Binding Guide** cho migration chi tiết

> **Tóm gọn 1 câu:** Chạy schematic, rà lại các giá trị style tính toán động, rồi dùng `[style]` làm chuẩn cho code mới — chi tiết thừa thì đọc Style Binding Guide.

## Tham khảo

- [Angular 21 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Angular Style Binding Guide](https://angular.dev/guide/templates/style-binding)
- [ngstyle-to-style migration — angular.dev](https://angular.dev/reference/migrations/ngstyle-to-style)