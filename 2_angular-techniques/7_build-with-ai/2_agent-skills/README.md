# Agent Skills (New)

> Nguồn: https://angular.dev/ai/agent-skills

## Tổng quan
Agent Skills là instructions chuyên biệt cho AI agents (Gemini CLI, Antigravity...). Angular team maintain 2 skills chính thức, update theo từng release. Ví von: skill giống "chứng chỉ chuyên môn" đeo lên người agent — cài skill nào thì agent có đúng chuyên môn đó, và Angular lo cập nhật chứng chỉ theo từng release giúp bạn.

## Điểm chính
| Skill | Dùng khi nào |
|---|---|
| `angular-developer` | Sinh code, hỏi best practices: signals, `linkedSignal`, `resource`, forms, DI, routing, SSR, ARIA, animations, testing, CLI |
| `angular-new-app` | Scaffold app mới bằng Angular CLI đúng cấu trúc modern |

> **Cách đọc bảng này:** hai dòng là hai "chứng chỉ" — chọn theo việc bạn cần agent làm: viết code/hỏi kiến thức thì dùng `angular-developer`, dựng app từ đầu thì dùng `angular-new-app`.

> **Tóm gọn 1 câu:** Cài skill chính thức của Angular cho agent — `angular-developer` để code, `angular-new-app` để scaffold — và Angular team lo cập nhật theo release.

## Ví dụ Code
> 📄 **Code ví dụ:** [`examples/01-vi-du-code.sh`](examples/01-vi-du-code.sh)

> 📄 **Code ví dụ:** [`examples/02-vi-du-code.sh`](examples/02-vi-du-code.sh)

## Kết hợp với MCP Server
Skills = hướng dẫn (guidelines), MCP Server = tay chân (build/test/dev-server). Ví von: skill là bằng lái, MCP là đôi tay — host hỗ trợ cả hai (ví dụ Antigravity) thì agent vừa biết đường vừa tự lái được.

> **Tóm gọn 1 câu:** Skill cho agent "biết đường", MCP Server cho agent "tự làm được" — dùng cặp đôi này là mạnh nhất.

## Tham khảo
- [Agent Skills](https://angular.dev/ai/agent-skills)
- [angular/skills repo](https://github.com/angular/skills)
