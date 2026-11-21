# Angular i18n (Internationalization)

> Nguồn: https://angular.dev/guide/i18n — repo trước đây chưa có tutorial riêng

## Tổng quan
Angular i18n xử lý dịch message + format số/ngày theo chuẩn ICU. Quy trình: đánh dấu text → extract → dịch → build theo locale. Ví von: i18n giống như chuẩn bị "bản dịch menu nhà hàng" — bạn đánh dấu món nào cần dịch (gắn `i18n`), gom hết ra một cuốn sổ (extract), thuê người dịch từng bản (messages.vi.xlf...), và in ra menu riêng cho từng quán chi nhánh (build theo locale).

> **Tóm gọn 1 câu:** i18n là quy trình 4 bước: đánh dấu text cần dịch, extract ra file XLIFF, dịch từng bản, rồi build riêng cho mỗi locale.

## Điểm chính
- Đánh dấu bằng thuộc tính `i18n` trong template, format ICU cho số nhiều/giới tính.
- `ng extract-i18n` sinh file `messages.xlf`; dịch ra `messages.vi.xlf`, `messages.fr.xlf`...
- Cấu hình `localize` + `i18n.locales` trong `angular.json`, build riêng từng locale.

> **Tóm gọn 1 câu:** Ba công đoạn chính: gắn `i18n` trong template, chạy `ng extract-i18n` để sinh file dịch, khai báo locales trong `angular.json` để build theo từng ngôn ngữ.

## Ví dụ Code
> 📄 **Code ví dụ:** [`examples/01-vi-du-code.html`](examples/01-vi-du-code.html)

> 📄 **Code ví dụ:** [`examples/02-vi-du-code.sh`](examples/02-vi-du-code.sh)

> 📄 **Code ví dụ:** [`examples/03-vi-du-code.json`](examples/03-vi-du-code.json)

## Tham khảo
- [Internationalization](https://angular.dev/guide/i18n)
