# Angular Style Guide (v22)

> Nguồn: https://angular.dev/style-guide

## Tổng quan
Quy tắc đặt tên + cấu trúc chuẩn để AI và team sinh code nhất quán: standalone-first, signals-first, `inject()`. Ví von dễ hiểu: style guide giống như "quy chuẩn chữ viết trong sổ ghi chép chung" — ai cũng viết theo một kiểu, nên ai đọc cũng hiểu, kể cả người (và AI) mới vào.

> **Tóm gọn 1 câu:** Style guide là bộ quy ước chung giúp mọi component trong project (và code AI sinh ra) giống nhau từ cách đặt tên đến cách viết.

## Điểm chính
- Component selector: prefix app + kebab-case (`app-user-card`).
- File/class: `user-card.ts` → `UserCard`; 1 component/1 file; barrel `index.ts` cho libs.
- Dùng `input()`/`output()`/`model()` thay decorators `@Input/@Output`; `inject()` thay constructor DI.
- Template: `@if/@for/@switch/@let/@defer`, `track` bắt buộc trong `@for`.

> **Tóm gọn 1 câu:** Bốn nhóm quy tắc cần nhớ: đặt tên có prefix, một file một component, dùng signal-based API mới, và viết template bằng control flow `@` mới.

## Ví dụ Code
> 📄 **Code ví dụ:** [`examples/01-vi-du-code.ts`](examples/01-vi-du-code.ts)

> 📄 **Code ví dụ:** [`examples/02-vi-du-code.html`](examples/02-vi-du-code.html)

## Tham khảo
- [Style Guide](https://angular.dev/style-guide)
