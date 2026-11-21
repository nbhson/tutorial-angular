# 4. SimpleChanges là Generic Type (Angular 21)

## Tổng quan

Mục này trả lời: v21 đổi gì ở `SimpleChanges`? Ví von: trước đây `ngOnChanges` trao cho bạn một vali đen thui không dán nhãn — mở ra không biết bên trong là gì, phải đoán và ép kiểu; giờ vali được dán nhãn rõ từng ngăn: ngăn nào chứa gì, kiểu gì, nhìn phát biết liền.

Trong Angular 21, `SimpleChanges` đã được cập nhật thành **generic type**, cho phép developer định nghĩa rõ ràng kiểu dữ liệu cho từng `@Input()` property. Previously, `SimpleChange` dùng `any` cho `previousValue` và `currentValue`, không có compile-time type checking.

> **Tóm gọn 1 câu:** `SimpleChanges` giờ là generic: mỗi input có "ngăn vali dán nhãn" đúng kiểu dữ liệu — hết thời mở vali đen và ép kiểu mù.

## Tại sao cần thay đổi?

Mục này cho thấy vấn đề ngay trong code: trước đây IDE không cứu được bạn, giờ compile-time bắt lỗi sớm.

Trước Angular 21:

> 📄 **Code ví dụ:** [`examples/01-tai-sao-can-thay-oi.ts`](examples/01-tai-sao-can-thay-oi.ts)

Sau Angular 21:

> 📄 **Code ví dụ:** [`examples/02-tai-sao-can-thay-oi.ts`](examples/02-tai-sao-can-thay-oi.ts)

> **Tóm gọn 1 câu:** Generic `SimpleChanges` biến lỗi sai kiểu từ "đến lúc chạy mới nổ" thành "vừa gõ code đã đỏ" — phát hiện sớm, sửa rẻ.

## Ví dụ chi tiết

Ba bước dưới đây lắp ráp từ interface model → component class → so sánh trước/sau Angular 21.

### Interface Model

> 📄 **Code ví dụ:** [`examples/03-interface-model.ts`](examples/03-interface-model.ts)

### Component Class

> 📄 **Code ví dụ:** [`examples/04-component-class.ts`](examples/04-component-class.ts)

### So sánh trước và sau

#### Trước Angular 21

> 📄 **Code ví dụ:** [`examples/05-truoc-angular-21.ts`](examples/05-truoc-angular-21.ts)

#### Sau Angular 21

> 📄 **Code ví dụ:** [`examples/06-sau-angular-21.ts`](examples/06-sau-angular-21.ts)

## Lợi ích

Mục này chốt 4 lợi ích của generic type — tất cả xoay quanh "trình biên dịch đứng về phía bạn".

1. **Compile-time type checking** — Phát hiện lỗi sớm khi code
2. **Không cần type assertion** (`as number`, `as string`)
3. **Better IDE support** — Autocomplete chính xác hơn
4. **Code cleaner** — Không còn `as Type` casts

> **Tóm gọn 1 câu:** Với generic, trình biên dịch và IDE thay bạn canh lỗi: hết ép kiểu, autocomplete chính xác, code sạch hơn.

## Best Practices

Mục này là 3 quy tắc dùng generic đúng — nhớ luôn kiểm tra `changes.inputName` vì input có thể chưa từng thay đổi.

1. **Define interface cho Input properties** — Để dùng generic type parameter
2. **Luôn dùng `SimpleChanges<Interface>`** — Thay vì `SimpleChanges` thường
3. **Kiểm tra `changes.inputName` trước khi truy cập** — Vì input có thể chưa thay đổi

> **Tóm gọn 1 câu:** Định nghĩa interface, khai báo `SimpleChanges<Interface>`, và luôn kiểm tra key tồn tại trước khi mở "ngăn vali" — ba bước là an toàn.

## Tham khảo

- [Angular 21 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Angular ngOnChanges API](https://angular.dev/api/core/OnChanges)