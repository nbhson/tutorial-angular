# Siết Chặt Bảo Mật (Security Hardening)

## Mục này là gì?

Mục này điểm danh các thay đổi bảo mật **thật** của quanh v22 ở tầng sanitization, SSR và transfer-cache, kèm số phiên bản chính xác. Đọc để biết bản nào vá gì — và đính chính luôn những gì không phải thay đổi.

V22 không thêm cảnh báo dev mới cho `DomSanitizer.bypassSecurityTrust*` — nội dung kiểu "dev warning khi bypass" là **không tìm thấy trong changelog, đã gỡ khỏi bài này**. Các hardening thật nằm ở: schema sanitization đồng bộ core ↔ compiler, SVG, SSR URL handling, và HttpTransferCache — rải trên v22.0.0 cộng các bản patch 22.0.1/22.0.2/22.1.0/22.1.4. Ví von: đợt này Angular không sơn lại cửa mà đi khóa từng ổ khóa lỏng — từ thẻ SVG tới cache SSR.

> **Tóm gọn 1 câu:** Hardening của "Angular 22" thực chất là một chuỗi vá bảo mật từ 22.0.0 đến 22.1.4 — nâng bản patch mới nhất mới ăn đủ.

## Vấn đề giải quyết

Mục này gom các lỗ hổng đã được bịt — đây là lý do bạn nên đọc mục này trước khi delay upgrade.

Ba advisory GitHub công bố quanh thời điểm v22 (đã verify trên security tab của angular/angular):

