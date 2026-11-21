# Day 13: Router — navigation, guards, lazy loading

## Muc tieu

- Cau hinh router voi `provideRouter` va `Routes`.
- Hieu route params, query params, `ActivatedRoute`, `routerLink`.
- Dung lazy loading voi `loadChildren` / `loadComponent`.
- Bao ve route voi functional guards (`CanActivateFn`, `CanMatchFn`).
- Xu ly redirects, wildcard 404, title per-route.
- So sanh voi React Router v7.

## Khoi niem coi loi

Mục này nói về phần "xương sống" của SPA: định nghĩa URL nào mở màn hình nào. Đọc để nắm bộ khung route cơ bản trước khi vào guards và lazy loading.

### Cau hinh co ban

Hãy hình dung routes như một "cuốn danh bạ" của app: URL là tên người cần gặp, `component` là nơi họ ngồi. Bảng config dưới đây chính là cuốn danh bạ đó.

> 📄 **Code ví dụ:** [`examples/01-cau-hinh-co-ban.ts`](examples/01-cau-hinh-co-ban.ts)

> 📄 **Code ví dụ:** [`examples/02-cau-hinh-co-ban.ts`](examples/02-cau-hinh-co-ban.ts)

> 📄 **Code ví dụ:** [`examples/03-cau-hinh-co-ban.html`](examples/03-cau-hinh-co-ban.html)

> **Tóm gọn 1 câu:** Router hoạt động từ 3 mảnh: bảng `Routes` định nghĩa đường, `provideRouter` cấp phát cho app, và `<router-outlet>` là mảnh đất hiển thị component.

## Vi du chi tiet

Mục này gồm 6 ví dụ theo đúng thứ tự bạn sẽ gặp khi làm thật: đọc params từ URL, query params, lazy loading, guards, redirect + title, và nested routes.

### 1. Route params — doc id tu URL

> 📄 **Code ví dụ:** [`examples/04-1-route-params-doc-id-tu-url.ts`](examples/04-1-route-params-doc-id-tu-url.ts)

**Snapshot vs observable**: `snapshot` chi doc 1 lan — khong cap nhat khi navigate tu `/users/1` sang `/users/2` (component bi reuse). Neu can phan ung thay doi, dung observable:

> 📄 **Code ví dụ:** [`examples/05-1-route-params-doc-id-tu-url.ts`](examples/05-1-route-params-doc-id-tu-url.ts)

### 2. Query params

> 📄 **Code ví dụ:** [`examples/06-2-query-params.ts`](examples/06-2-query-params.ts)

### 3. Lazy loading

> 📄 **Code ví dụ:** [`examples/07-3-lazy-loading.ts`](examples/07-3-lazy-loading.ts)

> 📄 **Code ví dụ:** [`examples/08-3-lazy-loading.ts`](examples/08-3-lazy-loading.ts)

### 4. Functional guards (v15+)

> 📄 **Code ví dụ:** [`examples/09-4-functional-guards-v15.ts`](examples/09-4-functional-guards-v15.ts)

> 📄 **Code ví dụ:** [`examples/10-4-functional-guards-v15.ts`](examples/10-4-functional-guards-v15.ts)

Guard khac thuong dung:

- `CanActivateFn`: cho phep/denied truy cap.
- `CanMatchFn`: quyet dinh route co duoc match khong (dung cho feature flag).
- `CanDeactivateFn`: canh bao khi roi trang co du lieu chua luu.
- `ResolveFn`: tai du lieu truoc khi vao route.

Ví von dễ hiểu: guards giống như các chốt bảo vệ ở các cửa khác nhau của tòa nhà — có chốt kiểm tra vé trước khi vào (`CanActivateFn`), chốt quyết định cửa đó có mở không (`CanMatchFn`), chốt giữ người lại nếu còn đồ quên (`CanDeactivateFn`), và nhân viên chuẩn bị sẵn đồ trong phòng trước khi khách vào (`ResolveFn`).

> 📄 **Code ví dụ:** [`examples/11-4-functional-guards-v15.ts`](examples/11-4-functional-guards-v15.ts)

### 5. Redirect + title

> 📄 **Code ví dụ:** [`examples/12-5-redirect-title.ts`](examples/12-5-redirect-title.ts)

Tu v14, `title` la thuoc tinh route san co — khong can TitleService + resolver nua.

### 6. Nested routes + auxiliary outlet

> 📄 **Code ví dụ:** [`examples/13-6-nested-routes-auxiliary-outlet.html`](examples/13-6-nested-routes-auxiliary-outlet.html)

> 📄 **Code ví dụ:** [`examples/14-6-nested-routes-auxiliary-outlet.ts`](examples/14-6-nested-routes-auxiliary-outlet.ts)

> 📄 **Code ví dụ:** [`examples/15-6-nested-routes-auxiliary-outlet.html`](examples/15-6-nested-routes-auxiliary-outlet.html)

