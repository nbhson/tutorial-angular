# LLM Prompts & AI IDE Setup

> Nguồn: https://angular.dev/ai/develop-with-ai

## Tổng quan
Angular cung cấp prompts/llms chuẩn để AI IDE (Cursor, VSCode, Antigravity, JetBrains AI) sinh code đúng signals-first, standalone, zoneless. Ví von: đây là "sổ nội quy" đưa cho thực tập sinh AI trước khi nó bắt tay vào làm — có sổ thì nó làm đúng phong cách nhà, không có thì nó tự sáng tạo theo những gì nó nhớ từ thời AngularJS.

## Điểm chính
- Dùng `get_best_practices` + `search_documentation` của MCP Server thay vì copy docs cũ.
- Luôn yêu cầu AI tuân thủ: standalone components, `input()`/`model()` signals, `OnPush` (default v22), `inject()` thay constructor injection.
- Thêm `.cursor/rules` hoặc `AGENTS.md` dẫn tới `https://angular.dev/llms.txt`.

> **Tóm gọn 1 câu:** Đưa AI "sổ tay phong cách" của Angular (llms.txt + best practices) ngay từ đầu, để nó sinh code hiện đại thay vì hồi âm từ năm 2019.

## Ví dụ Code

### Prompt chuẩn cho component mới
```text
Tạo Angular 22 standalone component dùng signals:
- input() thay @Input, model() cho two-way
- ChangeDetection mặc định OnPush (không set tay)
- dùng inject() thay constructor
- template dùng @if/@for/@let, không dùng *ngIf/*ngFor
```

### Cấu hình IDE (Cursor)
> 📄 **Code ví dụ:** [`examples/01-cau-hinh-ide-cursor.json`](examples/01-cau-hinh-ide-cursor.json)

> 📄 **Code ví dụ:** [`examples/02-cau-hinh-ide-cursor.json`](examples/02-cau-hinh-ide-cursor.json)

## Vì Sao Quan Trọng
Tránh AI sinh code Angular cũ (NgModules, `*ngIf`, constructor injection) — lỗi phổ biến nhất khi dùng AI. Hãy hình dung AI như một người đọc rất nhiều sách cũ: không nhắc, nó sẽ gõ đúng kiểu nó nhớ; nhắc trước thì nó viết như một dev Angular 22 chính hiệu.

> **Tóm gọn 1 câu:** Không "nhắc bài" cho AI thì nó sinh code Angular cổ — cấu hình prompt/rules trước là rẻ hơn dọn code cũ gấp nhiều lần.

## Tham khảo
- [LLM prompts and AI IDE setup](https://angular.dev/ai/develop-with-ai)
- [CLI MCP Server setup](https://angular.dev/ai/mcp)
