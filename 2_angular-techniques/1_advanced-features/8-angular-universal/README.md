# SSR với @angular/ssr (thay thế Angular Universal)

> Nguồn: https://angular.dev/guide/ssr — https://angular.dev/guide/hydration — https://angular.dev/tools/cli/ssr

## Angular Universal đã được thay thế

Mục này nói về một việc "dọn nhà": nếu bạn từng nghe đến Angular Universal, đây là nơi cập nhật lại tên gọi và công cụ hiện nay. Đọc để tránh cài nhầm package đã ngừng phát triển.

`@nguniversal/*` packages (Angular Universal) đã ngừng phát triển từ Angular 19 và được thay thế chính thức bằng **`@angular/ssr`** — server-side rendering tích hợp sẵn vào Angular CLI và ApplicationBuilder (esbuild). Tên gọi chính thức hiện nay là **Server-Side Rendering (SSR)**, không còn "Angular Universal". Hãy ví von: Universal cũ như quán cà phê bán riêng bên cạnh, giờ đã "sáp nhập" vào chuỗi Angular chính thức — cùng địa chỉ, cùng thực đơn, khỏi đi lối riêng.

```
Angular ≤ 16:   @nguniversal/express-engine (riêng biệt, config tay)
Angular 17+:    @angular/ssr (tích hợp CLI, `ng add @angular/ssr`)
Angular 22:     @angular/ssr + hybrid rendering (RenderMode per route)
```

## CSR vs SSR vs SSG — khi nào dùng gì

Mục này là "bản đồ ba chế độ render". Đọc bảng dưới để chọn đúng chế độ cho từng loại trang trước khi cấu hình gì thêm.

| | CSR | SSR | SSG (Prerender) |
|---|---|---|---|
| Render | Client (browser) | Server, mỗi request | Server, lúc build |
| TTFB | Chậm hơn (JS phải tải + chạy) | Nhanh | Nhanh nhất (static) |
| SEO | Kém (bot cần chạy JS) | Tốt | Rất tốt |
| Tải server | Thấp | Cao (mỗi request render) | Gần như không (CDN) |
| Phù hợp | Dashboard, app nội bộ | Trang động cá nhân hoá | Trang nội dung (blog, landing, docs) |

> **Cách đọc bảng này:** mỗi dòng là một tiêu chí so sánh (ai vẽ trang, nhanh cỡ nào, SEO ra sao, server có mỏi không); đọc ngang để so ba chế độ cho cùng một tiêu chí, đọc dọc cột "Phù hợp" để biết chọn chế độ nào cho loại trang của bạn.

**Hybrid rendering**: mỗi route chọn một chế độ — trang landing prerender, trang `/products/:id` SSR, trang `/dashboard` CSR.

> **Tóm gọn 1 câu:** Ba chế độ render như ba kiểu phục vụ: buffet tự lấy (CSR), đầu bếp nấu theo suất (SSR), món dọn sẵn (SSG) — và hybrid cho phép đổi kiểu phục vụ theo từng route.

## Thiết lập với Angular CLI

Mục này nói về cách bật SSR chỉ với một lệnh. Đọc để biết `ng add @angular/ssr` đã tự sinh sẵn những gì — nhiều khi bạn không cần viết tay file nào.

> 📄 **Code ví dụ:** [`examples/01-thiet-lap-voi-angular-cli.sh`](examples/01-thiet-lap-voi-angular-cli.sh)

Lệnh này tự sinh:
- `app.config.server.ts` — config server, `provideServerRendering`
- `app.routes.server.ts` — khai báo `RenderMode` cho từng route
- `main.server.ts` — bootstrap server-side
- Server Express (trong `server.ts`) — có thể deploy với Node hoặc serverless

> **Tóm gọn 1 câu:** Một lệnh `ng add @angular/ssr` là cả bộ đồ bếp server được bưng ra: config server, route render mode, bootstrap server-side và Express server sẵn sàng deploy.

## app.routes.server.ts — hybrid rendering

Mục này nói về trái tim của hybrid rendering: file khai báo route nào render ở đâu. Đọc để biết cách gán `RenderMode` cho từng route cụ thể.

> 📄 **Code ví dụ:** [`examples/02-app-routes-server-ts-hybrid-rendering.ts`](examples/02-app-routes-server-ts-hybrid-rendering.ts)

> 📄 **Code ví dụ:** [`examples/03-app-routes-server-ts-hybrid-rendering.ts`](examples/03-app-routes-server-ts-hybrid-rendering.ts)

> 📄 **Code ví dụ:** [`examples/04-app-routes-server-ts-hybrid-rendering.ts`](examples/04-app-routes-server-ts-hybrid-rendering.ts)

## Hydration — tránh "flash" và re-render

