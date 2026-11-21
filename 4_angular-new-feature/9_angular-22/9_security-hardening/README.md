# Siết Chặt Bảo Mật (Security Hardening)

## Tổng quan

Mục này nói về các vá lỗi bảo mật thật của Angular 22 ở tầng sanitization, SSR và cache. Đọc để biết v22 siết gì (và đính chính luôn những gì không phải thay đổi).

Angular 22 không thêm cảnh báo dev mới cho `DomSanitizer.bypassSecurityTrust*` — nội dung cũ về "dev warning khi bypass" là **chưa verify, đã xóa**. Những thay đổi bảo mật thật trong changelog v22 đều nằm ở tầng sanitization schema, SVG, SSR/SSRF và transfer-cache. Ví von: đợt này Angular không sơn lại cửa mà đi khóa từng ổ khóa lỏng — từ thẻ SVG tới header proxy.

## Tính năng chính (theo changelog thật)

Mục này liệt kê 6 thay đổi bảo mật, mỗi dòng một khu vực. Đọc để biết SSR app và HTTP cache của bạn được bọc thêm lớp nào.

- **Sanitize `href`/`xlink:href` động trên SVG `<a>`**: `sanitize dynamic href and xlink:href bindings on SVG a elements`
- **Đồng bộ sanitization schema**: `synchronize core sanitization schema with compiler`, `support prefix-insensitive DOM schema lookups`, `normalize tag names with custom namespaces`, compile-time i18n attribute validation
- **Chặn SSRF backslash/protocol-relative URL (platform-server)**: `parseUrl`/`ServerPlatformLocation` không còn để `//evil.com` hay `/\evil.com` override hostname khi SSR
- **Chặn rò credentials qua lệch URL resolution (SSR)**: Sửa khác biệt `trim()` vs WHATWG URL (Unicode whitespace như `U+00A0`) khiến `relativeUrlsTransformerInterceptorFn` gửi nhầm `Authorization` ra origin attacker
- **Sửa transfer-cache cache-key ambiguity**: `HttpParams` lặp (`append('role','user').append('role','admin')` vs `set('role','user,admin')`) trước đây serialize trùng `role=user,admin` gây reuse nhầm response / state poisoning — nay tách key đúng
- **Validate chặt `Host`/`Forwarded` headers**: `Host`, `X-Forwarded-Host`, `Forwarded(host)`, `X-Forwarded-Port/Proto/Prefix` bị validate strict, mặc định strip proxy headers trừ khi bật `trustProxyHeaders`

## Ví dụ Code

### SVG `<a>` với `href` động — nay bị sanitize

> 📄 **Code ví dụ:** [`examples/01-svg-a-voi-href-ong-nay-bi-sanitize.ts`](examples/01-svg-a-voi-href-ong-nay-bi-sanitize.ts)

### SSR: Đừng truyền `req.url` thô vào render

> 📄 **Code ví dụ:** [`examples/02-ssr-ung-truyen-req-url-tho-vao-render.ts`](examples/02-ssr-ung-truyen-req-url-tho-vao-render.ts)

### Transfer-cache: Tránh reuse nhầm response

> 📄 **Code ví dụ:** [`examples/03-transfer-cache-tranh-reuse-nham-response.ts`](examples/03-transfer-cache-tranh-reuse-nham-response.ts)

### Validate URL trước khi gắn credentials (SSR)

> 📄 **Code ví dụ:** [`examples/04-validate-url-truoc-khi-gan-credentials-ssr.ts`](examples/04-validate-url-truoc-khi-gan-credentials-ssr.ts)

## Ma Trận Bảo Mật (v22)

| Khu vực | Thay đổi v22 |
|----------|-------------|
| SVG `<a>` `[href]`/`xlink:href` động | ✅ Sanitize như HTML `<a>` |
| Sanitization schema (core ↔ compiler) | ✅ Đồng bộ, lookup không phân biệt prefix/case, validate i18n attr lúc compile |
| SSR `parseUrl` backslash URL | ✅ Chặn `//evil.com`, `/\evil.com` override hostname |
| SSR URL resolution + credentials | ✅ Không còn trim lệch gây rò `Authorization` ra attacker origin |
| `HttpTransferCache` key | ✅ Phân biệt scalar-comma vs repeated-params |
| `Host`/`Forwarded` headers | ✅ Validate strict, strip mặc định trừ khi `trustProxyHeaders` |

> **Cách đọc bảng này:** mỗi dòng là một khu vực bị tấn công tiềm ẩn — cột Thay đổi v22 cho biết v22 khóa khu vực đó kiểu gì; app có SSR hoặc transfer cache nên đọc kỹ các hàng giữa.

> **Tóm gọn 1 câu:** V22 khóa loạt "ổ khóa lỏng": SVG href động được sanitize, SSR chặn URL lừa ký tự `\`, cache-key hết trùng lặp, header proxy bị strip theo mặc định.

## Tham khảo
- [Angular v22 changelog — sanitize dynamic href on SVG a, synchronize sanitization schema, prefix-insensitive lookups](https://github.com/angular/angular/releases/tag/v22.0.0)
- [GHSA SSRF via backslash URLs (platform-server)](https://github.com/angular/angular/security/advisories/GHSA-45q2-gjvg-7973)
- [GHSA SSRF + credential disclosure via URL resolution discrepancy](https://github.com/angular/angular/security/advisories/GHSA-f6mr-pjwc-34m4)
- [GHSA HttpTransferCache cache-key ambiguity](https://github.com/angular/angular/security/advisories/GHSA-jhpw-976m-542j)
