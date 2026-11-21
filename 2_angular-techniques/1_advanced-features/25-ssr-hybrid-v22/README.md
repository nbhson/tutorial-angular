# SSR & Hybrid Rendering v22 (CSR/SSR/SSG + Hydration)

> Nguồn: https://angular.dev/guide/ssr, /guide/hydration, /guide/incremental-hydration — repo cũ chỉ có `8-angular-universal`, `4_angular-17/1_hydration`

## Tổng quan

Mục này trả lời câu hỏi đầu tiên khi làm SSR: app Angular vẽ trang ở đâu — trên máy người dùng, trên server, hay ngay lúc build? Đọc để nắm cách chọn chế độ render cho từng route.

Mặc định app là CSR. Hybrid rendering cho phép chọn từng route: `Client` (CSR), `Server` (SSR), `Prerender` (SSG), cấu hình trong `app.routes.server.ts` bằng `RenderMode`.

> Ví von dễ nhớ: giống như nhà hàng phục vụ theo món — món nhanh (trang tĩnh) dọn sẵn từ trước (SSG), món nấu tại chỗ ra từng suất theo khách gọi (SSR), còn quán buffet thì khách tự lấy (CSR).

> **Tóm gọn 1 câu:** Hybrid rendering là "menu chọn món theo route" — trang nào prerender, trang nào SSR, trang nào CSR, tất cả cấu hình trong `app.routes.server.ts`.

## Điểm chính

Bốn việc bạn cần nắm để chạy được SSR/hybrid từ đầu đến cuối:

- `ng new --ssr` (mới) hoặc `ng add @angular/ssr` (app cũ).
- `RenderMode.Client/Server/Prerender`; prerender tham số qua `getPrerenderParams`, fallback `PrerenderFallback.Client/Server/None`.
- Hydration: `provideClientHydration()`; incremental hydration với `@defer (hydrate on ...)`; Http transfer-cache tránh fetch trùng.
- Viết code tương thích server: tránh `window/document` trực tiếp, dùng `afterNextRender`, `DOCUMENT`, `REQUEST` tokens.

> **Tóm gọn 1 câu:** Bật SSR bằng một lệnh, chọn RenderMode theo route, bật hydration để client "nhận bàn" thay vì nấu lại, và viết code biết mình đang chạy trên server.

## Ví dụ Code
> 📄 **Code ví dụ:** [`examples/01-vi-du-code.sh`](examples/01-vi-du-code.sh)

> 📄 **Code ví dụ:** [`examples/02-vi-du-code.ts`](examples/02-vi-du-code.ts)

> 📄 **Code ví dụ:** [`examples/03-vi-du-code.ts`](examples/03-vi-du-code.ts)

> 📄 **Code ví dụ:** [`examples/04-vi-du-code.ts`](examples/04-vi-du-code.ts)

> 📄 **Code ví dụ:** [`examples/05-vi-du-code.html`](examples/05-vi-du-code.html)

## Tham khảo
- [Server and hybrid rendering](https://angular.dev/guide/ssr)
- [Hydration](https://angular.dev/guide/hydration) · [Incremental Hydration](https://angular.dev/guide/incremental-hydration)

> **Tóm gọn 1 câu:** Muốn đọc sâu hơn, ba trang angular.dev trên là nguồn chính thức — tài liệu trong file này chỉ là bản tóm tắt thực dụng.
