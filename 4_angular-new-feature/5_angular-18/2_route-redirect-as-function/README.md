# Route Redirect as Function

## Tổng quan

Trong Angular 18, `redirectTo` trong route configuration được mở rộng để **hỗ trợ `RedirectFunction`** thay vì chỉ nhận string cố định. Điều này cho phép redirect logic linh hoạt hơn dựa trên runtime conditions như query params, route params, hoặc inject services. Ví von: trước đây biển chỉ đường chỉ có thể ghi sẵn một tên đường cố định; giờ biển signs biết nhìn tình huống rồi mới chỉ — có id thì rẽ phải, thiếu id thì dẫn ra trang báo mất đồ.

> Ghi chú về tên folder: `2_route-redirect-as-function` đang typo `function` (đúng là `function`). Giữ nguyên tên để tránh vỡ link/import, không rename trong tutorial này.

Trước Angular 18, `redirectTo` chỉ chấp nhận một string:
> 📄 **Code ví dụ:** [`examples/01-tong-quan.ts`](examples/01-tong-quan.ts)

Angular 18 cho phép sử dụng function:
> 📄 **Code ví dụ:** [`examples/02-tong-quan.ts`](examples/02-tong-quan.ts)

> **Tóm gọn 1 câu:** `redirectTo` từ v18 nhận được function — biển chỉ đường giờ biết nhìn tình huống thay vì chỉ đọc chữ cố định.

### Signature chính thức (`RedirectFunction`)

> 📄 **Code ví dụ:** [`examples/03-signature-chinh-thuc-redirectfunction.ts`](examples/03-signature-chinh-thuc-redirectfunction.ts)

- Tham số chỉ có 8 fields trên — **không có `parent` / `root` / `route`**. Muốn dữ liệu từ route cha, hãy truyền qua `data` (inherit) hoặc đọc từ injected service, đừng destructure `({ queryParams, route })`.
- Return là `MaybeAsync<string | UrlTree>` — string, `UrlTree` (tạo bằng `router.createUrlTree()` / `inject(Router)`), `Promise` hoặc `Observable` của chúng.
- Function chạy trong injection context nên có thể gọi `inject(...)` trực tiếp.
- Xem: https://angular.dev/api/router/RedirectFunction

## Cấu trúc files

```
2_route-redirect-as-function/
├── src/
│   ├── app/
│   │   ├── app.component.ts              # Root component - navigation links
│   │   ├── config/
│   │   │   └── app.config.ts             # Application config
│   │   ├── components/
│   │   │   ├── home/
│   │   │   │   └── home.component.ts     # Home page
│   │   │   ├── product/
│   │   │   │   └── product.component.ts  # Product detail (lazy loaded)
│   │   │   ├── category/
│   │   │   │   └── category.component.ts # Category (lazy loaded)
│   │   │   └── not-found/
│   │   │       └── not-found.component.ts# 404 page
│   │   └── routes/
│   │       └── app.routes.ts             # Routes với redirect function
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── angular.json
└── package.json
```

## Chi tiết từng file

**Tổng quan 6 file:**

| # | File | Vai trò | Code ví dụ |
|---|------|---------|------------|
| 1 | `src/app/routes/app.routes.ts` | ⭐ Routes với Redirect Function (file cốt lõi) | [04](examples/04-src-app-routes-app-routes-ts-routes-voi.ts) |
| 2 | `src/app/app.component.ts` | Root component — navigation links | [05](examples/05-src-app-app-component-ts-root-component.ts) |
| 3 | `src/app/components/home/home.component.ts` | Home page | [06](examples/06-src-app-components-home-home-component-ts-home.ts) |
| 4 | `src/app/components/product/product.component.ts` | Product detail (lazy loaded) | [07](examples/07-src-app-components-product-product-component-ts-product.ts) |
| 5 | `src/app/components/category/category.component.ts` | Category (lazy loaded) | [08](examples/08-src-app-components-category-category-component-ts-category.ts) |
| 6 | `src/app/components/not-found/not-found.component.ts` | 404 page | [09](examples/09-src-app-components-not-found-not-found-component.ts) |

---

### 1️⃣ `src/app/routes/app.routes.ts` — Routes với Redirect Function ⭐

