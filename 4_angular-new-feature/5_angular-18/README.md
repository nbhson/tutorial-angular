# Angular 18 New Features

Tổng hợp các feature mới trong Angular 18. Mỗi folder chứa một demo project minh họa cho feature cụ thể.

## Tổng quan theo nhóm

Mục này nói về bản đồ feature của v18 chia theo hai nhóm. Đọc để định hướng trước khi vào chi tiết.

### I. Rendering & Routing

Angular 18 có những cập nhật quan trọng về change detection và routing:

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [Zoneless Change Detection](1_zoneless/README.md) | Experimental zoneless mode — chạy Angular không cần zone.js |
| 2 | [Route Redirect as Function](2_route-redirect-as-function/README.md) | `redirectTo` hỗ trợ functions — redirect linh hoạt dựa trên runtime conditions |

> **Cách đọc bảng này:** cột `#` trùng thứ tự mục "Chi tiết từng Feature" phía dưới, cột Feature là link tới demo project, cột Mô tả tóm tắt feature đó.

> Ghi chú: folder `2_route-redirect-as-function` đang typo `function` (đúng là `function`). Giữ nguyên tên để tránh vỡ link/import, không rename trong tutorial này.

> **Tóm gọn 1 câu:** Nhóm này gồm zoneless (bỏ zone.js) và redirect function (biển chỉ đường biết nhìn tình huống) — hai nâng cấp về "động cơ" và "lối đi".

### II. Templates & Forms

Mục này nói về cải thiện cho content projection và form management.

| # | Feature | Mô tả |
|---|---------|-------|
| 3 | [Fallback Content for ng-content](3_fallback-content-for-ng-content/README.md) | Default content cho content projection trong ng-content |
| 4 | [Form Control State Change Events](4_form-new-control-state/README.md) | Property `events` mới trên FormControl — unified event stream |

> **Cách đọc bảng này:** hai dòng là hai tính năng giúp template và form "nói chuyện" tự nhiên hơn; Feature trỏ tới demo, Mô tả nêu thay đổi chính.

> **Tóm gọn 1 câu:** Nhóm này cho `ng-content` nội dung dự phòng và cho form một tổng đài event duy nhất.

## ĐÁNH GIÁ TỔNG QUAN

### Điểm mạnh:

1. **Zoneless mode** — Bước tiến lớn hướng tới signal-based reactivity, loại bỏ overhead của zone.js
2. **Route redirect functions** — Flexible routing logic hơn, có thể inject services và xử lý errors
3. **Fallback content** — Content projection dễ dùng hơn, giảm boilerplate code
4. **Form control state events** — Unified event stream để theo dõi value và status changes

> **Tóm gọn 1 câu:** Bốn điểm mạnh của v18 cùng một hướng: giảm code trung gian, tăng quyền kiểm soát cho developer.

### Điểm cần lưu ý:

1. **Zoneless vẫn experimental** — Chưa nên dùng production, cần test kỹ
2. **Form control events API có thể thay đổi** — API mới, chưa stable
3. **Dynamic route redirect function** — Cần cân nhắc khi dùng quá phức tạp, có thể gây confusion

> **Tóm gọn 1 câu:** Phần cần lưu ý đều xoay quanh "mới nên thận trọng": hai API chưa stable và redirect function đừng viết quá phức tạp.

### Lời khuyên:

- **Zoneless**: Thử nghiệm trên development projects, kết hợp với Signals để tối ưu performance
- **Route redirect functions**: Sử dụng cho cases cần conditional routing dựa trên query params, user roles
- **Fallback content**: Áp dụng ngay cho tất cả components có content projection
- **Form events**: Thay thế `valueChanges` + `statusChanges` riêng lẻ bằng unified `events` stream

> **Tóm gọn 1 câu:** Zoneless thì nghịch trước, hai tính năng còn lại áp dụng được luôn vào project thật.

## Chi tiết từng Feature

Mục này đi sâu từng feature một. Đọc theo số thứ tự trùng bảng tổng quan ở trên.

### 1. Zoneless Change Detection

> 📄 **Code ví dụ:** [`examples/01-1-zoneless-change-detection.ts`](examples/01-1-zoneless-change-detection.ts)

- Loại bỏ zone.js → giảm overhead
- Developer kiểm soát thời điểm change detection
- Kết hợp với Signals cho reactive updates

### 2. Route Redirect as Function

> 📄 **Code ví dụ:** [`examples/02-2-route-redirect-as-function.ts`](examples/02-2-route-redirect-as-function.ts)