| Advisory | CVE | Lỗ hổng | Bản vá |
|---|---|---|---|
| [GHSA-45q2-gjvg-7973](https://github.com/angular/angular/security/advisories/GHSA-45q2-gjvg-7973) | CVE-2026-41423 | **SSRF qua URL backslash/protocol-relative** trong `@angular/platform-server`: request `//evil.com/` hoặc `/\evil.com/` làm HttpClient relative + PlatformLocation trỏ nhầm origin khi render | 22.0.0 (có từ 22.0.0-next.8), 21.2.9, 20.3.19, 19.2.21 |
| [GHSA-f6mr-pjwc-34m4](https://github.com/angular/angular/security/advisories/GHSA-f6mr-pjwc-34m4) | CVE-2026-88056 | **SSRF + rò credentials** do lệch giữa `new URL()` (WHATWG) và URL resolution của Angular SSR: leading Unicode whitespace (`U+00A0`) qua mặt same-origin check | **22.1.4** (22.0.x và ≥22.1.0 <22.1.4 đều nhiễm), 21.2.22, 20.3.30 |
| [GHSA-jhpw-976m-542j](https://github.com/angular/angular/security/advisories/GHSA-jhpw-976m-542j) | CVE-2026-68945 | **Cache-Key ambiguity trong HttpTransferCache**: params lặp serialize trùng nhau → reuse nhầm response giữa hai request khác ngữ nghĩa → state poisoning khi hydration | 22.0.1/22.0.2 (thêm 22.0.8 siết tiếp "prevent transfer cache key collisions") |

> **Cách đọc bảng này:** đọc từ phải sang trái trước — cột "Bản vá" nói bạn cần nâng tối thiểu bản nào; cột giữa mô tả kịch bản tấn công để biết app mình có nằm trong phạm vi không.

> **Tóm gọn 1 câu:** Nếu app bạn có SSR hoặc dùng transfer cache: tối thiểu phải lên **22.1.4** (hoặc 21.2.22/20.3.30) mới kín cả ba advisory.

## Những gì thay đổi (theo changelog thật)

| Khu vực | Thay đổi | Version |
|---|---|---|
| SVG `<a>` | `sanitize dynamic href and xlink:href bindings on SVG a elements` (#68868) — `[href]` động trên SVG giờ bị soi như HTML `<a>` | v22.0.0 |
| Sanitization schema | `synchronize core sanitization schema with compiler`, `support prefix-insensitive DOM schema lookups and compile-time i18n attribute validation`, `normalize tag names with custom namespaces` (#68868) | v22.0.0 |
| SSR URL | `prevent SSRF bypasses via backslash URLs` trong platform-server | v22.0.0 |
| Transfer cache | `use cryptographically secure SHA-256 for transfer cache key generation` (22.0.1), `skip transfer cache for fetch credentialed requests` / `distinguish repeated transfer cache params` (22.0.2), `prevent transfer cache key collisions` (22.0.8) | v22.0.x patches |
| URL resolution | `avoid stripping unicode whitespace during url resolution` — sửa đúng gốc CVE-2026-88056 | **v22.1.4** |
| Host bindings | `account for namespaces in host binding sanitization` + `sanitize host bindings on concrete hosts` (#69558) — namespace không còn là chỗ trốn của `href`/`xlink:href` | v22.1.0 |
| HTTP/SSR khác | `skip transfer cache for uncacheable HTTP traffic` (#69017), `enable xsrf for root-provided HttpClient`, `add options to allow caching of credentialed and non-cacheable HTTP requests` | v22.1.0 |
| SSR location | `harden platform location origin validation during SSR` (#69184) | v22.2.0 |

> **Cách đọc bảng này:** lọc theo cột Version — "22.0" có ngay khi lên major, các ô patch (22.0.1, 22.1.0, 22.1.4…) đòi nâng bản nhỏ tương ứng.

> ⚠️ **Đính chính:** bản README cũ ghi "validate `Host`/`X-Forwarded-*`, mặc định strip proxy headers trừ khi bật `trustProxyHeaders`". Tìm trong CHANGELOG và docs chính thức của cả 22.0–22.3 **không thấy** tính năng/cờ tên `trustProxyHeaders` — đã gỡ yêu cầu này khỏi tài liệu, không nên dựa vào nó khi viết code.

> **Tóm gọn 1 câu:** Các mũi siết thật của v22: SVG href được sanitize, schema core↔compiler khớp nhau, transfer cache đổi cách tạo key, và namespace/host-binding hết là kẽ hở.

## Cú pháp / code thiệt hại

Mục này trích code thật từ `examples/` của demo — mỗi file là một kịch bản trước-và-sau.

### SVG `<a>` với `href` động — nay bị sanitize

> 📄 **Code ví dụ:** [`examples/01-svg-a-voi-href-ong-nay-bi-sanitize.ts`](examples/01-svg-a-voi-href-ong-nay-bi-sanitize.ts)

- `<a [href]="externalUrl()" [attr.xlink:href]="externalUrl()">` bên trong `<svg>` — từ v22 được sanitize như HTML `<a>` thường.

Hệ quả: URL không nằm trong allow-list protocol (vd. `javascript:` từ dữ liệu user) sẽ bị vô hiệu — nếu trước đây bạn "lợi dụng" kẽ hở này, code đó chết từ v22.

### SSR: đừng truyền `req.url` thô vào render

> 📄 **Code ví dụ:** [`examples/02-ssr-ung-truyen-req-url-tho-vao-render.ts`](examples/02-ssr-ung-truyen-req-url-tho-vao-render.ts)

- Pattern middleware: sanitize `req.url` bằng `url.replace(/^[/\\]+/, '')` nếu bắt đầu bằng `//`, `/\` hoặc `\` trước khi truyền vào `renderApplication({ url })`.

Dù framework đã vá, middleware vẫn nên sanitize leading slashes — defense in depth.

### Transfer-cache: tránh reuse nhầm response

> 📄 **Code ví dụ:** [`examples/03-transfer-cache-tranh-reuse-nham-response.ts`](examples/03-transfer-cache-tranh-reuse-nham-response.ts)

- Hai request từng serialize trùng key `role=user,admin` (`set('role','user,admin')` vs `append` hai lần) — v22 đã tách dòng; endpoint nhạy cảm có thể `transferCache: false`.

### Validate URL trước khi gắn credentials (SSR)

> 📄 **Code ví dụ:** [`examples/04-validate-url-truoc-khi-gan-credentials-ssr.ts`](examples/04-validate-url-truoc-khi-gan-credentials-ssr.ts)

- Check `new URL(input, trustedOrigin).origin` bị qua mặt bởi leading Unicode whitespace (U+00A0) — phải strip whitespace + validate trước khi clone header `Authorization`.

> **Tóm gọn 1 câu:** Bốn demo = bốn bài học: SVG href hết cửa tự do, req.url phải qua lọc, endpoint nhạy cảm thì `transferCache: false`, và validate origin theo đúng nghĩa WHATWG.

## Flow một request SSR độc hại

Mục này lần theo đường đi của payload `//evil.com/` — đọc để hiểu vì sao bản vá phải đụng tới ba tầng.

- Năm chặng: attacker gửi `//evil.com/` → web server truyền thẳng `req.url` vào `renderApplication` → `PlatformServerLocation` parse ra hostname `evil.com` → app SSR gọi API relative bị giải thành `//evil.com/api`, server tự gọi attacker (SSRF, có thể kèm header nội bộ) → bản vá 22.0.x chặn backslash/protocol-relative, 22.1.4 sửa unicode-whitespace; middleware tự strip leading slash vẫn là lớp cuối.

> 📄 **Kịch bản:** [`examples/05-kich-ban-ssrf-request-doc-hai.txt`](examples/05-kich-ban-ssrf-request-doc-hai.txt)

> **Tóm gọn 1 câu:** Lỗ hổng sống ở điểm nối giữa Express `req.url` và cách Angular giải relative URL — vá cả parser lẫn cách trim, và middleware của bạn vẫn là lớp cuối.

## Khi nào phải quan tâm?

Mục này phân loại theo kiến trúc app — vì các lỗ hổng này chỉ liên quan tới SSR/cache. Đọc để biết mức khẩn cấp của việc nâng bản.

**Quan tâm ngay nếu app của bạn:**
- Chạy SSR/`@angular/platform-server` (cả two-way hydration) → 2 advisory SSRF nhắm thẳng vào đây
- Dùng `provideClientHydration()` + transfer cache cho API có dữ liệu theo-user → cache-key ambiguity
- Render SVG từ dữ liệu user với `href` động → hành vi sanitize mới có thể làm link "biến mất"

**Ít liên quan nếu:** app pure CSR, không transfer cache, SVG tĩnh.

> Lưu ý version: nâng tối thiểu **22.1.4** để kín cả ba advisory (hoặc backport: 21.2.22, 20.3.30; 19.x EOL-LTS không được vá).

> **Tóm gọn 1 câu:** SSR + transfer-cache là hai từ khóa quyết định mức khẩn cấp; pure-CSR app thì chỉ cần chú ý SVG sanitize.

## Reference

- [Angular v22.0.0 changelog](https://github.com/angular/angular/releases/tag/v22.0.0) · [v22.1.0](https://github.com/angular/angular/releases/tag/v22.1.0)
- [GHSA-45q2-gjvg-7973 — SSRF via backslash URLs (platform-server)](https://github.com/angular/angular/security/advisories/GHSA-45q2-gjvg-7973)
- [GHSA-f6mr-pjwc-34m4 — SSRF + credential disclosure via URL resolution discrepancy](https://github.com/angular/angular/security/advisories/GHSA-f6mr-pjwc-34m4)
- [GHSA-jhpw-976m-542j — HttpTransferCache cache-key ambiguity](https://github.com/angular/angular/security/advisories/GHSA-jhpw-976m-542j)
- [Security guide](https://angular.dev/best-practices/security)
