# 8. KeyValue Pipe — Typing cho Optional Keys (Angular 21)

## Tổng quan

Mục này chốt thay đổi: v21 sửa lỗi "kính lão" của `KeyValuePipe` — trước đây nó nhìn mọi object như đủ key, giờ nhận ra key có thể vắng mặt.

Angular 21 cải thiện **typing** của `KeyValuePipe`: `KeyValue` interface giờ biểu diễn đúng các object có **optional keys** (ví dụ `Partial<T>` hay `{ a?: string }`). Trước đây type của pipe không phản ánh trường hợp key có thể vắng mặt, gây khó khi dùng với strict templates.

Ví von: trước đây pipe nhìn mọi hộp quà như luôn đủ 100% đồ trong lòng; giờ nó chấp nhận thực tế là hộp quà có thể thiếu vài món — và TypeScript cũng nhìn thấy điều đó.

> ⚠️ Lưu ý: thay đổi này là về **kiểu dữ liệu (typing)**, không phải thêm callback `(key) => ...` cho pipe. `keyvalue` pipe vẫn nhận `(a, b) => ...` compare function như cũ.

> **Tóm gọn 1 câu:** v21 sửa typing của `KeyValuePipe` để thừa nhận optional keys — chỉ thay đổi về type, cách dùng pipe trong template giữ nguyên.

## Ví dụ

Hai khối dưới đây đối chiếu typing trước và sau Angular 21 — một bên bị báo sai, một bên hiểu đúng.

### Trước Angular 21 — Typing không bao phủ optional keys

> 📄 **Code ví dụ:** [`examples/01-truoc-angular-21-typing-khong-bao-phu-optional.ts`](examples/01-truoc-angular-21-typing-khong-bao-phu-optional.ts)

### Sau Angular 21 — Typing đúng cho optional keys

> 📄 **Code ví dụ:** [`examples/02-sau-angular-21-typing-ung-cho-optional-keys.ts`](examples/02-sau-angular-21-typing-ung-cho-optional-keys.ts)

> 📄 **Code ví dụ:** [`examples/03-sau-angular-21-typing-ung-cho-optional-keys.html`](examples/03-sau-angular-21-typing-ung-cho-optional-keys.html)

## Ví dụ chi tiết

### Component

> 📄 **Code ví dụ:** [`examples/04-component.ts`](examples/04-component.ts)

## Lợi ích

Mục này chốt 3 lợi ích — tất cả xoay quanh việc TypeScript "đọc đúng tâm sự" của object có key tùy chọn.

1. **Type-safe với `Partial<T>`** — Không cần cast khi object thiếu key
2. **Strict templates ít báo sai** — IDE hiểu đúng `item.key`/`item.value`
3. **Backward compatible** — Cách dùng pipe trong template không đổi

> **Tóm gọn 1 câu:** `Partial<T>` giờ đi được với `keyvalue` không cần cast, strict templates bớt báo oan — và code cũ không phải đổi chữ nào.

## Best Practices

Mục này là 3 quy tắc để hưởng trọn lợi ích typing mới.

1. **Khai báo model bằng `Partial<T>`** khi field có thể vắng mặt
2. **Không đổi compare function** đang hoạt động — signature `(a, b) => number` giữ nguyên
3. **Bật `strictTemplates`** để hưởng lợi typing mới

> **Tóm gọn 1 câu:** Khai báo model bằng `Partial<T>` khi key có thể vắng mặt, giữ nguyên compare function, và bật `strictTemplates` để TypeScript phát huy.

## Tham khảo

- [Angular 21 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Angular KeyValuePipe API](https://angular.dev/api/common/KeyValuePipe)
