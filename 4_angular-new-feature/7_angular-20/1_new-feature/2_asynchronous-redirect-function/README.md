# 2. Asynchronous Redirect Function (mới v20 — #60863)

> Đính chính: `redirectTo` dạng **sync function đã có từ trước**.
> Mới trong v20 chỉ là **async** (`Promise<UrlTree|string>` | `Observable<UrlTree|string>`) — #60863.
> `inject()` chỉ dùng được **bên trong injection context** của redirect function.
> Nguồn: https://github.com/angular/angular/releases/tag/20.0.0

## Tổng quan

Mục này nói về việc cho phép `redirectTo` trả về Promise/Observable từ v20. Đọc để biết cách redirect "hỏi ý" runtime (auth, feature flag) thay vì cứng nhắc như trước.

Angular 20 cho phép `redirectTo`/`RedirectFn` trả về **async** (`Promise`|`Observable`), giúp xử lý **dynamic redirects** dựa trên runtime conditions (auth state, feature flags, user roles...) mà không cần_guard hay extra component.

Ví von: trước đây biển chỉ đường chỉ có thể in sẵn từ đầu (sync); giờ nhân viên gác cổng có thể gọi điện hỏi phòng bảo vệ (API/auth) rồi mới chỉ đường — chính xác theo tình huống thực tế.

## API mới

Mục này đưa ra khuôn API của async redirect kèm ghi chú bối cảnh injection. Đọc để thấy chữ ký trước khi hiểu vì sao cần nó.

> 📄 **Code ví dụ:** [`examples/01-api-moi.ts`](examples/01-api-moi.ts)

> 📄 **Code ví dụ:** [`examples/02-api-moi.ts`](examples/02-api-moi.ts)

> Caveat: `inject(Router)` / `inject(Service)` chỉ hợp lệ vì redirect function
> được gọi trong injection context của Router. Không gọi `inject()` ngoài function
> hoặc sau `await` tách context.

**Thay đổi so với trước:**

