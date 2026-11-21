# CSP (Content Security Policy) và CORS cho Angular

> Nguồn: https://angular.dev/best-practices/security — https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy

## Content Security Policy (CSP)

Mục này nói về CSP — lớp "hàng rào" đầu tiên của app trước code độc. Đọc để hiểu vì sao kể cả khi kẻ xấu nhúng được script vào trang, trình duyệt vẫn không chạy nó.

CSP là một **HTTP response header** (hoặc thẻ `<meta>`) ra lệnh cho trình duyệt: script/style/ảnh/frame chỉ được tải từ những nguồn được liệt kê. Hãy hình dung CSP như bảo vệ đứng cổng tòa nhà: ai không có tên trong danh sách khách mời thì cự tuyệt ngay tại cửa, mặc kệ người đó ăn mặc thế nào. Đây là lớp phòng thủ hiệu quả nhất chống XSS — kể cả khi kẻ tấn công nhúng được `<script>` vào DOM, trình duyệt vẫn không chạy nó.

### CSP cơ bản cho app Angular

> 📄 **Code ví dụ:** [`examples/01-csp-co-ban-cho-app-angular.http`](examples/01-csp-co-ban-cho-app-angular.http)

Giải thích từng chỉ thị quan trọng:

| Chỉ thị | Ý nghĩa |
|---|---|
| `default-src 'self'` | Mặc định chỉ cho phép nguồn cùng origin |
| `script-src 'self'` | JS chỉ được tải từ chính app — **không** có `'unsafe-inline'`, không `eval` |
| `style-src` | CSS; Angular CLI có thể sinh style inline lúc bootstrap, thường cần `'unsafe-inline'` hoặc nonce |
| `connect-src` | các domain API được phép gọi (fetch/XHR/WebSocket) |
| `frame-ancestors 'none'` | chống clickjacking — không cho app bị nhúng vào iframe |
| `object-src 'none'` | chặn `<object>/<embed>` (vector cài Flash/plugin cũ) |

> **Cách đọc bảng này:** mỗi dòng là một chỉ thị trong header CSP; cột Chỉ thị là cú pháp, cột Ý nghĩa cho biết nó "khóa cửa" nào. Hai dòng đáng nhớ nhất: `script-src 'self'` (không cho script lạ chạy) và `frame-ancestors 'none'` (chống bị nhúng vào iframe).

### CSP với Vite dev server

Trong môi trường dev, Vite inject script qua `eval` và WebSocket HMR, nên CSP chặt sẽ phá dev server. Thông thường:

- **Dev**: không set CSP (hoặc chỉ set CSP report-only).
- **Production**: set CSP bằng header từ server/CDN/reverse proxy (nginx, Cloudflare, Netlify headers...).

### Chế độ report-only để thử nghiệm

> 📄 **Code ví dụ:** [`examples/02-che-o-report-only-e-thu-nghiem.http`](examples/02-che-o-report-only-e-thu-nghiem.http)

Trình duyệt chỉ **báo cáo** vi phạm chứ không chặn — dùng để phát hiện những nguồn bạn quên liệt kê trước khi bật chặn thật.

### CSP trong Angular 22

