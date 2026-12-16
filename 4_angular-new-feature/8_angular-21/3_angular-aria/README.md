# 3. Angular Aria — Thư viện Accessibility Headless (Angular 21+, Developer Preview)

## Angular Aria là gì?

Mục này trả lời: Angular Aria là gì và nó nằm ở đâu trong hệ sinh thái? Hãy hình dung các thành phần UI thường phải tự lắp keyboard nav, focus trap, ARIA attributes như lắp rèm từng khung kính; Aria là các "khung rèm lắp sẵn" — bạn đưa markup + CSS, hành vi accessibility đã nằm bên trong.

**Angular Aria** (package `@angular/aria`) là thư viện **headless directives** mới do Angular team phát hành, tập trung 100% vào accessibility: mỗi pattern tương tác phổ biến (accordion, combobox, grid, listbox, menu, tabs, toolbar, tree) có sẵn keyboard navigation, focus management và ARIA wiring đúng chuẩn WAI-ARIA — nhưng **không kèm một dòng style nào**, bạn tự trang hoàng.

Phát hành ở v21.0.0 với trạng thái **developer preview**; nâng lên **stable ở v22**.

> **Định nghĩa ngắn gọn:** Angular Aria = "hành vi a11y đóng gói sẵn" cho 8 pattern UI (accordion, combobox, grid, listbox, menu, tabs, toolbar, tree) — headless, unstyled, bổ sung cạnh Angular Material và CDK.

Demo folder này trung thực với hiện trạng: vì API preview còn đổi tên/import liên tục, ví dụ code đưa ra (a) lệnh cài package và (b) **mẫu a11y chuẩn dùng được ngay hôm nay** bằng semantic HTML + ARIA thủ công — thứ mà sau này Aria sẽ thay dần.

> **Tóm gọn 1 câu:** Angular Aria là bộ "khung rèm lắp sẵn" về accessibility, developer preview ở v21 — hôm nay cứ semantic HTML + ARIA chuẩn mà chạy, Aria stable thì dọn dần.

## Vấn đề giải quyết

Mục này nêu lý do a11y phải được "framework hóa" thay vì bắt từng dev tự nhớ.

Làm accessible widget **đúng chuẩn** là một trong những việc "dễ sai âm thầm" nhất trong UI engineering:

| Việc phải làm tay cho 1 combobox/menu/tab chuẩn | Dễ sai ở đâu |
|---|---|
| Đúng vai trò + trạng thái ARIA (`role`, `aria-expanded`, `aria-selected`...) | Quên đồng bộ state với attribute |
| Keyboard: Tab/Arrows/Home/End/Enter/Esc theo WAI-ARIA APG | Thiếu phím, sai thứ tự focus |
| Focus management (move focus khi mở/đóng popup) | Focus "rơi" sau overlay |
| Hành vi screen-reader (live region, label liên kết) | Attribute gắn sai phần tử |
| Đồng nhất giữa các widget similar trong app | Mỗi team một kiểu |

Hệ quả nếu bỏ sót:

- **Luật pháp**: EU yêu cầu tuân thủ a11y (European Accessibility Act có hiệu lực cho sản phẩm số từ 2025) — sai là nguy cơ bị phạt.
- **Người dùng**: screen-reader user bị khóa khỏi tính năng; ở EU "một nhóm khách bị đẩy ra khỏi cửa, và còn bị phạt tiền".
- **Chi phí bảo trì**: tự viết widget a11y thì mỗi lần refactor là một lần audit lại.

Angular Aria giải bằng cách chuyển phần "hành vi + ARIA" vào directives được kiểm thử chuẩn hóa — bạn chỉ còn phần style.

> **Tóm gọn 1 câu:** A11y widget chuẩn đòi hỏi hàng chục chi tiết hành vi dễ sai; Aria đóng gói chúng thành directive để dev chỉ lo markup và CSS.

## Cú pháp

Mục này cho thấy hai mặt: cách cài package preview, và khuôn mẫu code a11y dùng được ngay.

### Setup package preview

- Câu lệnh cài preview: `npm install @angular/aria`.

> 📄 **Code ví dụ:** [`examples/01-setup-khi-stable.sh`](examples/01-setup-khi-stable.sh)

`@angular/aria@21.0.0` tồn tại trên npm và expose 8 entry-point pattern: `@angular/aria/accordion`, `/combobox`, `/grid`, `/listbox`, `/menu`, `/tabs`, `/toolbar`, `/tree`. Lưu ý: tên symbol/API **có thể đổi giữa các bản preview** — luôn đối chiếu docs tại thời điểm bạn cài (đây là lý do file example không hard-code import cụ thể).

### Ví dụ dùng được ngay — semantic HTML + ARIA đúng chuẩn (code từ demo)

> 📄 **Code ví dụ:** [`examples/02-vi-du-dung-uoc-ngay-khong-phu-thuoc.ts`](examples/02-vi-du-dung-uoc-ngay-khong-phu-thuoc.ts)

- `DemoComponent`: `<button aria-label="Đóng dialog" (click)="close()">`, `<nav aria-label="Điều hướng chính">`, và `<div role="alert" aria-live="polite">` nối với signal `notification()` — bấm nút thì `close()` set "Đã đóng", screen-reader đọc theo mà không cắt lời user.