File cốt lõi — demo cách dùng `redirectTo` với function để redirect linh hoạt dựa trên query params.

> 📄 **Code ví dụ:** [`examples/04-src-app-routes-app-routes-ts-routes-voi.ts`](examples/04-src-app-routes-app-routes-ts-routes-voi.ts)

**Cách hoạt động trong demo:**

| Điều kiện | Kết quả |
|-----------|---------|
| `queryParams['id']` tồn tại | → redirect đến `product-detail` |
| Không có `id` | → log error + redirect đến `not-found` |

**Luật về giá trị return** (`string | UrlTree | Promise<...> | Observable<...>`):

| Return | Ý nghĩa |
|--------|---------|
| String bắt đầu bằng `/` | **Absolute redirect** (vd `/admin/dashboard`) |
| String không có `/` | **Relative redirect** so với route hiện tại (vd `product-detail` trong demo là relative với `/product`) |
| `UrlTree` | Giữ queryParams/fragment hoặc redirect phức tạp — tạo qua `inject(Router).createUrlTree([...])` |

**Lưu ý:**
- `redirectTo` nhận một `RedirectFunction` với param là `Pick<ActivatedRouteSnapshot, 'routeConfig' | 'url' | 'params' | 'queryParams' | 'fragment' | 'data' | 'outlet' | 'title'>` — ví dụ `({ queryParams, params, data, fragment })`
- Route dùng `redirectTo` **không có `component`** và nên kèm `pathMatch: 'full'` khi `path` rỗng để tránh prefix-match lặp vô hạn
- `inject(ErrorHandler)` — có thể inject any service trong redirect function vì chạy trong injection context

---

### 2️⃣ `src/app/app.component.ts` — Root Component

Component gốc hiển thị navigation links và current URL.

> 📄 **Code ví dụ:** [`examples/05-src-app-app-component-ts-root-component.ts`](examples/05-src-app-app-component-ts-root-component.ts)

**Giải thích:**
- Hiển thị navigation menu với các links: Home, Product, Category, 404
- `router-outlet` — placeholder cho routed components
- Hiển thị current URL và Angular version

---

### 3️⃣–6️⃣ Các component con

Bốn component còn lại đều là trang đơn giản, không có logic đặc biệt:

| Component | Nội dung | Code ví dụ |
|-----------|----------|------------|
| `home/home.component.ts` | Home page | [06](examples/06-src-app-components-home-home-component-ts-home.ts) |
| `product/product.component.ts` | Product detail (lazy loaded) | [07](examples/07-src-app-components-product-product-component-ts-product.ts) |
| `category/category.component.ts` | Category (lazy loaded) | [08](examples/08-src-app-components-category-category-component-ts-category.ts) |
| `not-found/not-found.component.ts` | 404 page | [09](examples/09-src-app-components-not-found-not-found-component.ts) |

## Flow navigation

Mục này tóm tắt các đường đi của demo dưới dạng bảng hướng dẫn — đọc từng dòng để biết URL nào đi đến đâu.

```
/product?id=1        → redirectTo function → /product-detail (có id)
/product             → redirectTo function → /not-found (thiếu id, log error)
/category/123        → loadComponent → CategoryComponent
/                    → HomeComponent
/not-mapped-in-router → ** wildcard → NotFoundComponent
```

> **Tóm gọn 1 câu:** Có `id` trong query params thì redirect sang product-detail, thiếu là bị đá sang not-found — đó là cả sức mạnh của redirect function trong demo này.

## Ví dụ khác — Redirect theo Roles

Mục này nói về một use case kinh điển: điều hướng người dùng theo phân quyền.

> 📄 **Code ví dụ:** [`examples/10-vi-du-khac-redirect-theo-roles.ts`](examples/10-vi-du-khac-redirect-theo-roles.ts)

> Sai thường gặp: `redirectTo: ({ queryParams, route }) => ...` — `route` không tồn tại trong `RedirectFunction`. Chỉ destructure 8 fields đã liệt kê ở trên.


## So sánh: String vs Function Redirect

Mục này đặt hai kiểu redirect cạnh nhau để bạn biết khi nào đáng nâng cấp.

