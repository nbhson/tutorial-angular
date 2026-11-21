# Security & Configuration — Tổng quan

Bảo mật và cấu hình cho ứng dụng Angular v22. Bảo mật frontend luôn đi kèm backend — Angular chỉ là lớp đầu tiên.

Mục này là bản đồ của cả folder: đọc để chọn đúng bài cần học theo chủ đề, thay vì lần theo số thứ tự.

| # | Folder | Chủ đề |
|---|---|---|
| 17 | [17-angular-secure-configuration/](17-angular-secure-configuration/README.md) | Cấu hình bảo mật (demo fix lỗi config) |
| 24 | [24-csrf-protection/](24-csrf-protection/README.md) | Chống CSRF: XSRF token tự động của HttpClient |
| 25 | [25-csp-cors/](25-csp-cors/README.md) | CSP (Content Security Policy) và CORS |
| 26 | [26-xss-sanitization/](26-xss-sanitization/README.md) | XSS & sanitization: `DomSanitizer`, `innerHTML` |
| 27 | [27-secrets-management/](27-secrets-management/README.md) | Quản lý secrets: không nhúng key vào bundle |

> **Cách đọc bảng này:** cột # trùng tên folder (giữ số bài gốc), cột Folder là link tới bài chi tiết, cột Chủ đề cho biết bài đó giải quyết vấn đề gì — chọn theo vấn đề bạn đang gặp, không cần đọc tuần tự.

## Nguyên tắc vàng

Bốn nguyên tắc dưới đây là "luật cơ bản" của bảo mật frontend — mọi bài trong folder này đều quay về đây. Ví von: coi chúng như 4 phép tính cơ bản, mọi bài toán phức tạp đều quy về đó.

1. **Tin tưởng mỗi khi render** — Angular tự escape; chỉ `bypassSecurityTrust*` khi thật sự hiểu rủi ro.
2. **Secrets không bao giờ nằm trong frontend** — mọi API key đều đọc được trong `main.js`.
3. **Defense in depth** — CSRF/CSP/cookie httpOnly là việc của server; Angular chỉ cấu hình phần client.
4. **Cập nhật dependency** — chạy `ng update` và audit định kỳ (`npm audit`).

> **Tóm gọn 1 câu:** Bảo mật là việc của cặp đôi frontend–backend: Angular tự vệ ở lớp render, còn secret, CSRF, CSP là vai của server — và đừng quên cập nhật dependency.

## Tham khảo

- [Security — angular.dev](https://angular.dev/best-practices/security)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
