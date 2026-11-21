# Language Service và DevTools

## Tổng quan

Mục này nói về 3 cải thiện tool hỗ trợ dev trong IDE. Đọc để biết editor của bạn giờ hiểu template Angular sâu hơn cỡ nào.

Angular 22 mang đến đúng 3 feat language-service/defer theo changelog — không có "signal graph visualization" hay "component profiler" như bản cũ mô tả (nội dung đó đã xóa). Trọng tâm là code intelligence trong template và cấu hình `@defer on idle`. Ví von: Language Service là "trợ lý ngồi cạnh bạn trong IDE" — v22 huấn luyện trợ lý này đọc hiểu template tốt hơn, thay vì chỉ hiểu file TypeScript.

## Tính năng chính (theo changelog thật)

Mục này tách 3 feat chính kèm các mục core liên quan. Đọc để biết mỗi feat cho ra trải nghiệm gì trong editor.

- **Template inlay hints**: `add angular template inlay hints support` — gợi ý inline trong template
- **Document Symbols cho templates**: `add Document Symbols support for Angular templates` — outline/breadcrumb/navigate trong IDE
- **Idle timeout cho defer blocks**: `Add support for idle timeout in defer blocks` — cấu hình timeout cho `on idle`
- **Liên quan (core)**: `support customization of @defer's on idle behavior`, `Support optional timeout for idle deferred triggers`, `add IdleRequestOptions support to IdleService`, `Adds warning for prefetch without main defer trigger`
- **Hỗ trợ `@Input` with transforms**: Language-service hiểu input có transform

## Ví dụ Code

### Inlay hints trong template

> 📄 **Code ví dụ:** [`examples/01-inlay-hints-trong-template.ts`](examples/01-inlay-hints-trong-template.ts)

### Document Symbols — outline template

> 📄 **Code ví dụ:** [`examples/02-document-symbols-outline-template.ts`](examples/02-document-symbols-outline-template.ts)

### Idle timeout cho `@defer`

> 📄 **Code ví dụ:** [`examples/03-idle-timeout-cho-defer.ts`](examples/03-idle-timeout-cho-defer.ts)

> ℹ️ Nếu dùng `prefetch` mà không có main `on idle`/trigger chính, compiler-cli v22 cảnh báo `prefetch without main defer trigger`. Tùy biến sâu hơn qua `IdleService` + `IdleRequestOptions` / `provideIdle...`.

## Tính Năng Language Service (v22)

| Tính năng | Changelog |
|---------|-------------|
| **Inlay hints** | ✅ `add angular template inlay hints support` |
| **Document Symbols** | ✅ `add Document Symbols support for Angular templates` |
| **Idle timeout defer** | ✅ `Add support for idle timeout in defer blocks` |
| **`@Input` with transforms** | ✅ Language-service hiểu transform |

> **Cách đọc bảng này:** mỗi dòng là một tính năng mới trong IDE — cột Tính năng nói bạn nhận được gì khi code, cột Changelog trích mục tương ứng để đối chiếu release notes.

> **Tóm gọn 1 câu:** IDE giờ "thông thái" hơn với template: inlay hints hiện inline, outline template điều hướng được, và `@defer on idle` có timeout cấu hình được.

## Thiết Lập

Mục này cho biết cần bật/cấu hình gì để các tính năng trên hoạt động. Đọc để biết cách lấy tham chiếu cấu hình mẫu.

> 📄 **Code ví dụ:** [`examples/04-thiet-lap.sh`](examples/04-thiet-lap.sh)

> 📄 **Code ví dụ:** [`examples/05-thiet-lap.json`](examples/05-thiet-lap.json)

## Tham khảo
- [Angular v22 changelog — language-service: inlay hints, Document Symbols, idle timeout defer](https://github.com/angular/angular/releases/tag/v22.0.0)
- [Angular 22 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v22-c52bb83a4664)