| Aspect | String (Trước v18) | Function (v18+) |
|--------|-------------------|-----------------|
| Syntax | `redirectTo: '/path'` | `redirectTo: ({ queryParams }) => ...` |
| Dynamic | Không | Có, dựa trên runtime conditions |
| Service Injection | Không thể | Có thể `inject()` any service |
| Error Handling | Không có | Có thể handle errors trong function |
| Flexibility | Cố định | Linh hoạt theo business logic |

> **Cách đọc bảng này:** mỗi dòng là một khía cạnh — cột giữa là biển chỉ đường "in sẵn", cột phải là biển "đọc tình huống". Dòng Dynamic và Service Injection là khác biệt đáng giá nhất.

> **Tóm gọn 1 câu:** Function redirect mở khóa dynamic logic, inject service và error handling — những thứ string redirect trước đây làm không nổi.

## RedirectFunction và Guard — đã có redirect function thì còn cần guard nữa không?

Câu trả lời ngắn: **không nhất thiết, nhưng chúng giải quyết 2 vấn đề khác nhau.**

- `RedirectFunction` (qua `redirectTo`) — điều hướng **tĩnh theo cấu trúc route**: chỉ chạy khi route được match, không phụ thuộc trạng thái runtime (đăng nhập, quyền, dữ liệu...). Dùng cho đổi URL, alias, gom nhóm route.
- Guard (`CanActivateFn`, `CanMatchFn`...) — điều khiển theo **điều kiện runtime**: quyết định route *có được phép truy cập hay không*. Nếu cần redirect có điều kiện (chưa đăng nhập → `/login`, không có quyền → `/403`), guard là công cụ đúng.

```ts
// Guard trả về UrlTree = redirect động CÓ điều kiện
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isLoggedIn()) return true;
  return router.createUrlTree(['/login']);
};
```

Bảng chọn nhanh:

| Tình huống | Cần gì |
|---|---|
| URL cũ → URL mới, cố định | chỉ `redirectTo` (string) |
| Redirect động theo param, không cần kiểm tra điều kiện | `RedirectFunction` |
| Chưa đăng nhập / hết quyền / dữ liệu thay đổi → phải chặn | **guard** (trả `false` hoặc `UrlTree`) |
| Chỉ cho match route khi thỏa điều kiện (tránh load module) | `CanMatchFn` (Angular 15.1+) |

Những điểm hay nhầm:

1. **`redirectTo` không phải là bảo mật.** Route config là tĩnh — ai cũng vào được nếu không có guard kiểm tra. Guard mới là lớp chặn thực sự.
2. Guard trả `false` → điều hướng bị **hủy** (đứng yên trang hiện tại); trả `UrlTree` → **redirect** sang URL đó. Muốn redirect kèm điều kiện thì guard phải trả `UrlTree`, không phải `false`.
3. Guard có thể trả `Promise`/`Observable` (`MaybeAsync<boolean | UrlTree>`) để chờ kiểm tra đăng nhập trước khi quyết định.
4. Từ Angular 17.1+, tham số của `RedirectFunction` là `PartialMatchRouteSnapshot` (snapshot một phần), không phải `ActivatedRouteSnapshot` đầy đủ như code cũ.

> **Tóm gọn 1 câu:** `RedirectFunction` thay được string redirect và redirect theo param, nhưng redirect phụ thuộc điều kiện runtime (auth, permission) vẫn **phải dùng guard** — nó không thay thế được.

## Lợi ích

1. **Dynamic routing** — Redirect logic dựa trên runtime conditions thay vì hard-coded
2. **Service injection** — Có thể inject any service trong redirect function
3. **Better UX** — Graceful error handling và conditional redirects
4. **Cleaner code** — Loại bỏ conditional logic trong Guards, tập trung vào redirect function

> **Tóm gọn 1 câu:** Redirect logic sống ngay trong routes — linh hoạt theo runtime, gọn Guards, UX mượt hơn.

## Yêu cầu

- Angular 18+
- Node.js 18+

## Tài liệu tham khảo

- [RedirectFunction API](https://angular.dev/api/router/RedirectFunction)
- [Angular Router Official Guide](https://angular.dev/guide/routing)
- [Syncfusion - What's New in Angular 18](https://www.syncfusion.com/blogs/post/whats-new-in-angular-18)