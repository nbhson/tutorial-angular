# Comment Trong HTML Element

## Tổng quan

Mục này nói về cách viết chú thích ngay trong template Angular — và đính chính luôn cái gì không phải mới. Đọc để biết feature thật của v22 nằm ở đâu.

Đính chính: comment kiểu HTML `<!-- -->` **luôn hợp lệ** trong Angular templates từ trước tới nay — không phải mới v22. Feature thật trong Angular 22 là hỗ trợ comment kiểu **JS/TS (`//` và `/* */`) ngay bên trong thẻ mở của HTML element**, để document properties và bindings. Ví von: trước đây bạn chỉ ghi chú được trên "tờ rời" riêng (`<!-- -->`), giờ ghi được chú thích nhỏ ngay cạnh từng dòng thuộc tính trên cùng một thẻ.

## Tính năng chính

Mục này tách 4 điểm của cú pháp comment mới. Đọc để biết nó hợp lệ ở đâu và IDE hỗ trợ thế nào.

- **`<!-- -->` không phải mới**: Luôn dùng được trong templates
- **Mới v22: `//` và `/* */` trong thẻ mở**: Comment ngay tại property/binding level
- **Document bindings**: Giải thích từng input/binding phức tạp
- **Hỗ trợ IDE**: VS Code comment toggling hoạt động với cú pháp mới

## Ví dụ Code

### Feature mới v22: Comment trong thẻ mở

> 📄 **Code ví dụ:** [`examples/01-feature-moi-v22-comment-trong-the-mo.ts`](examples/01-feature-moi-v22-comment-trong-the-mo.ts)

### Document properties và bindings

> 📄 **Code ví dụ:** [`examples/02-document-properties-va-bindings.ts`](examples/02-document-properties-va-bindings.ts)

### `<!-- -->` — vốn đã hợp lệ từ trước (không phải mới)

> 📄 **Code ví dụ:** [`examples/03-von-a-hop-le-tu-truoc-khong-phai.ts`](examples/03-von-a-hop-le-tu-truoc-khong-phai.ts)

## Trước vs Sau

> 📄 **Code ví dụ:** [`examples/04-truoc-vs-sau.ts`](examples/04-truoc-vs-sau.ts)

## Lợi Ích

| Use Case | Mô tả |
|----------|-------------|
| **Tài liệu hóa bindings** | Giải thích từng property/binding phức tạp ngay tại chỗ |
| **TODO inline** | Nhắc nhở công việc tương lai sát với code liên quan |
| **Cộng tác + AI agents** | Ghi chú cho đồng đội và coding agents hiểu intent |
| **Tổ chức code** | Tách nhóm attributes dài bằng comment mô tả |

> **Cách đọc bảng này:** mỗi dòng là một tình huống dùng — cột Use Case là việc bạn muốn làm, cột Mô tả cho biết comment trong thẻ mở giúp gì cho việc đó.

> **Tóm gọn 1 câu:** Comment `//` và `/* */` trong thẻ mở cho bạn ghi chú "chấm bi" ngay cạnh từng binding — tài liệu hóa, TODO, và nhắn tin cho AI agents đều dễ hơn.

## Tham khảo
- [Angular v22 changelog — Support comments in html element](https://github.com/angular/angular/releases/tag/v22.0.0)
- [Angular 22 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v22-c52bb83a4664)