## So sanh Angular vs React

| Khai niem | Angular | React Router v7 |
|---|---|---|
| Khai bao route | `Routes` array + `provideRouter` | `<Routes>` + `<Route path>` hoac `createBrowserRouter` |
| Link | `<a routerLink="/path">` | `<Link to="/path">` |
| Params | `ActivatedRoute` / route input binding | `useParams()` hook |
| Query params | `useQueryParams` cua ActivatedRoute / `router.navigate` | `useSearchParams()` |
| Guards | `CanActivateFn` | Navigate trong `loader` / `<ProtectedRoute>` wrapper |
| Lazy loading | `loadComponent` / `loadChildren` | `lazy(() => import('./x'))` + `Suspense` |
| 404 | `path: '**'` | `path="*"` |
| Nested routes | `children` + `<router-outlet>` | `<Route children>` + `<Outlet>` |

> **Cách đọc bảng này:** mỗi dòng là một việc khi điều hướng (đặt link, đọc params, chặn truy cập...); so ngang để thấy Angular giải quyết bằng config/decorator còn React bằng hook/wrapper.

> 📄 **Code ví dụ:** [`examples/16-so-sanh-angular-vs-react.tsx`](examples/16-so-sanh-angular-vs-react.tsx)

Diem giong: ca 2 deu dung route config dang cay (array hoac JSX). Diem khac: Angular guards la first-class, React phai tu viet wrapper/loader; Angular lazy loading dua tren `loadComponent` gan giong React lazy.

> **Tóm gọn 1 câu:** Cả hai router đều là "cây đường đi" — nhưng Angular cho bạn guards và lazy loading như hàng hạng sẵn, React thì bạn tự dựng khung.

## Loi thuong gap

### 1. Component bi reuse khi chi doi params

Di tu `/users/1` sang `/users/2`, component khong bi destroy/recreate. Bo qua `ngOnInit` thu 2. Fix: dung input binding (v16+) hoac subscribe `paramMap`.

### 2. Wildcard route khong nam cuoi

Router match theo thu tu khai bao. Neu `path: '**'` dung truoc cac route khac, no an het moi request. Luon dat wildcard cuoi cung.

### 3. Quen `<router-outlet />`

Route da match nhung man hinh trang -> template cua root component thieu `<router-outlet />`.

### 4. `href` thay vi `routerLink`

> 📄 **Code ví dụ:** [`examples/17-4-href-thay-vi-routerlink.html`](examples/17-4-href-thay-vi-routerlink.html)

### 5. Guard return sai kieu

`CanActivateFn` co the return `boolean`, `UrlTree`, hoac `Observable/ Promise` cua chung. Return `false` chi la chan khong redirect — user bi tre o trang cu. Dung `router.createUrlTree(...)` de redirect co kiem soat.

### 6. Lazy route hong khi build production

Nguyen nhan thuong gap: trong `loadComponent` return sai export name hoac file khong compile. Kiem tra log cua `ng build` va chac chan export la class component.

> **Tóm gọn 1 câu:** Đa số lỗi router đến từ ba chỗ: component bị reuse khi đổi params, thứ tự khai báo route (wildcard phải nằm cuối), và thiếu `<router-outlet>`.

## Best practices

1. **Dung `withComponentInputBinding()`** de params thanh input, tranh snapshot stale.
2. **Lazy loading theo feature**, khong lazy tung component nho (thieu qua it code thi khong loi ich).
3. **Title moi route** dung thuoc tinh `title`, ket hop `TitleStrategy` neu can format chung.
4. **Guard la pure function inject dependencies** qua `inject()` — de test.
5. **404 route cuoi cung** va co nut quay ve trang chu.
6. **Doi tu `snapshot` sang observable** khi params/query co the doi trong vong doi component.

> **Tóm gọn 1 câu:** Bật input binding, lazy theo feature, đặt 404 cuối cùng, guard viết thuần function — đó là bộ "nếp nhà" của router lành mạnh.

## Bai tap

1. **Bai 1**: Xay dung 3 trang: Home, Users (list tu JSONPlaceholder), User Detail. Navigation giua cac trang, params id qua URL.

2. **Bai 2**: Them `authGuard` cho trang Settings. Chua login thi redirect ve `/login?returnUrl=...`; sau login quay lai dung trang truoc.

3. **Bai 3**: Lazy load toan bo route Settings + Admin. Verify chunk rieng trong tab Network (build prod: `ng build`).

4. **Bai 4**: Dung `CanDeactivateFn` canh bao khi roi trang form co du lieu chua luu (confirm dialog).

## Reference

- [Routing — Angular.dev](https://angular.dev/guide/routing)
- [Router API](https://angular.dev/api/router/Router)
- [Guards & resolvers](https://angular.dev/guide/routing/route-guards)
- [Lazy loading](https://angular.dev/guide/routing/lazy-loading)
- [Router title](https://angular.dev/guide/routing/setting-title)
