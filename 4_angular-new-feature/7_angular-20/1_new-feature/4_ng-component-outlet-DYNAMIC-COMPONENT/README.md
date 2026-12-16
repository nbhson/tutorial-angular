# 4. `ngComponentOutlet` — Dynamic Components (PRE-EXISTING, không phải mới v20)

> Đính chính: `NgComponentOutlet` có từ **v14–v16**, KHÔNG phải mới v20.
> Mới trong v20 chỉ là polish: input binding (#60137), two-way binding (#60342), outputs.
> `ComponentFactoryResolver` đã remove từ v13+ — ví dụ "trước v20" dùng factory chỉ mang tính lịch sử.

## API mới

Mục này nêu trạng thái thật của `ngComponentOutlet`: directive có từ v14–v16, còn v20 chỉ "đánh bóng" thêm input/two-way/outputs.

> 📄 **Code ví dụ:** [`examples/01-api-moi.ts`](examples/01-api-moi.ts)

**Trạng thái đúng:**

| Trước v20 (v14–v16 đã có) | Polish trong v20 |
|---|---|
| `[ngComponentOutlet]="componentClass"` cơ bản | input binding #60137, two-way #60342, outputs |

> **Cách đọc bảng này:** bảng 2 ô tách rõ "cái đã có từ trước" (cột trái) và "mảnh polish v20 thêm vào" (cột phải) — tránh nhầm `ngComponentOutlet` là tính năng mới của v20.

## Tại sao cần feature này?

Mục này kể về "cái thời khó" của dynamic component trước khi có directive — để bạn trân trọng độ gọn hiện tại.

Trước Angular 20, việc render dynamic components cực kỳ phức tạp:

> 📄 **Code ví dụ:** [`examples/02-tai-sao-can-feature-nay.ts`](examples/02-tai-sao-can-feature-nay.ts)

Angular 20 giải quyết bằng template directive đơn giản. Hãy hình dung: trước đây phải tự dựng giàn giáo (ViewContainerRef, factory...) để treo component; giờ chỉ cần chỉ tay vào vị trí và nói "đứng vào đây".

## Ví dụ thực tế

Mục này gom các snippet từ cơ bản tới có inputs/outputs và template hoàn chỉnh. Đọc tuần tự để thấy directive co giãn theo nhu cầu.

### 1. Basic Usage

> 📄 **Code ví dụ:** [`examples/03-1-basic-usage.ts`](examples/03-1-basic-usage.ts)

### 2. With Inputs

> 📄 **Code ví dụ:** [`examples/04-2-with-inputs.ts`](examples/04-2-with-inputs.ts)

### 3. With Outputs

> 📄 **Code ví dụ:** [`examples/05-3-with-outputs.ts`](examples/05-3-with-outputs.ts)

### 4. Component Class (`app.ts`)

> 📄 **Code ví dụ:** [`examples/06-4-component-class-app-ts.ts`](examples/06-4-component-class-app-ts.ts)

### 5. Template (`app.html`)

> 📄 **Code ví dụ:** [`examples/07-5-template-app-html.html`](examples/07-5-template-app-html.html)

## Flow chi tiết

Mục này lần theo cách Angular đọc `currentComponent` rồi nối inputs/outputs vào instance. Đọc để hiểu thứ tự binding.

- Sơ đồ ASCII: Angular đọc `currentComponent`, tạo instance rồi nối inputs/outputs vào DOM.

> 📄 **Sơ đồ:** [`examples/15-flow-ng-component-outlet.txt`](examples/15-flow-ng-component-outlet.txt)

## So sánh: ViewContainerRef imperative vs directive (cả hai đều pre-v20)

Mục này đối chiếu cách "cũ" (imperative) và cách "directive" — cả hai đều có trước v20, v20 chỉ thêm polish. Đọc để đừng nhầm directive là của v20.

### Trước (imperative, lịch sử — ComponentFactoryResolver đã remove từ v13+)

> 📄 **Code ví dụ:** [`examples/08-truoc-imperative-lich-su-componentfactoryresolver-a-remove-tu.ts`](examples/08-truoc-imperative-lich-su-componentfactoryresolver-a-remove-tu.ts)

### Directive (có từ v14–v16, polish thêm trong v20)

> 📄 **Code ví dụ:** [`examples/09-directive-co-tu-v14-v16-polish-them-trong.ts`](examples/09-directive-co-tu-v14-v16-polish-them-trong.ts)

**Lợi ích:**
- ✅ Code gọn hơn 80%
- ✅ Không cần `ViewContainerRef`
- ✅ Không cần `ComponentFactoryResolver`
- ✅ Auto lifecycle management
- ✅ Type-safe với TypeScript

## Use cases phổ biến

Mục này liệt kê 4 tình huống thực tế mà `ngComponentOutlet` phát huy tác dụng — mỗi use case kèm code ví dụ.

### 1. Widget Dashboard

> 📄 **Code ví dụ:** [`examples/10-1-widget-dashboard.ts`](examples/10-1-widget-dashboard.ts)

### 2. Plugin System

> 📄 **Code ví dụ:** [`examples/11-2-plugin-system.ts`](examples/11-2-plugin-system.ts)

### 3. Form Builder

> 📄 **Code ví dụ:** [`examples/12-3-form-builder.ts`](examples/12-3-form-builder.ts)

### 4. Content Management

> 📄 **Code ví dụ:** [`examples/13-4-content-management.ts`](examples/13-4-content-management.ts)

## Best practices

1. **Lazy load components** khi có thể để giảm bundle size
2. **Dùng `track` trong `@for`** để optimize rendering
3. **Validate component inputs** trước khi truyền
4. **Cleanup subscriptions** trong dynamic components
5. **Test components riêng biệt** trước khi dùng dynamic

> **Tóm gọn 1 câu:** `ngComponentOutlet` biến "dựng giàn giáo" render dynamic component thành một dòng template — nhớ lazy load và cleanup subscriptions khi dùng.

## Chạy thử

Mục này hướng dẫn chạy demo. **Quan trọng:** folder này có `package.json` nên `ng serve` chạy được, **nhưng `src/app/` hiện chỉ là scaffold mặc định** — demo `ngComponentOutlet` thật nằm trong thư mục `examples/`. Hãy chép code từ `examples/` (vd `06-4-component-class-app-ts.ts`, `07-5-template-app-html.html`) vào `src/app/` rồi mới thấy dynamic rendering.

> 📄 **Script khởi động:** [`examples/14-chay-thu.sh`](examples/14-chay-thu.sh)

- Lệnh chạy: folder có `package.json` nhưng `src/app/` còn scaffold — phải chép ví dụ từ `examples/` vào trước khi `ng serve`.

> 📄 **Code ví dụ:** [`examples/16-chay-thu-chep-vi-du-vao-src-app.sh`](examples/16-chay-thu-chep-vi-du-vao-src-app.sh)

> **Tóm gọn 1 câu:** `ng serve` chạy được vì đây là project thật, nhưng muốn thấy `ngComponentOutlet` hoạt động thì phải chép snippet từ `examples/` vào `src/app/` — app mặc định chưa có demo.

## Reference URL chính thức

- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0)
- [ngComponentOutlet input binding #60137](https://github.com/angular/angular/pull/60137) · [two-way binding #60342](https://github.com/angular/angular/pull/60342)
- [`NgComponentOutlet` — Angular API](https://angular.dev/api/common/NgComponentOutlet)
- [Programmatically rendering components — Angular guide](https://angular.dev/guide/components/programmatic-rendering)
