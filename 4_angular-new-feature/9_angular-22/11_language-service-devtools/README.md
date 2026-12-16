# Language Service và DevTools

## Mục này là gì?

Mục này nói về các cải thiện tooling trong IDE ở Angular 22 — phần "dev experience" của bản phát hành. Đọc để biết editor của bạn giờ hiểu template Angular sâu hơn cỡ nào.

V22 thêm đúng vài feat language-service theo changelog: **inlay hints cho template**, **Document Symbols cho templates**, **idle timeout trong `@defer`** và **`@Input` with transforms**. Không có "signal graph visualization" hay "component profiler" như một số bài tổng hợp mô tả — nội dung đó không thấy trong changelog chính thức và đã được gỡ khỏi bài này. Ví von: Language Service là "trợ lý ngồi cạnh bạn trong IDE" — v22 huấn luyện trợ lý này đọc hiểu template tốt hơn.

> **Tóm gọn 1 câu:**DX v22 = IDE hiển thị type hints ngay trong template, outline được cấu trúc template, và `@defer on idle` chỉnh timeout được.

## Vấn đề giải quyết

Mục này chỉ ra từng feat giải đúng nỗi đau nào khi làm việc với template.

| Nỗi đau | Tooling cũ | v22 |
|---|---|---|
| Không nhìn ra type của expression trong template | Phải nhảy về .ts hoặc hover từng cái | **Inlay hints** hiện type inline (`add angular template inlay hints support`) |
| Template lớn lạc trong `@if`/`@for` lồng nhau | Outline chỉ có symbol TypeScript | **Document Symbols cho templates** (`Ctrl+Shift+O` thấy cả block) |
| `@defer on idle` chờ vô hạn định trên máy yếu | Không cấu hình được | Trigger idle nhận **timeout** tùy chọn |
| `@Input` có `transform` bị IDE hiểu sai kiểu | Hint/gợi ý lệch | Language service **hiểu input có transform** |

> **Cách đọc bảng này:** mỗi dòng là một feat — cột giữa để so với cái bạn từng than phiền, cột phải trích changelog/docs để đối chiếu.

> **Tóm gọn 1 câu:** Bốn nâng cấp, bốn chỗ từng "mù" trong editor: type trong template, cấu trúc template, timeout của idle, và transform của input.

## Cú pháp

Mục này trích code thật từ `examples/` của demo.

### Inlay hints trong template

> 📄 **Code ví dụ:** [`examples/01-inlay-hints-trong-template.ts`](examples/01-inlay-hints-trong-template.ts)

- Signal (`count()`) lẫn pipe (`amount | currency:'USD':'symbol'`) đều được IDE chú thích kiểu ngay trong template.

IDE hiển thị hint kiểu/trailing tham số ngay cạnh các expression này — bật/tắt theo setting của Angular Language Service trong VS Code.

### Document Symbols — outline template

> 📄 **Code ví dụ:** [`examples/02-document-symbols-outline-template.ts`](examples/02-document-symbols-outline-template.ts)

- Block `@if (isVisible()) { … }` trong template giờ xuất hiện như một symbol thật trong outline.

Nhờ Document Symbols, `Ctrl+Shift+O` trong file template liệt kê được cả cây: `DemoComponent > template > @if (isVisible) > @for (row of rows)` — click để nhảy tới block, breadcrumb điều hướng chính xác.

### Idle timeout cho `@defer`

> 📄 **Code ví dụ:** [`examples/03-idle-timeout-cho-defer.ts`](examples/03-idle-timeout-cho-defer.ts)

> ⚠️ **Đính chính cú pháp:** demo viết `on idle(timeout: 5s)` — cú pháp chính thức theo docs là **`on idle(500)`** (milliseconds, số truyền thẳng vào `requestIdleCallback`):

> 📄 **Code ví dụ (dạng đúng theo docs):** [`examples/06-defer-on-idle-500-theo-docs.html`](examples/06-defer-on-idle-500-theo-docs.html)

- `@defer (on idle(500)) { … }` — truyền thẳng số milliseconds, không có key `timeout:`.

`@defer` không trigger nào cũng mặc định là `on idle` — timeout là trần chờ ("work will run no later than the specified timeout").

