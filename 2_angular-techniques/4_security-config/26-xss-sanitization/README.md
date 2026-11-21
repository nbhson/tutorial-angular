# XSS và Sanitization trong Angular

> Nguồn: https://angular.dev/best-practices/security#xss — https://angular.dev/api/platform-browser/DomSanitizer

## XSS là gì?

Mục này nói về kẻ thù số một của frontend: XSS. Đọc để hiểu nó hoạt động thế nào, thì bạn mới hiểu vì sao Angular mặc định nghi ngờ mọi dữ liệu binding.

Cross-Site Scripting (XSS) xảy ra khi bạn **đưa dữ liệu không tin cậy vào DOM** và trình duyệt thực thi nó như code. Ví von: giống như bạn in mọi lời nhắn khách gửi lên tấm bảng vàng giữa sảnh, không đọc thử nội dung — có người nhắn "hãy chuyển hết tiền phòng quỹ vào tài khoản tôi" thì cả tòa nhà tin theo.

> 📄 **Code ví dụ:** [`examples/01-xss-la-gi.html`](examples/01-xss-la-gi.html)

Nếu `userComment` chưa được làm sạch, script của kẻ tấn công chạy với danh nghĩa domain của bạn: đánh cắp session, đọc localStorage, gửi request giả mạo... Ba dạng XSS kinh điển:

- **Stored**: payload lưu ở DB (comment, profile), render cho mọi người.
- **Reflected**: payload nằm trong URL/query, server/template trả lại.
- **DOM-based**: JS client tự chèn payload vào DOM.

> **Tóm gọn 1 câu:** XSS là lúc dữ liệu của người lạ được trình duyệt chạy như code của bạn — ba đường vào kinh điển: stored, reflected và DOM-based.

## Angular tự escape mặc định

Mục này nói về "vệ sĩ" sẵn có của Angular. Đọc để yên tâm: không bypass gì hết thì Angular đã rà từng dữ liệu vào cửa trước khi render.

Angular coi mọi dữ liệu binding là **không tin cậy** và làm sạch theo **ngữ cảnh (context)** trước khi render — giống nhân viên soi hành lý ở cổng: cùng một món đồ nhưng soi khác nhau tùy bạn vào sân khấu, sảnh chờ hay khu an ninh đặc biệt.

> 📄 **Code ví dụ:** [`examples/02-angular-tu-escape-mac-inh.ts`](examples/02-angular-tu-escape-mac-inh.ts)

Kết quả:

- `{{ userComment }}` hiển thị **văn bản** thô của tag, không render ảnh, không chạy `onerror`.
- `[innerHTML]` sanitize: tag `<img onerror>` bị loại/strip thuộc tính nguy hiểm, chỉ giữ tag được phép.
- `[href]` với `javascript:alert(1)` → Angular cảnh báo và render thành `unsafe:javascript:alert(1)`.

> Quan trọng: Angular **không cho phép** thẻ `<script>` đi qua `[innerHTML]` dù bạn dùng `bypassSecurityTrustHtml` — script trong innerHTML cũng không được thực thi theo chuẩn HTML, nhưng Angular vẫn chặn từ khâu sanitize.

> **Tóm gọn 1 câu:** Không can thiệp gì thì Angular tự escape/sanitize mọi binding theo đúng ngữ cảnh — interpolation, `innerHTML`, `href` mỗi cái một kiểu làm sạch.

## DomSanitizer — API chính

Mục này nói về "cánh cửa sau" của sanitization: DomSanitizer. Đọc để biết khi nào buộc phải bypass và cách bypass mà không tự bắn chân mình.

> 📄 **Code ví dụ:** [`examples/03-domsanitizer-api-chinh.ts`](examples/03-domsanitizer-api-chinh.ts)

> 📄 **Code ví dụ:** [`examples/04-domsanitizer-api-chinh.html`](examples/04-domsanitizer-api-chinh.html)

Các phương thức theo ngữ cảnh — **mỗi ngữ cảnh một phương thức, không dùng lẫn**:

| API | Ngữ cảnh | Rủi ro khi lạm dụng |
|---|---|---|
| `bypassSecurityTrustHtml` | `innerHTML` | Chèn `<img onerror>`, event handler |
| `bypassSecurityTrustStyle` | `[style]` | CSS exfiltration |
| `bypassSecurityTrustScript` | `<script>` | Thực thi JS tùy ý — gần như luôn cấm |
| `bypassSecurityTrustUrl` | `href`, `src` | `javascript:` URL |
| `bypassSecurityTrustResourceUrl` | `iframe`, `embed` | Tải code lạ vào iframe |

