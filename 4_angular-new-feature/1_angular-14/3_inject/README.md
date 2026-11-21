# `inject()` Function (Angular 14)

> `inject()` function cho phép inject dependencies bên ngoài constructor, sử dụng trong class properties, field initializers, hoặc factory functions.

Ví von cho dễ hình dung: constructor injection giống như phải xếp hàng nhận quà đúng một ô cửa duy nhất; `inject()` là dịch vụ giao hàng tận nơi — bạn "gọi" dependency ở bất cứ đâu trong class, không cần chờ constructor.

## Trước Angular 14

Mục này cho thấy cách cũ: mọi thứ phải chen chúc trong constructor.

> 📄 **Code ví dụ:** [`examples/01-truoc-angular-14.ts`](examples/01-truoc-angular-14.ts)

## Sau Angular 14 - `inject()`

Mục này cho thấy cách mới: gọn hơn, và dependency được "giao tận nơi" ngay lúc khai báo property.

> 📄 **Code ví dụ:** [`examples/02-sau-angular-14-inject.ts`](examples/02-sau-angular-14-inject.ts)

## Ví dụ 1: Basic Injection

Mục này bắt đầu series 6 ví dụ từ dễ đến khó, mở màn bằng cách inject cơ bản nhất.

> 📄 **Code ví dụ:** [`examples/03-vi-du-1-basic-injection.ts`](examples/03-vi-du-1-basic-injection.ts)

## Ví dụ 2: InjectionToken

Mục này nói về InjectionToken — "thẻ tên" để lấy những giá trị cấu hình không phải class (URL, config...).

> 📄 **Code ví dụ:** [`examples/04-vi-du-2-injectiontoken.ts`](examples/04-vi-du-2-injectiontoken.ts)

## Ví dụ 3: `@Inject()` vs `inject()`

Mục này đối chiếu decorator cũ với function mới — hai cách nói cùng một yêu cầu.

> 📄 **Code ví dụ:** [`examples/05-vi-du-3-inject-vs-inject.ts`](examples/05-vi-du-3-inject-vs-inject.ts)

## Ví dụ 4: inject trong Factory

Mục này cho thấy `inject()` hoạt động cả trong factory functions — chỗ mà constructor injection không thể vào được.

> 📄 **Code ví dụ:** [`examples/06-vi-du-4-inject-trong-factory.ts`](examples/06-vi-du-4-inject-trong-factory.ts)

## Ví dụ 5: Conditional Injection

Mục này mở khóa khả năng mới: chỉ inject khi thực sự cần — như chỉ gọi thợ khi có việc, thay vì thuê thường xuyên.

> 📄 **Code ví dụ:** [`examples/07-vi-du-5-conditional-injection.ts`](examples/07-vi-du-5-conditional-injection.ts)

## Ví dụ 6: `inject()` trong Service

Mục này trả lời câu hỏi hay gặp: "inject() có dùng được cho Service không?". 

> **Có!** `providers` + `inject()` không chỉ dùng cho Component mà còn dùng được cho Service.

### Hiểu cách InjectionToken mapping

Mục này bóc tách cách token "đến đâu ra đấy": vì sao `inject(API_URL)` biết mình cần giá trị nào. Đọc để khỏi nhầm giữa description của token và key thực sự dùng để mapping.

> 📄 **Code ví dụ:** [`examples/08-hieu-cach-injectiontoken-mapping.ts`](examples/08-hieu-cach-injectiontoken-mapping.ts)

**Mapping giữa token và giá trị được quyết định hoàn toàn bởi `providers`:**

> 📄 **Code ví dụ:** [`examples/09-hieu-cach-injectiontoken-mapping.ts`](examples/09-hieu-cach-injectiontoken-mapping.ts)

### Ví dụ đầy đủ

> 📄 **Code ví dụ:** [`examples/10-vi-du-ay-u.ts`](examples/10-vi-du-ay-u.ts)

