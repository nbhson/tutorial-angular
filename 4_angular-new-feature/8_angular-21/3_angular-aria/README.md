# 3. Angular Aria — UI Library Mới (Angular 21+, Developer Preview)

## Tổng quan

Mục này trả lời: Angular Aria là gì? Hãy hình dung các thành phần UI thường phải tự lắp keyboard nav, focus, ARIA như lắp rèm cửa từng khung kính; Aria là các khung rèm lắp sẵn — bạn đưa component, accessibility đã được gắn sẵn bên trong.

Angular 21 giới thiệu **Angular Aria** — headless UI primitives tập trung vào **accessibility** (a11y), bổ sung cho Angular Material và CDK. Tới v22 vẫn ở **developer preview**: API có thể đổi, chưa nên dùng production diện rộng.

> Thực tế: package `@angular/aria` chưa có API stable để copy-paste. Phần dưới cho code **dùng được ngay hôm nay** (semantic HTML + ARIA đúng chuẩn) + cách chuẩn bị đón Aria stable.

> **Tóm gọn 1 câu:** Angular Aria là "bộ rèm lắp sẵn" về accessibility, nhưng tới v22 vẫn developer preview — hôm nay hãy dùng semantic HTML + ARIA chuẩn trước đã.

## Tại sao cần?

Mục này nêu lý do a11y không phải "nice to have" mà là nghĩa vụ pháp lý và kinh doanh.

EU yêu cầu tuân thủ a11y theo luật. Sai a11y = phạt + mất users dùng screen reader. Xem thêm `2_angular-techniques/8_best-practices/2_accessibility/`.

Ví von: bỏ qua accessibility giống như mở cửa hàng không có lối đi cho xe lăn — vẫn bán được hàng, nhưng một nhóm khách bị đẩy ra khỏi cửa, và ở EU còn bị phạt tiền.

> **Tóm gọn 1 câu:** A11y không chỉ là làm đẹp mà là luật (EU) và là thị trường — bỏ sót là vừa mất khách vừa mất tiền phạt.

## Setup (khi stable)
> 📄 **Code ví dụ:** [`examples/01-setup-khi-stable.sh`](examples/01-setup-khi-stable.sh)

## Ví dụ dùng được ngay (không phụ thuộc API preview)
> 📄 **Code ví dụ:** [`examples/02-vi-du-dung-uoc-ngay-khong-phu-thuoc.ts`](examples/02-vi-du-dung-uoc-ngay-khong-phu-thuoc.ts)

## Định hướng khi Aria stable

Mục này là "kế hoạch đón khách": làm gì khi Aria chính thức stable.

- Thay button/nav/alert thủ công bằng primitives của Aria (tự có keyboard nav, focus management, ARIA wiring).
- Kết hợp CDK (`a11y` utilities) + test bằng VoiceOver/NVDA.

> **Tóm gọn 1 câu:** Khi Aria stable, thay các phần tử tự lắp bằng primitives của nó và kiểm thử bằng screen reader thật (VoiceOver/NVDA).

## Tham khảo
- [Angular 21 Announcement](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Accessibility — angular.dev](https://angular.dev/best-practices/a11y)
- `2_angular-techniques/8_best-practices/2_accessibility/README.md`
