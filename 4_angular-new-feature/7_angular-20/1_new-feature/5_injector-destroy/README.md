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

Mục này đưa ra chữ ký `Injector.create()` + `destroy()`. Đọc để thấy cách tạo một injector tự dọn được.

> 📄 **Code ví dụ:** [`examples/01-api-moi.ts`](examples/01-api-moi.ts)

> **Tóm gọn 1 câu:** Tạo injector qua `Injector.create({ parent: EnvironmentInjector, providers })` rồi gọi `.destroy()` khi xong — một lệnh dọn cả subtree.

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

## Injector nào destroy instance nào? — ownership theo scope

> **Câu hỏi thường gặp:** "Service có `providedIn: 'root'` thì `destroy()` có giết được không?" — Không. `destroy()` chỉ gọi `ngOnDestroy` của những service mà **chính injector đó instantiate và record** trong instance graph của nó. Instance resolve xuyên qua parent (root) thuộc scope khác — không đụng tới. Muốn destroy được thì phải scope service vào injector con: qua providers array (`{ provide: Svc, useClass: Svc }` shadow lên root) hoặc `providedIn: 'any'` (mỗi injector tự tạo + record bản riêng).

Cơ chế "instance riêng theo scope" không phải mới — bạn đã dùng nó hằng ngày với component và feature module, chỉ dòng cuối là lạ:

| Scope | Instance | Ai kill | Quên chưa từng |
|---|---|---|---|
| Mỗi component có `providers: [Svc]` | mỗi component một bản riêng | framework | không |
| Feature module lazy | một bản riêng | framework | không |
| `Injector.create()` tay | một bản riêng | **bạn** — v20 mới cho chìa | ← mới mỗi chỗ này |

> **Tóm gọn 1 câu:** Không phải "destroy không giết được service" — mà "destroy chỉ giết instance thuộc scope của bạn"; lifetime và ownership là một, không thể vừa đòi singleton toàn cục vừa đòi tắt lúc mình muốn.

## Ví dụ thực tế

Mục này gom các snippet dùng `destroy()` theo từng ngữ cảnh — cơ bản, component-scoped, dynamic, scoped service. Đọc để chọn mẫu gần với bài toán của bạn.

### 1. Basic Usage

> 📄 **Code ví dụ:** [`examples/02-1-basic-usage.ts`](examples/02-1-basic-usage.ts)

### 2. Component with Custom Injector

> 📄 **Code ví dụ:** [`examples/03-2-component-with-custom-injector.ts`](examples/03-2-component-with-custom-injector.ts)

### 3. Dynamic Component Lifecycle

> 📄 **Code ví dụ:** [`examples/04-3-dynamic-component-lifecycle.ts`](examples/04-3-dynamic-component-lifecycle.ts)

### 4. Scoped Service Cleanup

> 📄 **Code ví dụ:** [`examples/05-4-scoped-service-cleanup.ts`](examples/05-4-scoped-service-cleanup.ts)

## So sánh trước và sau Angular 20

Mục này đối chiếu code cleanup injector trước và sau khi có `destroy()`. Đọc để thấy số dòng dọn dẹp giảm thế nào.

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

Mục này mô tả vòng đời injector — tạo, khởi tạo service, rồi destroy theo thứ tự ngược. Đọc để hiểu tại sao `ngOnDestroy` chạy B rồi mới tới A.

- Sơ đồ ASCII vòng đời injector: tạo dependency graph, khởi tạo service, destroy theo thứ tự ngược.

> 📄 **Sơ đồ:** [`examples/13-flow-vong-doi-injector.txt`](examples/13-flow-vong-doi-injector.txt)

## `destroy()` thật sự làm gì bên trong service?

> `destroy()` **không phải máy tẩy não**: không null field, không đóng băng object, không auto-unsubscribe hay auto-remove listener. Nó chỉ làm 3 việc cơ chế: (1) gọi `ngOnDestroy` của các service đã tạo theo **thứ tự ngược** với lúc khởi tạo, (2) chạy hàng đợi `DestroyRef.onDestroy` đã đăng ký trong context của injector, (3) đánh dấu injector disposed — `get()` sau đó ném lỗi. Những gì bạn **chưa đăng ký teardown** thì vẫn sống nguyên:

| Bên trong service | Chuyện gì xảy ra sau `injector.destroy()` |
|---|---|
| `ngOnDestroy()` | ✅ Được gọi — 1 lần duy nhất, đúng lúc destroy |
| `DestroyRef.onDestroy` callbacks | ✅ Được gọi |
| `effect()` tạo trong context injector (`runInContext`) | ✅ Bị teardown — effect ngưng chạy |
| Subscription qua `takeUntilDestroyed(destroyRef)` | ✅ Completed |
| Subscription thường (`this.sub = interval(...).subscribe()`) | 💀 VẪN CHẠY — interval tick mãi, callback mutate service "đã chết" (zombie), và nó giữ reference ngược nên GC không dọn được |
| Signal / WritableSignal fields | 💓 VẪN HOẠT ĐỘNG — `.get()`, `.set()`, computed chain không hề hấn gì. Signal không có khái niệm "destroy"; chỉ consumer (effect) mới chết |
| `addEventListener`, `setInterval`, WebSocket, chart instance | 💀 Còn sống nếu bạn không teardown trong `ngOnDestroy` |
| Closures/methods mà nơi khác đang giữ reference | 💀 Gọi được bình thường, state mutated được |
| Bản thân object service | 💀 Sống nếu còn ai tham chiếu (component giữ, listener giữ...), chết thật khi GC reach tới |

Hệ quả: `destroy()` là **cooperative** — nó gõ chuông bế mạc (`ngOnDestroy` + DestroyRef queue), ai đăng ký dọn gì thì dọn, ai quên thì service "chết" mà interval vẫn tick. Guarantee thật đến từ kỷ luật viết `ngOnDestroy` + test verify cleanup (xem Best practices).

> **Tóm gọn 1 câu:** `destroy()` chạy teardown *bạn đã đăng ký*, không tự bịa ra cách dọn giúp bạn — quên unsubscribe là có zombie.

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

Mục này hướng dẫn kiểm chứng vòng đời injector. **Lưu ý:** folder này chỉ chứa thư mục `examples/` (snippet), **không có `package.json`** — hãy chép code vào một project Angular 20 rồi chạy để xem `ngOnDestroy` được gọi khi `destroy()`.

> 📄 **Script tham khảo (chỉ đúng khi đã có project):** [`examples/12-chay-thu.sh`](examples/12-chay-thu.sh)

- Lệnh chạy: tạo project Angular 20, chép snippet từ `examples/` vào rồi `npm install` + `ng serve`.

> 📄 **Code ví dụ:** [`examples/14-chay-thu.sh`](examples/14-chay-thu.sh)

> **Tóm gọn 1 câu:** Folder chỉ có `examples/` để đọc-chép — đưa code vào project Angular 20 rồi chạy mới thấy injector destroy thật.

## Reference URL chính thức

- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0)
- [Injector.destroy PR #60054](https://github.com/angular/angular/pull/60054)
- [`Injector` — Angular API](https://angular.dev/api/core/Injector)
- [Dependency injection in Angular — guide](https://angular.dev/guide/di)