> **Cách đọc bảng này:** mỗi dòng một phương thức; cột Ngữ cảnh là nơi bạn được phép dùng nó, cột Rủi ro là chuyện xấu xảy ra nếu dùng sai ngữ cảnh (hoặc tin dữ liệu dỏm). Nguyên tắc đọc: tìm theo ngữ cảnh bạn cần — không dùng chéo.

Đúng như tên gọi: `bypass` = **bỏ qua** sanitization, rủi ro hoàn toàn thuộc về bạn. Ví von: bypass giống tự ý bỏ qua soi chiếu ở sân bay — có khi hợp lệ (đồ của chính bạn), nhưng nếu xui thì chính bạn gánh hết trách nhiệm. Nguyên tắc:

1. **Không dùng khi chưa cần**. Nếu chỉ hiển thị text — dùng interpolation.
2. **Tự whitelist** trước khi bypass: kiểm tra input khớp domain/format cho phép (như ví dụ YouTube ở trên).
3. **Cân nhắc render trong sandbox**: iframe khép kín, hoặc dùng thư viện sanitize chuẩn (DOMPurify) thay vì bypass.

> **Tóm gọn 1 câu:** DomSanitizer là cánh cửa "bypass có chủ đích" — mỗi ngữ cảnh một phương thức, luôn whitelist input trước khi mở cửa.

## Lỗi thường gặp

Mục này kể lại những vết xước thường gặp khi chơi với sanitization. Đọc để nhận ra lỗi của mình trước khi nó thành vụ việc.

### 1. Bypass quá tay để "cho chạy được"

> 📄 **Code ví dụ:** [`examples/05-1-bypass-qua-tay-e-cho-chay-uoc.ts`](examples/05-1-bypass-qua-tay-e-cho-chay-uoc.ts)

Dữ liệu từ chính server của bạn cũng có thể bị nhiễm XSS stored. Nếu buộc phải render HTML từ backend, sanitize lại phía client:

> 📄 **Code ví dụ:** [`examples/06-1-bypass-qua-tay-e-cho-chay-uoc.ts`](examples/06-1-bypass-qua-tay-e-cho-chay-uoc.ts)

### 2. Template không cho chuỗi động — và đừng cố "xạo" nó

> 📄 **Code ví dụ:** [`examples/07-2-template-khong-cho-chuoi-ong-va-ung.html`](examples/07-2-template-khong-cho-chuoi-ong-va-ung.html)

Đừng dùng `element.nativeElement.innerHTML = ...` trong code để "vòng qua" template — bạn vừa tự mở cửa XSS.

### 3. XSS không qua binding

- `routerLink` với URL lạ — kiểm tra dữ liệu route.
- Code tự render qua `Renderer2`/native API.
- Dependency frontend bị nhiễm (supply-chain) — `npm audit`, lock file, dùng `--ignore-scripts` cẩn trọng.

### 4. Quên rằng XSS server-side cũng liên quan Angular

Với SSR (`@angular/ssr`), dữ liệu render trước ở server — nếu bạn bypass sanitization, payload có thể nằm thẳng trong HTML đầu tiên gửi về browser. Đây là lý do càng phải tránh `bypassSecurityTrust*` khi bật SSR.

> **Tóm gọn 1 câu:** Đa số lỗ XSS tự đào: bypass quá tay, chui qua native API, hay quên rằng SSR đẩy payload thẳng vào HTML đầu tiên.

## Lưu ý version

- `sanitizer.sanitize(...)` với `SecurityContext` — API thấp, chỉ dùng khi viết thư viện; trong component nên dùng các phương thức `Safe*`.
- Từ Angular v16+ có **extended diagnostics** cảnh báo template không an toàn lúc compile; giữ `"typeCheckHostBindings"`/diagnostics bật trong `angular.json` để nhận cảnh báo sớm.

## Checklist

- [ ] Text hiển thị bằng `{{ }}`, không `[innerHTML]`.
- [ ] Mọi `bypassSecurityTrust*` đều đi kèm whitelist input.
- [ ] Không có `eval`/`new Function`/`innerHTML` trực tiếp trong code.
- [ ] `[href]`/`[src]` luôn là binding (không phải chuỗi động do người dùng kiểm soát).
- [ ] `npm audit` sạch, dependency được cập nhật định kỳ.

## Tham khảo

- [Angular — XSS Prevention](https://angular.dev/best-practices/security#xss)
- [DomSanitizer API](https://angular.dev/api/platform-browser/DomSanitizer)
- [OWASP XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [DOMPurify](https://github.com/cure53/DOMPurify)
