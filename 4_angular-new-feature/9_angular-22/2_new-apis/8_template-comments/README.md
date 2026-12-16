# Comment Trong HTML Element

## Mục này là gì?

Mục này nói về cách viết chú thích **ngay bên trong thẻ mở** của HTML element trong template — và đính chính luôn cái gì không phải mới. Đọc để biết feature thật của v22 nằm ở đâu.

Đính chính: comment kiểu HTML `<!-- -->` **luôn hợp lệ** trong Angular templates từ trước tới nay — không phải mới v22. Feature thật trong Angular 22 (changelog: `Support comments in html element`) là hỗ trợ comment kiểu **JS/TS — `//` và `/* */` — giữa các attribute trong thẻ mở**, để document properties và bindings. Ví von: trước đây bạn chỉ ghi chú được trên "tờ rời" (`<!-- -->`), giờ ghi được chú thích nhỏ ngay cạnh từng dòng thuộc tính trên cùng một thẻ.

> **Tóm gọn 1 câu:** V22 không "thêm comment cho template" — nó thêm khả năng viết `//` và `/* */` vào giữa danh sách attribute của một element.

## Vấn đề giải quyết

Mục này nói vì sao comment HTML đôi khi không đủ tiện.

| Nhu cầu | Với `<!-- -->` | Với `//` trong thẻ mở (v22) |
|---|---|---|
| Giải thích **từng binding** trên element nhiều attribute | Comment phải nằm ngoài thẻ, rời rạc | Đặt ngay phía trên dòng attribute cần nói |
| Nhóm/tách các block attribute dài | Phải phá thẻ ra nhiều comment chen HTML | `/* */` xen giữa attribute, thẻ vẫn liền mạch |
| Phím tắt comment của IDE (Ctrl+/) | Nhảy sang `<!-- -->` lẫn lộn với HTML comment | Hiểu theo ngôn ngữ dev đang gõ; VS Code toggle hoạt động với cú pháp mới |
| TODO nhắc ngay tại binding | Được nhưng loãng giữa markup | `// TODO: …` gọn như trong code TS |

> **Cách đọc bảng này:** mỗi hàng một nhu cầu ghi chú — cột giữa mô tả vướng mắc với `<!-- -->`, cột phải là cách v22 giải quyết.

Hậu quả của cách cũ: ghi chú "trôi" khỏi binding nó mô tả — element 10 dòng attribute thì comment `<!-- -->` không nói rõattach vào dòng nào.

> **Tóm gọn 1 câu:** Vấn đề không phải "thiếu comment" mà là comment `<!-- -->` không đứng được **inside thẻ mở**; v22 cho phép `//` và `/* */` đúng chỗ đó.

## Cú pháp

Mục này trích code thật từ `examples/` của demo.

### `//` và `/* */` trong thẻ mở

> 📄 **Code ví dụ:** [`examples/01-feature-moi-v22-comment-trong-the-mo.ts`](examples/01-feature-moi-v22-comment-trong-the-mo.ts)

- `// comment một dòng` và `/* comment nhiều dòng */` đặt xen giữa các attribute, ngay trong thẻ mở.

### Document từng property/binding

> 📄 **Code ví dụ:** [`examples/02-document-properties-va-bindings.ts`](examples/02-document-properties-va-bindings.ts)

- Mỗi dòng chú thích đứng ngay trên binding nó mô tả (`// ID hiển thị, lấy từ route param` trước `[userId]`), kể cả `// TODO:`.

### Cái vốn đã hợp lệ từ trước (không phải mới)

> 📄 **Code ví dụ:** [`examples/03-von-a-hop-le-tu-truoc-khong-phai.ts`](examples/03-von-a-hop-le-tu-truoc-khong-phai.ts)

- `<!-- -->` giữa các element và trong control flow (`@for`) đã hợp lệ từ trước v22 — không phải tính năng mới.

### Trước vs sau

> 📄 **Code ví dụ:** [`examples/04-truoc-vs-sau.ts`](examples/04-truoc-vs-sau.ts)

- Trước v22: `//` trong thẻ mở gây lỗi compilation; từ v22: hợp lệ, dùng để document ngay tại binding.

> **Tóm gọn 1 câu:** Cú pháp đúng như JS: `// một dòng`, `/* nhiều dòng */` — vị trí hợp lệ mới là giữa các attribute trong thẻ mở.

## Flow hoạt động từng bước

Mục này mô tả trình compile xử lý comment kiểu mới.

- Bốn bước: tokenizer tiêu thụ comment trong thẻ mở như whitespace → không sinh DOM node/embedded view, output HTML-Hydration không dày lên → language service coi là vùng vô hại → runtime không có gì để chạy.

> 📄 **Kịch bản:** [`examples/05-kich-ban-4-buoc-compile-comment.txt`](examples/05-kich-ban-4-buoc-compile-comment.txt)

> **Tóm gọn 1 câu:** Comment thẻ mở bị parser "ăn" như whitespace — document cho người và IDE, không ảnh hưởng output hay runtime.

## Lợi ích — dùng vào việc gì

Mục này gom 4 tình huống thực tế của comment trong thẻ mở. Đọc để biết ghi chú kiểu này phục vụ ai.

| Use Case | Mô tả |
|----------|-------------|
| **Tài liệu hóa bindings** | Giải thích từng property/binding phức tạp ngay tại chỗ |
| **TODO inline** | Nhắc nhở công việc tương lai sát với code liên quan |
| **Cộng tác + AI agents** | Ghi chú cho đồng đội và coding agents hiểu intent |
| **Tổ chức code** | Tách nhóm attributes dài bằng comment mô tả |

> **Cách đọc bảng này:** mỗi dòng là một tình huống dùng — cột Use Case là việc bạn muốn làm, cột Mô tả cho biết comment trong thẻ mở giúp gì cho việc đó.

> **Tóm gọn 1 câu:** Comment "chấm bi" ngay cạnh binding: tài liệu hóa, TODO, nhắn đồng đội/AI agents, và tổ chức thẻ dài.

## Khi nào dùng / không dùng

**Dùng khi:** element có nhiều binding khó, onboarding tài liệu ngay markup, tách block attribute theo nhóm logic.

**Không cần dùng khi:** comment mô tả cả một vùng markup (dùng `<!-- -->` như cũ cho rõ nghĩa HTML), hoặc comment giải thích logic TS (để trong file `.ts`).

> Lưu ý version: chỉ cần nâng Angular ≥ **v22.0.0** là dùng được — không cờ, không provider. Project cũ compile bằng compiler < v22 sẽ báo lỗi biên dịch với `//` trong thẻ mở: trước v22 cú pháp đó không hợp lệ.

> **Tóm gọn 1 câu:** Đây là tính năng cú pháp thuần compile-time — bật sẵn từ v22, không có gì phải cấu hình, cũng không làm bundle phình.

## Reference

- [Angular v22.0.0 changelog — Support comments in html element](https://github.com/angular/angular/releases/tag/v22.0.0)
- [Templates overview](https://angular.dev/guide/templates)
- [Angular v22 Release — angular.dev/events/v22](https://angular.dev/events/v22)
- [Angular 22 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v22-c52bb83a4664)