- Angular render style inline lúc runtime (khi client load chunk CSS) → có thể cần `'unsafe-inline'` cho `style-src`, hoặc dùng nonce nếu server của bạn hỗ trợ render header theo request.
- Tránh `eval`/`new Function` trong code và thư viện — với CSP `script-src 'self'` không có `'unsafe-eval'`, những đoạn này sẽ nổ.
- Cân nhắc thêm header bổ trợ: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`.

> 📄 **Code ví dụ:** [`examples/03-csp-trong-angular-22.nginx.conf`](examples/03-csp-trong-angular-22.nginx.conf)

> 📄 **Code ví dụ:** [`examples/04-csp-trong-angular-22.json`](examples/04-csp-trong-angular-22.json)

> **Tóm gọn 1 câu:** CSP là danh sách khách mời của trình duyệt — chỉ nguồn được liệt kê mới được nạp script/style, nên XSS dù lọt vào cũng không chạy được.

## CORS (Cross-Origin Resource Sharing)

Mục này nói về CORS — thủ phạm quen thuộc sau dòng đỏ "blocked by CORS policy" trên console. Đọc để biết nó nằm ở server hay client, và sửa đúng chỗ thay vì mò mẫm.

CORS là cơ chế **server** cho phép browser gọi API từ origin khác. Ví von: CORS như hải quan của server — không có giấy thông hành (header phù hợp) thì browser chặn response ngay tại cửa, không cho đọc. Browser tự chặn response nếu thiếu header phù hợp — Angular không thể "tắt" CORS từ phía client, và đây là việc đúng đắn: CORS là chính sách của server, không phải của app.

### Chuỗi handshake

1. Với request "không đơn giản" (PUT/DELETE, header tùy chỉnh, content-type JSON...), browser gửi trước một **preflight OPTIONS**.
2. Server phải trả lời `Access-Control-Allow-Origin` (và `Access-Control-Allow-Methods`, `-Headers`, `-Credentials` nếu cần).
3. Request thật chỉ được thực thi khi preflight thành công.

### Lỗi phổ biến trên console

```text
Access to XMLHttpRequest at 'https://api.example.com' from origin 'http://localhost:4200'
has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present...
```

Cách xử lý **đúng** là sửa ở server:

> 📄 **Code ví dụ:** [`examples/05-loi-pho-bien-tren-console.ts`](examples/05-loi-pho-bien-tren-console.ts)

### Dev proxy — cách xử lý ở phía Angular

Không bắt server production đích nào cấu hình CORS cho `localhost`. Dùng proxy của Angular CLI để browser tưởng request là same-origin:

> 📄 **Code ví dụ:** [`examples/06-dev-proxy-cach-xu-ly-o-phia-angular.json`](examples/06-dev-proxy-cach-xu-ly-o-phia-angular.json)

> 📄 **Code ví dụ:** [`examples/07-dev-proxy-cach-xu-ly-o-phia-angular.sh`](examples/07-dev-proxy-cach-xu-ly-o-phia-angular.sh)

> 📄 **Code ví dụ:** [`examples/08-dev-proxy-cach-xu-ly-o-phia-angular.json`](examples/08-dev-proxy-cach-xu-ly-o-phia-angular.json)

> Với proxy này, code Angular chỉ gọi `/api/users` — same-origin, không preflight, không lộ domain API thật. Khi lên production, reverse proxy (nginx) làm vai trò tương tự.

> **Tóm gọn 1 câu:** CORS là chính sách của server mà client không "tắt" được — ở dev dùng proxy của CLI để biến request thành same-origin, ở production để reverse proxy lo.

## Mối quan hệ CSP ↔ CORS ↔ CSRF

Mục này nói về ba chữ viết tắt hay bị nhầm là một. Đọc để biết từng kỹ thuật chống gì và cấu hình ở đâu — nhớ kỹ sẽ đỡ sửa lẫn lộn về sau.

| Kỹ thuật | Chống gì | Nơi cấu hình |
|---|---|---|
| CSP | XSS (chặn script lạ), clickjacking | Header/meta của **trang** |
| CORS | Đọc response từ origin khác (chống đọc dữ liệu, không chống "mượn tay") | **Server API** |
| CSRF token | Làm giả request với cookie xác thực | Server + HttpClient |

> CORS **không** chống CSRF: request vẫn được gửi đi đầy đủ, chỉ là response bị chặn đọc. Muốn chống CSRF thì xem bài [24-csrf-protection](../24-csrf-protection/README.md).

> **Tóm gọn 1 câu:** Ba lớp giáp khác nhau chứ không thay thế nhau: CSP chặn script lạ trên trang, CORS chặn đọc response chéo origin, CSRF token chặn request giả mạo — đi cùng nhau mới đủ.

## Checklist

- [ ] Production set CSP bằng HTTP header (không chỉ meta tag).
- [ ] `script-src` không có `'unsafe-inline'`/`'unsafe-eval'`.
- [ ] `frame-ancestors 'none'` để chống clickjacking.
- [ ] CORS ở server: whitelist origin cụ thể, không dùng `*` kèm credentials.
- [ ] Dev dùng `proxy.conf.json` thay vì mở CORS cho localhost.

## Tham khảo

- [MDN — Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)
- [MDN — CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
- [Angular — Security](https://angular.dev/best-practices/security)
- [OWASP Content Security Policy Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html)