Mục này giải thích vì sao sau khi server trả HTML, client vẫn phải "tiếp quản" DOM một cách khéo léo. Đọc để hiểu hydration khác gì với render lại từ đầu.

Sau khi server trả HTML, client Angular **hydrates** — gắn event listener và dữ liệu lên DOM có sẵn thay vì render lại từ đầu. Hãy hình dung server đã bày sẵn bàn ăn; client không nấu lại món, chỉ ghép nút bấm vào từng món cho khách tương tác được:

- **Không hydration**: server render HTML → client tải JS → **xoá DOM và render lại** → flash nội dung, layout shift.
- **Có hydration**: client nhận diện DOM có sẵn, tái sử dụng trực tiếp — mượt hơn đáng kể về CLS/LCP.

> 📄 **Code ví dụ:** [`examples/05-hydration-tranh-flash-va-re-render.ts`](examples/05-hydration-tranh-flash-va-re-render.ts)

> 📄 **Code ví dụ:** [`examples/06-hydration-tranh-flash-va-re-render.html`](examples/06-hydration-tranh-flash-va-re-render.html)

Lợi ích incremental hydration so với hydration toàn trang: chỉ hydrate phần nhìn thấy (viewport), các phần còn lại giữ là HTML tĩnh đến khi người dùng tương tác — giảm JS chạy lúc đầu.

> **Tóm gọn 1 câu:** Hydration giúp client "nhận bàn đã dọn sẵn" thay vì dọn lại từ đầu — và incremental hydration còn tiết kiệm hơn: chỉ ghép nút bấm cho phần khách đang nhìn.

## Viết code tương thích server

Mục này nói về "luật lệ vùng đất mới": code chạy trên server không được tuỳ tiện đụng vào `window`/`document` như trên browser. Đọc để biết thay thế bằng gì.

> 📄 **Code ví dụ:** [`examples/07-viet-code-tuong-thich-server.ts`](examples/07-viet-code-tuong-thich-server.ts)

> 📄 **Code ví dụ:** [`examples/08-viet-code-tuong-thich-server.ts`](examples/08-viet-code-tuong-thich-server.ts)

### `REQUEST` token — đọc thông tin request từ server

> 📄 **Code ví dụ:** [`examples/09-request-token-oc-thong-tin-request-tu-server.ts`](examples/09-request-token-oc-thong-tin-request-tu-server.ts)

## Build và deploy

Mục này là chặng cuối: đóng gói app SSR và mang lên nơi vận hành. Đọc để biết các lựa chọn deploy phổ biến với Angular SSR.

> 📄 **Code ví dụ:** [`examples/10-build-va-deploy.sh`](examples/10-build-va-deploy.sh)

> 📄 **Code ví dụ:** [`examples/11-build-va-deploy.json`](examples/11-build-va-deploy.json)

Deploy với Docker / Cloud Run / Vercel / Netlify (Angular preset tự nhận diện SSR). Trước khi deploy, chạy `ng build` và test server locally.

> **Tóm gọn 1 câu:** Build xong thì nhiều cửa deploy mở sẵn — Docker, Cloud Run, Vercel, Netlify đều nhận SSR — nhưng nhớ chạy thử server locally trước khi đưa lên.

## Chuyển từ Angular Universal cũ sang @angular/ssr

Mục này dành cho app đang chạy Universal cũ. Đọc để biết cần rà lại những gì khi "dọn nhà" sang `@angular/ssr`.

> 📄 **Code ví dụ:** [`examples/12-chuyen-tu-angular-universal-cu-sang-angular-ssr.sh`](examples/12-chuyen-tu-angular-universal-cu-sang-angular-ssr.sh)

Cần review lại: custom Express server (nếu có), config route render mode, hydration setting.

## Checklist

Mục này là danh sách "soi trước khi đi ngủ" — kiểm đủ các dòng dưới là app SSR của bạn đã ổn về cơ bản.

- [ ] Chọn RenderMode per route (Prerender/Server/Client), không để toàn bộ SSR một cách vô bổ.
- [ ] Bật `provideClientHydration()`.
- [ ] Không dùng `window`/`document` trong `ngOnInit` — dùng `afterNextRender`/`DOCUMENT`/`isPlatformBrowser`.
- [ ] Đã test chạy SSR (`ng build && node dist/.../server.mjs`) trước khi deploy.

> **Tóm gọn 1 câu:** Chọn render mode có chọn lọc, bật hydration, né `window`/`document` bừa bãi, và luôn chạy thử server trước khi deploy.

## Tham khảo

- [angular.dev — Server-side rendering](https://angular.dev/guide/ssr)
- [angular.dev — Hydration](https://angular.dev/guide/hydration)
- [angular.dev — Incremental hydration](https://angular.dev/guide/incremental-hydration)
- [Bài 25 — SSR & Hybrid v22](../25-ssr-hybrid-v22/README.md)
