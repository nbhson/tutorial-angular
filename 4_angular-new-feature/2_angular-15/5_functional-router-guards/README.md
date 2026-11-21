# Functional Router Guards (Angular 15)

> Functional router guards giúp giảm boilerplate code, thay thế class-based guards bằng functions đơn giản.

Ví von cho dễ hình dung: class guard như lập hồ sơ đăng ký cả một tổ chức chỉ để chặn một cửa; functional guard là một chú rém gọn gàng đứng cửa, hỏi đáp xong là xong việc.

## Trước Angular 15

Mục này cho thấy cách cũ: tạo class, thêm decorator, inject service... chỉ để viết một điều kiện chặn route.

> 📄 **Code ví dụ:** [`examples/01-truoc-angular-15.ts`](examples/01-truoc-angular-15.ts)

## Sau Angular 15

Mục này cho thấy cách mới: một function thuần, kèm best practice quan trọng khi cần redirect.

> Best practice official: nếu cần redirect, trả về `UrlTree`/`RedirectCommand`,
> không `navigate()` rồi `return false`. Docs: https://angular.dev/guide/routing/route-guards

> 📄 **Code ví dụ:** [`examples/02-sau-angular-15.ts`](examples/02-sau-angular-15.ts)

> **Tóm gọn 1 câu:** Guard giờ chỉ là một function trả true/false (hoặc `UrlTree`) — hết cảnh lập cả class chỉ để chặn một cửa.

## Ví dụ thực tế

Mục này đi qua ba guard hay gặp nhất trong app thật: kiểm tra đăng nhập, kiểm tra quyền, và chặn rời trang.

### 1. Auth Guard

> 📄 **Code ví dụ:** [`examples/03-1-auth-guard.ts`](examples/03-1-auth-guard.ts)

### 2. Role Guard

> 📄 **Code ví dụ:** [`examples/04-2-role-guard.ts`](examples/04-2-role-guard.ts)

### 3. Deactivate Guard

> 📄 **Code ví dụ:** [`examples/05-3-deactivate-guard.ts`](examples/05-3-deactivate-guard.ts)

## So sánh

Mục này đặt class guard cạnh functional guard trên 5 tiêu chí — đọc từng dòng để thấy functional thắng ở đâu.

| Feature | Class Guard | Functional Guard |
|---------|-------------|------------------|
| Boilerplate | Nhiều (class, decorator, constructor) | Ít (function) |
| Tree-shakable | ❌ Không | ✅ Có |
| Readability | Trung bình | Cao |
| Test | Dễ (class instance) | Dễ (function call) |
| DI | Constructor injection | `inject()` function |

> **Cách đọc bảng này:** so ngang từng dòng giữa hai cách; dấu ✅/❌ cho biết cách nào có lợi điểm đó. Ví dụ dòng "Boilerplate": functional chỉ cần một function thay cho class + decorator + constructor.

> **Tóm gọn 1 câu:** Functional guard gọn chữ hơn, tree-shakable hơn, và vẫn dễ test như cũ — class guard giờ chỉ còn lý do để backward compatible.

## Flow Diagram

Sơ đồ dưới đây vẽ "quy trình tuyển người gác cổng" theo hai cách — cách mới bỏ đi hai bước hành chính.

```
Class Guard:
  Class → Injectable → Constructor → canActivate()

Functional Guard:
  Function → inject() → return boolean
```

## Best Practices

Mục này là "quy tắc gác cổng" — viết guard vừa gọn vừa đúng chuẩn v15.

1. **Ưu tiên functional guards** – Code gọn hơn
2. **Sử dụng `inject()`** – Trong functional guards
3. **Extract logic** – Tách business logic ra services
4. **Test cả hai** – Functional guards vẫn test được
5. **Đủ bộ functional equivalents** – `CanActivateFn`, `CanActivateChildFn`, `CanMatchFn`, `CanDeactivateFn<T>`, `ResolveFn<T>`; class/`InjectionToken` guards đã deprecated (PR #47924). Xem: https://angular.dev/api/router

> **Tóm gọn 1 câu:** Functional guard là "chú rém gác cổng" thế hệ mới: gọn code, tree-shakable, dùng `inject()` lấy service — và class guard đã bị deprecated.

---

**Summary**: Functional router guards giúp giảm boilerplate code trong routing guards. Sử dụng `inject()` function thay vì constructor injection, code gọn hơn và tree-shakable hơn. Router v15 còn auto-unwrap `default export` khi lazy-load.