- `redirectTo` nhận function thay vì string. Signature chính thức là `Pick<ActivatedRouteSnapshot, 'routeConfig' | 'url' | 'params' | 'queryParams' | 'fragment' | 'data' | 'outlet' | 'title'>` — **không có `parent` / `root` / `route`**, đừng destructure `({ queryParams, route })`
- Return là `MaybeAsync<string | UrlTree>` (string, `UrlTree`, `Promise` hoặc `Observable` của chúng)
- Có thể `inject()` services trong function (chạy trong injection context) và xử lý error cases dễ dàng hơn
- Xem: https://angular.dev/api/router/RedirectFunction

### 3. Fallback Content for ng-content

> 📄 **Code ví dụ:** [`examples/03-3-fallback-content-for-ng-content.ts`](examples/03-3-fallback-content-for-ng-content.ts)

- Default content hiển thị khi không có content được project
- Giảm boilerplate code (không cần `*ngIf`)
- Works với CSS selectors, id, attribute selectors

### 4. Form Control State Change Events

> 📄 **Code ví dụ:** [`examples/04-4-form-control-state-change-events.ts`](examples/04-4-form-control-state-change-events.ts)

- Unified stream cho value và status changes (class hierarchy: `ValueChangeEvent{value, source}`, `StatusChangeEvent`, `PristineChangeEvent`, `TouchedChangeEvent`, `FormSubmittedEvent`/`FormResetEvent` — riêng 2 loại cuối chỉ emit từ `FormGroup`)
- Không có `event.type === 'valueChange'` hay `event.previousValue` — muốn so sánh cũ/mới hãy tự lưu biến hoặc dùng `pairwise()`
- Dynamic validation với `setValidators()` + `updateValueAndValidity()`
- Dễ dàng logging và debugging
- Xem: https://angular.dev/api/forms/ValueChangeEvent

## Tính năng quan trọng khác trong Angular 18

Mục này liệt kê các tính năng không có demo riêng trong tutorial. Đọc lướt để biết v18 còn gì ngoài 4 demo chính.

| Feature | Mô tả |
|---------|-------|
| **ChangeDetectionScheduler mới + event coalescing mặc định** | Angular 18 dùng scheduler mới chung cho cả zone.js và zoneless apps; event coalescing bật mặc định cho new projects, gộp nhiều change detection cycles thành một |
| **Control flow built-in (`@if` / `@for` / `@switch`) stable** | Không còn `*ngIf` / `*ngFor` / `*ngSwitch` cho code mới — cú pháp `@if`, `@for (track ...)`, `@switch` đã stable từ v17–v18 |
| **`@defer` stable** | Deferrable views (`@defer`, `@placeholder`, `@loading`, `@error`) stable — lazy load UI theo trigger (viewport, interaction, timer...) |
| **`@let` (v18.1, developer preview)** | Khai báo biến local trong template: `@let x = ...` — không phải v18.0 |
| **Signals (developer preview)** | `signal()` / `computed()` / `effect()`, Signal Inputs (`input()` / `model()` / queries `viewChildren`...) ở v18 vẫn là developer preview, chưa stable |
| **SSR + Event replay** | Hydration cải thiện, event replay cho phép tương tác sớm trước khi hydration xong |
| **Material 3** | Angular Material 18 hỗ trợ Material 3 design (experimental theming) |

> **Cách đọc bảng này:** mỗi dòng là một tính năng kèm mô tả — chú ý các dòng ghi rõ "developer preview" / "experimental" để biết mức độ ổn định khác nhau.

> **Directive Composition API không phải tính năng v18** — API này có từ **v15**. Không liệt kê như "mới trong v18".

> **Tóm gọn 1 câu:** Ngoài 4 demo chính, v18 còn gói thêm scheduler mới, control flow/`@defer` stable, `@let`, Signals preview, event replay và Material 3.

## Yêu cầu

Mục này nói về điều kiện tối thiểu để chạy demo.

- Angular 18+
- Node.js 18+

## Chạy thử

> 📄 **Code ví dụ:** [`examples/05-chay-thu.sh`](examples/05-chay-thu.sh)

## Tài liệu tham khảo

- [Angular 18 Release Notes](https://blog.angular.dev/angular-v18-is-now-available-e79d5ac0affe)
- [What's New in Angular 18 - Syncfusion](https://www.syncfusion.com/blogs/post/whats-new-in-angular-18)
- [Angular Official Documentation](https://angular.dev)