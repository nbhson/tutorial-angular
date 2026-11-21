# Chống CSRF (Cross-Site Request Forgery) trong Angular

> Nguồn: https://angular.dev/best-practices/security#csrf — https://developer.mozilla.org/en-US/docs/Web/Security/CSRF

## CSRF là gì?

Mục này giải thích "kẻ thù" trước khi bàn vũ khí. Đọc để hiểu bản chất CSRF: kẻ tấn công không đọc trộm gì cả, chỉ "mượn tay" trình duyệt của bạn.

CSRF là tấn công khai thác việc **trình duyệt tự động gửi kèm cookie** trong mọi request đến một domain. Giả sử:

1. Bạn đã đăng nhập `bank.example`, session cookie đã lưu trong trình duyệt.
2. Bạn truy cập một site độc hại, site này có form tự submit về `bank.example/transfer`.
3. Trình duyệt gửi request kèm **cookie đăng nhập hợp lệ** → server tưởng là bạn và thực hiện chuyển tiền.

> Kẻ tấn công không đọc được response (Same-Origin Policy chặn), nhưng đã khiến hành động được thực thi với danh nghĩa của bạn. Đây là điểm mấu chốt: CSRF không cần đọc dữ liệu, chỉ cần "mượn tay" trình duyệt.

> **Tóm gọn 1 câu:** CSRF là kẻ "mượn tay" trình duyệt của bạn: nhờ cookie tự gửi kèm, nó ra lệnh cho server như chính chủ mà không cần đọc được bất cứ dữ liệu nào.

### Điều kiện để CSRF xảy ra

Mục này liệt kê "ba mảnh ghép" tạo nên một lỗ hổng CSRF. Đọc để biết phải phá mảnh nào là chặn được tấn công.

- Server xác thực bằng **cookie** (session cookie, JWT trong cookie...).
- Cookie được gửi tự động (không có SameSite chặt, hoặc request từ cùng site).
- Hành động quan trọng được thực hiện bằng request đơn giản (POST/GET thay đổi state) **mà không yêu cầu gì chỉ có trang thật mới biết**.

> **Tóm gọn 1 câu:** Ba mảnh ghép CSRF: xác thực bằng cookie, cookie tự gửi kèm, và hành động nhạy cảm không cần "bằng chứng chỉ trang thật mới có".

## Cơ chế phòng chống

Mục này giới thiệu ba lớp phòng thủ, từ chuẩn kỹ thuật của Angular đến lớp cuối cùng không kỹ thuật nào thay thế được. Đọc để biết mỗi lớp chặn ở mảnh ghép nào.

### 1. Double-submit cookie (cách Angular làm mặc định)

Server set một cookie ngẫu nhiên **không** phải cookie đăng nhập, ví dụ `XSRF-TOKEN`. Client đọc giá trị cookie đó và gửi lại trong header `X-XSRF-TOKEN`. Server so sánh hai giá trị. Ví von: giống con tem chống giả — tem in sẵn trên giấy (cookie) mà kẻ gian không đọc được và không in nổi bản sao (vì Same-Origin Policy), nên hàng "đưa tem lên đúng" mới được coi là chính chủ:

- Hacker ở domain khác **không thể đọc cookie** của `bank.example` (Same-Origin Policy), cũng không thể **đặt** cookie cho domain đó → không làm giả được header này.

> **Tóm gọn 1 câu:** Double-submit cookie là "tem chống giả": client phải đưa lại đúng giá trị token đọc từ cookie lên header — hacker ở domain khác không đọc được tem nên không làm giả nổi.

### 2. SameSite cookie

Server set `SameSite=Lax` (mặc định của các trình duyệt hiện đại) hoặc `SameSite=Strict`: cookie không được gửi kèm trong cross-site request. Đây là lớp phòng thủ mạnh nhất hiện nay, nhưng vẫn nên kết hợp token vì có browser cũ và các cạnh biên (subdomain).

### 3. Yêu cầu xác thực lại cho hành động nhạy cảm

Với thao tác tiền/tài khoản: yêu cầu nhập lại mật khẩu/OTP. Không kỹ thuật nào thay thế được lớp này.

> **Tóm gọn 1 câu:** Cả ba lớp phòng chồng lên nhau: tem token (Angular mặc định), SameSite chặn cross-site, và OTP/mật khẩu cho thao tác tiền — lớp sau không thay thế được lớp trước.

## Angular có sẵn chống CSRF

