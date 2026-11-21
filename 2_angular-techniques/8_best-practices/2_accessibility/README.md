# Accessibility (a11y) + Angular Aria

> Nguồn: https://angular.dev/best-practices/a11y — bổ trợ `8_angular-21/3_angular-aria/`

## Tổng quan
EU yêu cầu tuân thủ a11y theo luật. Angular Aria (`@angular/aria`, developer preview từ v21) cung cấp headless primitives accessible; code thường vẫn phải đúng semantic HTML + ARIA. Ví von: Angular Aria giống như bộ "bàn phím gắn thêm" cho component — nó lo phần tương tác chuẩn (focus, phím tắt), còn phần "nói cho máy đọc màn hình nghe" (semantic HTML, ARIA attribute) vẫn là việc của bạn.

> **Tóm gọn 1 câu:** Accessibility là bắt buộc theo luật, Angular Aria lo phần hành vi tương tác, còn bạn lo viết HTML đúng ngữ nghĩa và gắn ARIA label.

## Điểm chính
- Luôn có `aria-label`, `role="alert" aria-live="polite"` cho notification, `nav aria-label` cho điều hướng.
- Focus management: `cdkTrapFocus`, visible focus ring; màu sắc đủ contrast.
- Form errors liên kết `aria-describedby`.

> **Tóm gọn 1 câu:** Ba việc tối thiểu: gắn `aria-label` cho vùng chính, quản lý focus khi mở dialog, và liên kết thông báo lỗi với input bằng `aria-describedby`.

## Ví dụ Code
> 📄 **Code ví dụ:** [`examples/01-vi-du-code.html`](examples/01-vi-du-code.html)

> 📄 **Code ví dụ:** [`examples/02-vi-du-code.sh`](examples/02-vi-du-code.sh)

## Tham khảo
- [Accessibility](https://angular.dev/best-practices/a11y)
- `4_angular-new-feature/8_angular-21/3_angular-aria/`