**Cung cấp giá trị (providers) – đây mới là nơi quyết định value:**

> 📄 **Code ví dụ:** [`examples/11-vi-du-ay-u.ts`](examples/11-vi-du-ay-u.ts)

> **Tóm lại mapping:**
> 
> ```
> new InjectionToken<string>('apiUrl')   ← description (debug only)
>                                            ↓ KHÔNG mapping
> providers: [
>   { provide: API_URL, useValue: 'https://api.example.com' }
>     ↑ key = API_URL object               ↑ value
> ]
>
> inject(API_URL)  ← lookup theo API_URL object → trả về 'https://api.example.com'
> ```

### Cách cung cấp values cho Service

Mục này liệt kê 4 địa điểm có thể khai báo `providers` cho Service, từ gần (component cha) đến xa (route config) — giống chọn nơi "đăng ký cung cấp": càng gần, phạm vi ảnh hưởng càng hẹp.

**Cách 1: providers ở Component cha**

> 📄 **Code ví dụ:** [`examples/12-cach-cung-cap-values-cho-service.ts`](examples/12-cach-cung-cap-values-cho-service.ts)

**Cách 2: providers ở Module**

> 📄 **Code ví dụ:** [`examples/13-cach-cung-cap-values-cho-service.ts`](examples/13-cach-cung-cap-values-cho-service.ts)

**Cách 3: providers ở route config (Angular 15+)**

> 📄 **Code ví dụ:** [`examples/14-cach-cung-cap-values-cho-service.ts`](examples/14-cach-cung-cap-values-cho-service.ts)

**Cách 4: multi providers - nhiều giá trị cho cùng token**

> 📄 **Code ví dụ:** [`examples/15-cach-cung-cap-values-cho-service.ts`](examples/15-cach-cung-cap-values-cho-service.ts)

## So sánh chi tiết

Mục này đặt constructor injection và `inject()` lên bàn cân trên 5 tiêu chí. Đọc từng dòng để chọn cách phù hợp cho từng tình huống.

| Feature | Constructor Injection | `inject()` |
|---------|----------------------|------------|
| Syntax | `constructor(private svc: Service) {}` | `private svc = inject(Service)` |
| Optional | `{ optional: true }` trong decorator | `inject(Service, { optional: true })` |
| Hoisting | ✅ Có thể hoist | ❌ Không hoist |
| Lazy init | ❌ Luôn resolve khi create | ✅ Có thể conditional |
| Test | Dễ mock qua constructor | Cần TestBed setup |

> **Cách đọc bảng này:** so ngang từng dòng giữa hai cách; dấu ✅/❌ cho biết cách nào có lợi điểm đó. Ví dụ dòng "Lazy init": `inject()` thắng vì có thể resolve có điều kiện, còn constructor luôn resolve ngay khi object được tạo.

> **Tóm gọn 1 câu:** `inject()` hiện đại và linh hoạt hơn (dùng được ngoài constructor, có thể conditional), nhưng constructor injection vẫn dễ mock khi test — chọn theo ngữ cảnh.

## Best Practices

Mục này là "quy tắc an toàn" khi áp `inject()` vào codebase thật.

1. **Ưu tiên `inject()`** – Code gọn hơn, modern hơn
2. **Sử dụng `inject()` cho field initializers** – Thay vì constructor
3. **Factory functions** – `inject()` hoạt động tốt trong factories
4. **Thử nghiệm dần** – Có thể mix cả hai cách trong cùng codebase

> **Tóm gọn 1 câu:** `inject()` là phiên bản "giao hàng tận nơi" của DI — gọn, linh hoạt, dùng được cả trong factory, và vẫn mix được với constructor injection cũ.

---

**Summary**: `inject()` function là alternative hiện đại cho constructor injection. Nó hoạt động bên ngoài constructor, giúp code gọn hơn và hỗ trợ các use cases như conditional injection và factory pattern.