Mục này là tin vui: Angular đã lắp sẵn "tem kiểm tra" vào HttpClient. Đọc để biết cơ chế chạy tự động ra sao và khi nào cần cấu hình thêm.

`HttpClient` đọc cookie `XSRF-TOKEN` và tự gửi header `X-XSRF-TOKEN` cho **mọi** request ra cùng origin. Bạn gần như không cần code gì:

> 📄 **Code ví dụ:** [`examples/01-angular-co-san-chong-csrf.ts`](examples/01-angular-co-san-chong-csrf.ts)

| Mặc định | Giá trị |
|---|---|
| Cookie server set | `XSRF-TOKEN` |
| Header client gửi | `X-XSRF-TOKEN` |
| Request được áp dụng | cùng origin (`GET/HEAD` bị loại trừ một phần) |

> **Cách đọc bảng này:** ba dòng là ba "thông số mặc định" của cơ chế CSRF trong Angular — tên cookie server set, tên header client gửi lại, và phạm vi request được áp dụng; đổi tên muốn thì cấu hình lại ở bước dưới.

> **Lưu ý**: cơ chế này chỉ hoạt động khi server **đã set cookie `XSRF-TOKEN`**. Angular không tự sinh token — server mới là bên sinh và kiểm tra. Nếu server không set, bạn cần bật ở server (Spring Security, ASP.NET Antiforgery, Express `csurf`/tự triển khai...).

> **Tóm gọn 1 câu:** Angular lo nửa Client (đọc cookie, gửi header tự động), nhưng nửa "in tem" — sinh và kiểm tra token — vẫn là việc của server.

## Ví dụ đầy đủ (Express làm server)

Mục này ghép hai nửa lại: code Angular và code Express cùng lúc. Đọc để thấy luồng token đi vòng một lượt giữa hai bên như thế nào.

> 📄 **Code ví dụ:** [`examples/02-vi-du-ay-u-express-lam-server.ts`](examples/02-vi-du-ay-u-express-lam-server.ts)

> 📄 **Code ví dụ:** [`examples/03-vi-du-ay-u-express-lam-server.ts`](examples/03-vi-du-ay-u-express-lam-server.ts)

## Các lỗi thường gặp

Mục này là "hố đen" khiến cơ chế CSRF có mà như không. Đọc để rà lại app của bạn có mắc dòng nào không.

- **Cookie `httpOnly` cho XSRF token**: client JavaScript không đọc được → không gửi lại được header. Token CSRF phải đọc được từ JS (không phải secret, chỉ là giá trị so khớp).
- **Quên SameSite khi set session cookie**: mở đường tấn công ngay cả khi đã có token.
- **Chỉ chống CSRF ở một số route**: mọi endpoint thay đổi state đều phải kiểm tra.
- **CORS lỏng lẻo (`Access-Control-Allow-Origin: *` với credentials)**: kết hợp cookie xác thực thì vô hiệu hóa mọi lớp phòng còn lại.
- **GET làm thay đổi state**: nhiều hệ thống lọc CSRF bỏ qua GET → tuyệt đối không dùng GET để đổi dữ liệu.

> **Tóm gọn 1 câu:** Lỗi CSRF thường không ở cơ chế mà ở cấu hình lệch: token bị `httpOnly`, quên SameSite, bỏ sót route, CORS lỏng, và GET đổi state.

## Checklist

Mục này là danh sách "soi trước khi ra mắt" — đủ các dòng dưới là lớp CSRF của bạn kín kẽ cơ bản.

- [ ] Server set cookie `XSRF-TOKEN` (`SameSite=Lax`, `Secure`).
- [ ] `provideHttpClient(withXsrfConfiguration(...))` nếu đổi tên mặc định.
- [ ] Server so khớp cookie ↔ header trên mọi request đổi state.
- [ ] Cookie xác thực `SameSite=Lax`/`Strict`, `HttpOnly`, `Secure`.
- [ ] Hành động nhạy cảm yêu cầu xác thực lại (OTP/mật khẩu).

> **Tóm gọn 1 câu:** Tem đúng tên, SameSite chặt, so khớp mọi route đổi state, cookie xác thực khóa kỹ, và OTP cho thao tác tiền — đủ năm dòng là kín cửa CSRF.

## Tham khảo

- [Angular — Security: CSRF](https://angular.dev/best-practices/security#csrf)
- [MDN — Cross-Site Request Forgery](https://developer.mozilla.org/en-US/docs/Web/Security/CSRF)
- [OWASP CSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)
