# 6. NgClass to Class Binding — Migration Schematic (Angular 21)

## Tổng quan

Mục này chốt: `NgClass` giờ là hàng cũ, `[class]` binding là hàng mới — và Angular 21 cho sẵn schematic tự dọn hàng cũ giúp bạn. Ví von: `NgClass` như dùng remote riêng để điều khiển đèn; `[class]` là bấm công tắc trực tiếp trên tường — cùng một việc nhưng ít thiết bị hơn (không cần import directive).

Angular 21 cung cấp **migration schematic** tự động chuyển đổi `NgClass` directive thành `class` binding trong templates. Việc dùng `NgClass` không còn được recommended — sử dụng `[class]` binding trực tiếp giúp code ngắn hơn và bundle nhỏ hơn (không cần import `NgClass`).

> **Tóm gọn 1 câu:** Bỏ `NgClass` remote rời, chuyển sang công tắc tường `[class]` — code gọn, bundle nhẹ, và schematic migration chạy hộ bạn toàn bộ.

## Migration Command

Mục này là lệnh chạy migration — một dòng lệnh lo cả ba việc: tìm, thay, dọn import.

> 📄 **Code ví dụ:** [`examples/01-migration-command.sh`](examples/01-migration-command.sh)

Lệnh này tự động:
1. Tìm tất cả file sử dụng `NgClass`
2. Thay thế `[ngClass]` bằng `[class]`
3. Xóa import `NgClass` khỏi component

> **Tóm gọn 1 câu:** Schematic giống đội dọn dẹp chuyên nghiệp: quét toàn project, thay `[ngClass]` → `[class]`, và xóa sạch import thừa.

## Ví dụ

Hai khối dưới đây đối chiếu cùng một component trước và sau khi chạy migration.

### Trước Migration

> 📄 **Code ví dụ:** [`examples/02-truoc-migration.ts`](examples/02-truoc-migration.ts)

### Sau Migration

> 📄 **Code ví dụ:** [`examples/03-sau-migration.ts`](examples/03-sau-migration.ts)

## Phân tích thay đổi

Mục này mổ xẻ 3 điểm thay đổi sau migration: import, template binding, và cách viết điều kiện class.

### 1. Import bị xóa

> 📄 **Code ví dụ:** [`examples/04-1-import-bi-xoa.ts`](examples/04-1-import-bi-xoa.ts)

### 2. Template binding thay đổi

> 📄 **Code ví dụ:** [`examples/05-2-template-binding-thay-oi.html`](examples/05-2-template-binding-thay-oi.html)

### 3. Class-based condition (hoạt động tương tự)

> 📄 **Code ví dụ:** [`examples/06-3-class-based-condition-hoat-ong-tuong-tu.html`](examples/06-3-class-based-condition-hoat-ong-tuong-tu.html)

> **Tóm gọn 1 câu:** Sau migration chỉ còn 3 khác biệt: mất import, `[ngClass]` thành `[class]`, còn cách viết điều kiện giữ nguyên hành vi.

## Lợi ích

Mục này chốt 4 lợi ích khi chuyển sang `[class]` binding.

1. **Bundle size giảm hơn** — Không import `NgClass` directive
2. **Code ngắn hơn** — Ít boilerplate code
3. **Đọc dễ hơn** — `[class]` binding rõ ràng hơn `[ngClass]`
4. **Consistency** — Đồng nhất với Angular style binding pattern

> **Tóm gọn 1 câu:** `[class]` nhẹ bundle hơn, ngắn hơn, dễ đọc hơn và đồng bộ với pattern style binding — bốn điểm cộng từ một thay đổi nhỏ.

## Best Practices

Mục này là 4 quy tắc chạy migration an toàn — đặc biệt luôn rà soát kết quả sau khi schematic chạy xong.

1. **Chạy schematic trên project lớn** — Tự động migrate tất cả `NgClass` usages
2. **Kiểm tra kết quả sau migration** — Đảm bảo không có edge cases bị miss
3. **Dùng `[class]` binding** thay vì `[ngClass]` cho project mới
4. **Xóa import `NgClass`** thủ công nếu không chạy schematic

> **Tóm gọn 1 câu:** Chạy schematic cho tiện, rà lại kết quả cho chắc — và từ giờ template mới cứ dùng `[class]` làm chuẩn.

## Tham khảo

- [Angular 21 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Angular Class Binding](https://angular.dev/guide/templates/class-binding)
- [ngclass-to-class migration — angular.dev](https://angular.dev/reference/migrations/ngclass-to-class)