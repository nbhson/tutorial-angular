# I. New Features in Templates & Routing (Angular 20)

Tổng hợp các feature về template và routing xoay quanh Angular 20. File này là mục lục — đọc để chọn đúng folder cần đào sâu, và để biết feature nào **thật sự mới trong v20**, feature nào chỉ **nhắc lại** hoặc **đính chính**.

> Nguồn chính: https://blog.angular.dev/announcing-angular-v20-b5c9c06cf301,
> https://github.com/angular/angular/releases/tag/20.0.0
>
> Lưu ý version (đã hiệu chỉnh): `@let` có từ **v18.1** (nhắc lại), `ngComponentOutlet` có từ
> **v14–v16** (v20 chỉ polish). `keepalive` là flag native fetch per-request, **không có**
> `withKeepalive()`. ViewportScroller dùng `ScrollOptions`, **không có** `withViewPortScroller()`.

## Danh sách Features

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [`@let` — biến cục bộ trong template](1_new-feature-in-template/README.md) | Khai báo biến tạm trong template — ra mắt **v18.1**, KHÔNG phải v20 (nhắc lại để dùng đúng) |
| 2 | [Asynchronous Redirect Function](2_asynchronous-redirect-function/README.md) | `redirectTo`/`RedirectFn` hỗ trợ async (`Promise`\|`Observable`) — **mới v20** (#60863); sync function đã có từ trước |
| 3 | [Abort Redirection](3_abort-redirection/README.md) | `Navigation.abort()` hủy navigation đang chạy — **mới v20** (#60380). KHÔNG có `.aborted` |
| 4 | [`ngComponentOutlet`](4_ng-component-outlet-DYNAMIC-COMPONENT/README.md) | **Pre-existing (v14–v16)** — v20 chỉ polish: input binding (#60137), two-way (#60342), outputs |
| 5 | [`Injector.destroy()`](5_injector-destroy/README.md) | **Mới v20** (#60054) — chủ động destroy injector tạo bằng `Injector.create()` |
| 6 | [Keepalive Fetch Requests](6_keepalive-fetch-requests/README.md) | `keepalive` là **flag native fetch per-request** (#60621): `http.get(url, { keepalive: true })` + `withFetch()`. KHÔNG có `withKeepalive()` |
| 7 | [ScrollOptions cho ViewportScroller](7_viewportscroller-scrolloptions/README.md) | `ViewportScroller.scrollToPosition/scrollToAnchor(..., ScrollOptions)` nhận thêm `behavior` (#61002). KHÔNG có `withViewPortScroller()` |

> **Cách đọc bảng này:** cột `#` trùng số thứ tự folder demo; cột Feature link thẳng tới README từng demo; cột Mô tả vừa tóm tắt feature vừa đóng "tem trạng thái" (mới v20 / nhắc lại / đính chính API sai). Đọc kỹ cột Mô tả vì nhiều dòng là đính chính, không phải tính năng mới.

> **Tóm gọn 1 câu:** Nhóm này gồm 7 folder cho template & routing — chỉ #2, #3, #5, #6, #7 là "ăn" vào v20, còn #1 (v18.1) và #4 (v14–v16) chỉ được nhắc lại kèm polish.

## Yêu cầu

Mục này nêu điều kiện tối thiểu để chạy demo.

- Angular 20+
- Node.js >=20.11.1 (v20 đã drop Node 18)

> **Tóm gọn 1 câu:** Chỉ cần Angular 20+ và Node 20.11.1+ là chạy được các demo ở trên.

## Tổng quan

Mục này tóm tắt nhanh từng feature trong 1–2 câu — đủ để nắm ý chính, muốn chi tiết thì vào folder tương ứng.

### 1. `@let` — biến cục bộ trong template

`@let` cho phép khai báo biến tạm ngay trong template (`@let total = price * qty;`), tự cập nhật khi binding thay đổi, không cần đụng Component class. Ra mắt ở **v18.1**, không phải v20.

> **Tóm gọn 1 câu:** `@let` = biến tạm của template, có từ v18.1 — v20 chỉ giữ lại để bạn dùng đúng.

### 2. Asynchronous Redirect Function

Từ v20, `redirectTo` được phép trả về `Promise`/`Observable<UrlTree|string>` (#60863), nên redirect có thể hỏi auth/feature-flag lúc chạy mà không cần guard.

> **Tóm gọn 1 câu:** Redirect giờ `await` được — biển chỉ đường có thể hỏi API trước khi chỉ.

### 3. Abort Redirection

`Navigation.abort()` (#60380) cho phép hủy navigation đang chạy khi user đổi ý giữa chừng, tránh race condition. Lưu ý **không có** property `.aborted`.

> **Tóm gọn 1 câu:** `abort()` là "nút hủy đơn" cho navigation đang chạy — kiểm tra kết quả qua `NavigationCancel`, không phải `.aborted`.

### 4. `ngComponentOutlet`

Directive render component động này có từ v14–v16. v20 chỉ "đánh bóng": cho phép input binding (#60137), two-way binding (#60342) và outputs ngay trong template.

> **Tóm gọn 1 câu:** `ngComponentOutlet` không mới — v20 chỉ khiến nó nhận input/output tiện hơn.

### 5. `Injector.destroy()`

Injector tạo tay bằng `Injector.create()` nay có `.destroy()` (#60054): một lệnh dọn sạch toàn bộ service con và gọi `ngOnDestroy` cho từng cái, hết cảnh memory leak.

> **Tóm gọn 1 câu:** `Injector.destroy()` = chìa khóa khóa cửa injector — dọn một lượt mọi service con.

### 6. Keepalive cho Fetch Requests

`keepalive` là cờ **per-request** của native Fetch API, truyền qua `http.get(url, { keepalive: true })` kèm `withFetch()` (#60621). **Không có** provider `withKeepalive()`.

> **Tóm gọn 1 câu:** keepalive bật theo từng request (nhớ `withFetch()`), không phải `withKeepalive()` global.

### 7. ScrollOptions cho ViewportScroller

Các method `scrollToPosition`/`scrollToAnchor` của `ViewportScroller` giờ nhận thêm `ScrollOptions` (`behavior: 'smooth' | 'instant'`) theo từng lần gọi (#61002). **Không có** `withViewPortScroller()`.

> **Tóm gọn 1 câu:** v20 cho scroll per-call truyền `ScrollOptions` — mượt hơn, không phải config provider mới.

## Chạy thử

Mục này hướng dẫn chạy demo. Chỉ **3 folder là project Angular hoàn chỉnh** chạy được trực tiếp: `1_new-feature-in-template`, `2_asynchronous-redirect-function`, và `4_ng-component-outlet-DYNAMIC-COMPONENT`. Các folder còn lại chỉ chứa thư mục `examples/` (snippet minh họa) — hãy chép code vào một project Angular 20 để chạy.

- Lệnh chạy demo áp dụng cho 3 folder là project Angular hoàn chỉnh (`npm install` + `ng serve`).

> 📄 **Code ví dụ:** [`examples/01-chay-thu.sh`](examples/01-chay-thu.sh)

> **Tóm gọn 1 câu:** Muốn `ng serve`, chọn một trong 3 folder có `package.json`; 4 folder kia chỉ để đọc-chép `examples/`.

## Reference URL chính thức
- [Announcing Angular v20 — blog chính thức](https://blog.angular.dev/announcing-angular-v20-b5c9c06cf301)
- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0)
- [asynchronous redirects #60863](https://github.com/angular/angular/pull/60863) · [abort navigation #60380](https://github.com/angular/angular/pull/60380) · [Injector.destroy #60054](https://github.com/angular/angular/pull/60054)
- [keepalive for fetch #60621](https://github.com/angular/angular/pull/60621) · [ScrollOptions for ViewportScroller #61002](https://github.com/angular/angular/pull/61002)
- [ngComponentOutlet — Angular API](https://angular.dev/api/common/NgComponentOutlet)
