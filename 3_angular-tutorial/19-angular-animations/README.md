# Angular Animations

> Nguồn: https://angular.dev/guide/animations — repo chỉ có `21-angular-routing-animation`, thiếu Animations API chính

## Tổng quan
Animations API (`@angular/animations`) khai báo `trigger/state/style/transition/animate` ngay trong `@Component({ animations })`. Dùng `provideAnimationsAsync()` (khuyên dùng) thay `BrowserAnimationsModule` cũ. Ví von: hệ `trigger/state/transition` giống như "kịch bản chuyển cảnh phim" — state là trạng thái cảnh (đóng/mở), transition là cách máy quay di chuyển giữa hai cảnh, và `animate` là tốc độ của cú chuyển đó.

> **Tóm gọn 1 câu:** Animations API cho bạn viết "kịch bản chuyển cảnh" ngay trong component bằng trigger/state/transition, và khởi tạo bằng `provideAnimationsAsync()`.

## Điểm chính
- `trigger('openClose', [state('open', style({...})), transition('open <=> closed', animate('300ms')))])`
- Bind trong template: `[@openClose]="isOpen() ? 'open' : 'closed'"`.
- Route animations: bọc `[@routeAnimations]="o?.activatedRouteData"` + `query(':enter')`.

> **Tóm gọn 1 câu:** Ba việc cần nắm: định nghĩa trigger với state + transition, bind trigger vào template bằng `[@triggerName]`, và gắn route animation qua dữ liệu route.

## Ví dụ Code
> 📄 **Code ví dụ:** [`examples/01-vi-du-code.ts`](examples/01-vi-du-code.ts)

> 📄 **Code ví dụ:** [`examples/02-vi-du-code.ts`](examples/02-vi-du-code.ts)

## Tham khảo
- [Animations](https://angular.dev/guide/animations)
- `2_angular-techniques/1_advanced-features/21-angular-routing-animation/`
