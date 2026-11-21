# 5. `Injector.destroy()` (mới v20 — #60054, `DestroyableInjector`)

> Nguồn: https://angular.dev/api/core/Injector — `Injector.create()` với
> `parent: EnvironmentInjector` tạo ra injector có `destroy()`.
> Sau `destroy()`: injector bị disposed, **không reuse**, mọi `get()` sau đó ném lỗi.
> `ngOnDestroy` của các service đã khởi tạo được gọi tự động.

## Tổng quan

Mục này nói về `Injector.destroy()` — API chủ động dọn dẹp injector từ v20. Đọc để biết cách giải phóng resources đúng cách, tránh memory leak.

Angular 20 giới thiệu `Injector.destroy()` — cho phép **huỷ bỏ injector và tất cả các dependencies** mà nó quản lý một cách chủ động. Đây là API mới trong DI (Dependency Injection) system, giải quyết vấn đề "memory leak" khi cần cleanup resources một cách imperative.

Ví von: injector giống như một căn phòng chứa đồ dùng (services). Trước đây bạn không có chìa khóa đóng cửa — đồ cứ nằm đó mãi (memory leak). Giờ `destroy()` chính là chìa khóa khóa cửa: một lượt là mọi đồ trong phòng (ngOnDestroy của từng service) được dọn sạch.

> **Tóm gọn 1 câu:** `Injector.destroy()` = chìa khóa khóa cửa injector — dọn sạch mọi service con một lượt, hết cảnh memory leak.

## API mới

> 📄 **Code ví dụ:** [`examples/01-api-moi.ts`](examples/01-api-moi.ts)

## Tại sao cần feature này?

Mục này liệt kê các nỗi đau khi cleanup injector trước v20 — nền để hiểu vì sao API này đáng giá.

Trước Angular 20, việc cleanup injector cực kỳ khó khăn:

| Vấn đề | Giải thích |
|---|---|
| **Memory leak** | Injector cũ không có cách destroy tự động |
| **Manual cleanup** | Phải gọi `ngOnDestroy` thủ công cho từng service |
| **Nested injectors** | Không có cách cleanup subtree dependencies |
| **Component-scoped DI** | Injector tự destroy khi component unmount, nhưng imperative injector không có |

> **Cách đọc bảng này:** mỗi dòng là một nỗi đau của thế hệ injector cũ; cả bốn đều được `destroy()` giải quyết một lần — đọc để nhận ra vấn đề bạn đang gặp thuộc dòng nào.

`Injector.destroy()` giải quyết tất cả vấn đề này bằng một API đơn giản.

## Ví dụ thực tế

### 1. Basic Usage

> 📄 **Code ví dụ:** [`examples/02-1-basic-usage.ts`](examples/02-1-basic-usage.ts)

### 2. Component with Custom Injector

> 📄 **Code ví dụ:** [`examples/03-2-component-with-custom-injector.ts`](examples/03-2-component-with-custom-injector.ts)

### 3. Dynamic Component Lifecycle

> 📄 **Code ví dụ:** [`examples/04-3-dynamic-component-lifecycle.ts`](examples/04-3-dynamic-component-lifecycle.ts)

### 4. Scoped Service Cleanup

> 📄 **Code ví dụ:** [`examples/05-4-scoped-service-cleanup.ts`](examples/05-4-scoped-service-cleanup.ts)

## So sánh trước và sau Angular 20

### Trước Angular 20

> 📄 **Code ví dụ:** [`examples/06-truoc-angular-20.ts`](examples/06-truoc-angular-20.ts)

### Sau Angular 20

> 📄 **Code ví dụ:** [`examples/07-sau-angular-20.ts`](examples/07-sau-angular-20.ts)

**Lợi ích:**
- ✅ API đơn giản: `injector.destroy()`
- ✅ Tự động cleanup tất cả dependencies
- ✅ Gọi `ngOnDestroy` cho tất cả services
- ✅ Prevent memory leak
- ✅ Works với nested injectors

## Flow chi tiết

```
Injector.create({ providers: [...] })
        │
        ▼
Tạo dependency graph
        │
        ▼
injector.get(ServiceA) → Khởi tạo ServiceA
injector.get(ServiceB) → Khởi tạo ServiceB
        │
        ▼
injector.destroy()
        │
        ▼
ServiceB.ngOnDestroy() → Cleanup resources
ServiceA.ngOnDestroy() → Cleanup resources
        │
        ▼
Injector bị dispose, không thể reuse
```

## Các use case phổ biến

Mục này liệt kê 4 tình huống thực tế cần `Injector.destroy()` — từ plugin system đến lazy-loaded feature.

### 1. Plugin System

> 📄 **Code ví dụ:** [`examples/08-1-plugin-system.ts`](examples/08-1-plugin-system.ts)

### 2. Test Isolation

> 📄 **Code ví dụ:** [`examples/09-2-test-isolation.ts`](examples/09-2-test-isolation.ts)

### 3. Dynamic Form Fields

> 📄 **Code ví dụ:** [`examples/10-3-dynamic-form-fields.ts`](examples/10-3-dynamic-form-fields.ts)

### 4. Lazy-loaded Feature Modules

> 📄 **Code ví dụ:** [`examples/11-4-lazy-loaded-feature-modules.ts`](examples/11-4-lazy-loaded-feature-modules.ts)

## Best practices

1. **Luôn gọi `destroy()`** khi không cần injector nữa
2. **Store injectors** trong Map hoặc array để dễ manage
3. **Implement `ngOnDestroy`** trong tất cả services có resources
4. **Dùng custom injector** cho scoped dependencies
5. **Test cleanup** bằng cách verify `ngOnDestroy` được gọi

> **Tóm gọn 1 câu:** Injector tạo tay thì phải destroy tay — một lệnh `destroy()` thay cho việc gọi `ngOnDestroy` từng service.

## Chạy thử

Mục này hướng dẫn chạy demo để xem injector lifecycle hoạt động.

> 📄 **Code ví dụ:** [`examples/12-chay-thu.sh`](examples/12-chay-thu.sh)

Mở `http://localhost:4200` để xem injector lifecycle hoạt động.