### Tùy biến sâu hơn: `IdleService` + `provideIdleServiceWith`

Các feat core đi kèm: `support customization of @defer's on idle behavior`, `add IdleRequestOptions support to IdleService` — cài class implement `IdleService` (hai method `requestOnIdle`/`cancelOnIdle`) rồi đăng ký qua `provideIdleServiceWith(CustomIdleService)` trong `bootstrapApplication`:

> 📄 **Code ví dụ:** [`examples/07-custom-idle-service-provide-idle-service-with.ts`](examples/07-custom-idle-service-provide-idle-service-with.ts)

> **Tóm gọn 1 câu:** Ba thứ để nhớ: hint/outline tự có sau khi nâng LS; `on idle(500)` dạng milliseconds; muốn đổi cách scheduler thì cài `IdleService` qua `provideIdleServiceWith`.

## Flow hoạt động từng bước

Mục này mô tả chuỗi việc để bật toàn bộ các tính năng.

- Năm bước bật tooling: nâng `@angular/language-service` → cài extension `Angular.ng-template` → bật tsconfig strict (mặc định v22 đã `true`, chú ý migration có thể ghi `false`) → mở template thấy inlay hints + outline → `@defer` chặn chờ vô hạn bằng `on idle(<ms>)` hoặc `IdleService` tùy chỉnh.

> 📄 **Kịch bản:** [`examples/08-kich-ban-5-buoc-bat-tooling.txt`](examples/08-kich-ban-5-buoc-bat-tooling.txt)

> **Tóm gọn 1 câu:** Nâng package + extension là LS mới "nói chuyện" được với template của v22; phần còn lại chỉ là editor settings.

## Tính năng Language Service / Compiler (v22)

Mục này đối chiếu từng tính năng tooling với changelog và version thật. Đọc bảng để biết cái nào có ngay ở 22.0, cái nào đợi 22.2.

| Tính năng | Trích changelog/docs |
|---------|-------------|
| Inlay hints | ✅ `add angular template inlay hints support` (language-service, v22.0.0) |
| Document Symbols | ✅ `add Document Symbols support for Angular templates` (v22.0.0) |
| Idle timeout defer | ✅ `Add support for idle timeout in defer blocks` (v22.0.0) + docs `on idle(<ms>)` |
| `@Input` with transforms | ✅ language-service hiểu transform (v22.0.0) |
| Warning prefetch | ✅ `Adds warning for prefetch without main defer trigger` (compiler-cli) |
| Hỗ trợ `@boundary` | ✅ `add support for @boundary blocks` (language-service, **v22.2.0** — không phải v22.0) |

> **Cách đọc bảng này:** mỗi dòng là một tính năng — cột phải ghi nguyên văn kèm version; dòng cuối nhắc rằng có feat LS thuộc bản minor sau này.

> **Tóm gọn 1 câu:** IDE thông thái hơn với inlay hints, template outline, idle timeout và transform-aware inputs — còn hỗ trợ `@boundary` thì phải đợi tới 22.2.

## Khi nào cần bận tâm?

Mục này dịch các feat trên thành việc nên làm. Đọc để biết hành động cụ thể sau upgrade.

- **Team upgrade editor**: Angular LS trong VS Code cần song hành version — LS v22.1 còn fix riêng chuyện `strictTemplates` bật mặc định.
- **On-call perf**: dùng `on idle(ms)` để chặn trường hợp `requestIdleCallback` bị starvation trên máy yếu.
- **Cảnh báo mới**: compiler-cli báo `prefetch without main defer trigger` — nếu build bỗng có warning, đây là nguồn.

> **Tóm gọn 1 câu:** Mục này không đổi runtime app của bạn — nó đổi tốc độ sửa code; việc duy nhất nên làm ngay là chắc chắn editor dùng LS bản mới.

## Reference

- [Angular v22.0.0 changelog](https://github.com/angular/angular/releases/tag/v22.0.0) · [v22.2.0](https://github.com/angular/angular/releases/tag/v22.2.0)
- [Angular Language Service guide](https://angular.dev/tools/language-service)
- [Deferrable views guide](https://angular.dev/guide/templates/defer)
- [DevTools](https://angular.dev/tools/devtools)
- [Angular 22 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v22-c52bb83a4664)