> **Tóm gọn 1 câu:** Cài `@angular/aria` là thử preview; còn nền tảng a11y hôm nay vẫn là semantic element + `aria-label`/`role`/`aria-live` đúng chỗ — demo chọn viết phần an toàn trước.

## Cách hoạt động chi tiết

Mục này mô tả luồng "ai trigger ai" trong demo và trong model headless của Aria.

### Flow demo (dialog đóng + alert)

- Ba bước: initial render — `notification = signal('')`, `div[role=alert]` rỗng im lặng; user bấm × → `close()` set 'Đã đóng' → signal change → live region có nội dung mới (app zoneless vẫn chạy vì là signal); screen-reader đọc theo `aria-live="polite"` mà không cắt lời user, nút × có nghĩa nhờ `aria-label="Đóng dialog"`.

> 📄 **Sơ đồ:** [`examples/03-flow-demo-dialog-dong-va-alert.txt`](examples/03-flow-demo-dialog-dong-va-alert.txt)

### Flow khi dùng Aria (model headless)

- Bạn chỉ viết markup + CSS rồi gắn directives của pattern (vd. AccordionGroup/AccordionPanel/AccordionTrigger/AccordionContent); directives tự quản lý state mở/đóng, tabindex vòng, `aria-expanded`/`aria-controls`, keyboard xử lý theo WAI-ARIA APG — bạn không còn đụng attribute a11y bằng tay.

> 📄 **Sơ đồ:** [`examples/04-flow-khi-dung-aria-model-headless.txt`](examples/04-flow-khi-dung-aria-model-headless.txt)

> **Tóm gọn 1 câu:** Demo hôm nay: signal đổi → live region cập nhật → screen-reader đọc; ngày mai pattern tương tự nhưng Aria gánh hết keyboard/focus/ARIA.

## So sánh vị trí các thư viện

| Tiêu chí | Angular Material | CDK | Angular Aria |
|---|---|---|---|
| Style đi kèm | ✅ theme đầy đủ | ❌ | ❌ unstyled 100% |
| Trọng tâm | Design system hoàn chỉnh | Cơ chế nền (layout, overlay, a11y utilities...) | Hành vi a11y cho UI pattern tương tác |
| Pattern tương tác complex | Có (đổi style khó) | Tự lắp | Có, headless dễ custom |
| Trạng thái v21 | Stable | Stable | **Developer preview** |
| Trạng thái v22 | Stable | Stable | **Stable** |

> **Cách đọc bảng này:** Aria chiếm ô "hành vi chuẩn + tự do style" — ô mà Material (quá nhiều style) và CDK (quá nhiều việc tay) cùng bỏ trống.

> **Tóm gọn 1 câu:** Material cho cả căn nhà lắp sẵn, CDK cho nguyên liệu thô + cơ chế, Aria cho đúng phần "ngôi nhà phải mở cửa cho mọi người" — không kèm nội thất.

## Khi nào dùng?

Mục này đặt kỳ vọng thực tế theo từng mốc version.

**Ở v21 (developer preview):**

- Prototype, nội bộ, hoặc sẵn sàng ăn breaking-change — được phép thử `@angular/aria`.
- Production UI **chưa nên** đổ vào API preview; thay bằng semantic HTML + ARIA chuẩn (pattern trong demo) và CDK a11y utilities.

**Ở v22+ (stable):**

- Thay các widget tự lắp (accordion, tabs, menu, tree...) bằng directives Aria — đặc biệt khi app cần audit a11y (WCAG/EN 301 549).
- Kết hợp test bằng screen reader thật (VoiceOver/NVDA) như một phần QA — Aria giảm lỗi hành vi nhưng không miễn trừ kiểm thử.

> **Tóm gọn 1 câu:** v21 là "xem trước, đừng cược"; v22 stable rồi thì Aria là lựa chọn số một cho interactive widget cần custom style.

## Lưu ý khi dùng (pitfalls + version note)

1. **Developer preview ≠ experimental vô chủ**: API preview có thể đổi nhưng được Angular cam kết hỗ trợ qua migration; vẫn vậy, docs v21 không "đóng băng" symbol — file demo cố tình không hard-code import.
2. **Headless ≠ styleless-but-broken**: không có style thì widget vẫn phải *nhìn được*; bạn lo CSS, Aria lo hành vi — đừng bỏ qua contrast/focus-visible khi custom.
3. **Aria không thay screen-reader testing**: hành vi chuẩn vẫn cần đo bằng AT thật trên trình duyệt thật.
4. **Bản npm đầu tiên**: `@angular/aria@21.0.0` (theo release 21.0.0 ngày 19/11/2025); bản LTS 21.x gần nhất là 21.2.x — preview API giữa các bản 21.x vẫn có thể shift.

> **Tóm gọn 1 câu:** Hiểu rõ "preview": dùng thử được, production thì chờ stable (đã về ở v22), và luôn tự test bằng screen reader.

## Reference

- [Announcing Angular v21 — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Angular Aria guide — angular.dev](https://angular.dev/guide/aria/overview)
- [Angular Aria API — angular.dev](https://angular.dev/api)
- [Accessibility best practices — angular.dev](https://angular.dev/best-practices/a11y)
- [Release notes 21.0.0 — GitHub](https://github.com/angular/angular/releases/tag/21.0.0)
- [Angular v22 Release — angular.dev](https://angular.dev/events/v22)
- Tham khảo chéo trong repo: `2_angular-techniques/8_best-practices/2_accessibility/README.md`