| Trước (đã có sync fn) | Mới v20 (#60863) |
|---|---|
| `redirectTo: 'login'` (string) + sync `() => string \| UrlTree` | `redirectTo: () => Promise \| Observable<string \| UrlTree>` |

> **Cách đọc bảng này:** bảng 2 ô so sánh "biển chỉ đường tĩnh" (trước) với "chỉ đường động có thể chờ API" (v20) — điểm khác duy nhất là giá trị trả về được phép async.

> **Tóm gọn 1 câu:** Từ v20, `redirectTo` được phép `await` — biển chỉ đường giờ có thể hỏi API trước khi chỉ.

## Tại sao cần feature này?

Mục này nêu các "đường vòng" phải đi trước v20 khi muốn redirect động. Đọc để thấy async redirect cắt giảm bao nhiêu boilerplate.

Trước v20, `redirectTo` đã nhận **string cố định + sync function**. Nếu bạn muốn redirect động dựa trên auth state hoặc API response, bạn phải:

1. Tạo **Guard** với `canActivate` → phức tạp, nhiều boilerplate
2. Tạo **Component trung gian** chỉ để redirect → waste

Angular 20 giải quyết vấn đề này bằng cách cho phép `redirectTo` là một **async function** inject dependencies và trả về Observable.

## Ví dụ thực tế

Mục này trình bày cấu hình thật của demo (route + service + guard) để thấy async redirect ghép vào đâu. Đọc cùng mục Flow bên dưới.

### 1. Route Config (`app.routes.ts`)

> 📄 **Code ví dụ:** [`examples/03-1-route-config-app-routes-ts.ts`](examples/03-1-route-config-app-routes-ts.ts)

### 2. AuthService (`services/auth.service.ts`)

> 📄 **Code ví dụ:** [`examples/04-2-authservice-services-auth-service-ts.ts`](examples/04-2-authservice-services-auth-service-ts.ts)

### 3. Auth Guard (`guards/auth.guard.ts`)

> 📄 **Code ví dụ:** [`examples/05-3-auth-guard-guards-auth-guard-ts.ts`](examples/05-3-auth-guard-guards-auth-guard-ts.ts)

## Flow chi tiết

Mục này lần theo từng bước một navigation bị redirect động xử lý — từ lúc user mở URL tới lúc Router điều hướng. Đọc để nắm thứ tự gọi.

- Sơ đồ ASCII các bước async redirect: từ user mở /dashboard tới lúc Router navigate theo UrlTree.

> 📄 **Sơ đồ:** [`examples/14-flow-async-redirect.txt`](examples/14-flow-async-redirect.txt)

## So sánh trước và sau Angular 20

### Trước v20: chỉ redirect cứng + sync fn

> 📄 **Code ví dụ:** [`examples/06-truoc-v20-chi-redirect-cung-sync-fn.ts`](examples/06-truoc-v20-chi-redirect-cung-sync-fn.ts)

### Mới v20 (#60863): async redirect + Promise ví dụ

> 📄 **Code ví dụ:** [`examples/07-moi-v20-60863-async-redirect-promise-vi-du.ts`](examples/07-moi-v20-60863-async-redirect-promise-vi-du.ts)

**Lợi ích:**
- ✅ Không cần Guard cho simple redirects
- ✅ Không cần Component trung gian
- ✅ `inject()` được (trong injection context — không gọi sau `await` tách context)
- ✅ Hỗ trợ `Promise` và `Observable` (mới v20 #60863)
- ✅ Code gọn hơn, dễ maintain

### Ví dụ Promise (mới v20)

> 📄 **Code ví dụ:** [`examples/08-vi-du-promise-moi-v20.ts`](examples/08-vi-du-promise-moi-v20.ts)

## Các use case phổ biến

### 1. Auth-based redirect

> 📄 **Code ví dụ:** [`examples/09-1-auth-based-redirect.ts`](examples/09-1-auth-based-redirect.ts)

### 2. Feature flag redirect

> 📄 **Code ví dụ:** [`examples/10-2-feature-flag-redirect.ts`](examples/10-2-feature-flag-redirect.ts)

### 3. Role-based redirect

> 📄 **Code ví dụ:** [`examples/11-3-role-based-redirect.ts`](examples/11-3-role-based-redirect.ts)

### 4. A/B Testing redirect

> 📄 **Code ví dụ:** [`examples/12-4-a-b-testing-redirect.ts`](examples/12-4-a-b-testing-redirect.ts)

## So sánh với Guard approach

| Aspect | Guard (trước) | Redirect Function (sau) |
|---|---|---|
| Boilerplate | Nhiều (guard file + config) | Ít (inline function) |
| Maintainability | Phân tán | Tập trung ở routes |
| Reusability | Cao (guard tái sử dụng) | Thấp (inline) |
| Complexity | Phù hợp logic phức tạp | Phù hợp simple redirect |
| Test | Dễ test độc lập | Test qua integration |

> **Cách đọc bảng này:** mỗi dòng là một tiêu chí chọn giữa Guard và redirect function; hai dòng "Reusability" và "Complexity" cho biết ranh giới: logic đơn giản inline, logic phức tạp/kéo dài vẫn nên dùng Guard.

## Best practices

1. **Dùng redirect function** cho simple redirects (auth, role-based)
2. **Dùng Guard** cho logic phức tạp (validate permissions, audit logging)
3. **Kết hợp cả hai** khi cần: redirect function cho routing decision + guard cho protection

> **Tóm gọn 1 câu:** Redirect async thay Guard cho các redirect đơn giản; logic phức tạp vẫn giao cho Guard — chọn đúng "công cụ đúng tay".

## Chạy thử

Mục này hướng dẫn chạy demo để xem redirect async hoạt động thực tế.

> 📄 **Code ví dụ:** [`examples/13-chay-thu.sh`](examples/13-chay-thu.sh)

Mở `http://localhost:4200/dashboard` để xem redirect logic hoạt động.

> **Tóm gọn 1 câu:** Đây là project Angular hoàn chỉnh — `npm install && ng serve` rồi mở `/dashboard`, Router sẽ gọi async redirect để quyết định đưa bạn về `/login` hay `/user`.

## Reference URL chính thức

- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0)
- [Async redirect PR #60863](https://github.com/angular/angular/pull/60863)
- [`Routes` / `redirectTo` — Angular API](https://angular.dev/api/router/Routes)
- [Configuring the router — Angular guide](https://angular.dev/guide/routing/common-router-tasks)
