# Angular CLI MCP Server Setup

> Nguồn: https://angular.dev/ai/mcp

## Tổng quan
Angular CLI tích hợp MCP server để AI assistants (Cursor, Antigravity, JetBrains AI, VSCode) gọi trực tiếp CLI: sinh code, phân tích workspace, chạy build/test. Ví von: MCP server như cấp "thẻ ra vào công trường" cho AI — giờ nó không chỉ khuyên trên giấy mà tự tay sinh code, chạy build và đọc log.

## Điểm chính
- Lệnh chạy: `npx @angular/cli mcp`
- Options: `--read-only` (chỉ tools không sửa project), `--local-only` (không cần internet).

> **Tóm gọn 1 câu:** Một lệnh `npx @angular/cli mcp` là AI trong IDE của bạn gọi trực tiếp được Angular CLI — sinh code, chạy build, đọc docs.

## Ví dụ Code

### Cấu hình Antigravity
> 📄 **Code ví dụ:** [`examples/01-cau-hinh-antigravity.json`](examples/01-cau-hinh-antigravity.json)

### Tools mặc định (v22)
| Tool | Mô tả |
|---|---|
| `ai_tutor` | Mở AI tutor tương tác |
| `devserver.start/stop/wait_for_build` | Chạy `ng serve` nền, đọc build logs |
| `get_best_practices` | Lấy Best Practices đúng version (standalone, typed forms...) |
| `list_projects` | Liệt kê apps/libs từ `angular.json` |
| `onpush_zoneless_migration` | Lập plan migrate sang `OnPush`/zoneless từng bước |
| `run_target` | Chạy `build/test/lint/e2e/deploy` |
| `search_documentation` | Tìm docs https://angular.dev |

> **Cách đọc bảng này:** mỗi dòng là một "đôi tay" AI được cấp; đọc cột Mô tả để biết tool làm gì — nhóm hay dùng nhất là `list_projects` (nhìn tổng thể) + `run_target` (chạy và kiểm chứng) + `get_best_practices` (hỏi chuẩn).

### Workflow mẫu — migrate OnPush/zoneless
```text
1. list_projects → tìm components
2. ng generate signal migrations (inputs/queries)
3. onpush_zoneless_migration <path> → apply 1 change
4. run_target test → verify
5. lặp lại tới khi xong
```

> **Tóm gọn 1 câu:** Workflow migrate chuẩn: AI tự liệt kê, migrate từng bước nhỏ và chạy test kiểm chứng sau mỗi bước — như mổ ruột xong một khâu là khâu.

## Tham khảo
- [Angular CLI MCP Server setup](https://angular.dev/ai/mcp)
