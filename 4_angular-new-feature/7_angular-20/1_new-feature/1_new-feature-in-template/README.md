# 1. `@let` — Local Variables in Templates (ra mắt v18.1, KHÔNG phải v20)

> Đính chính: `@let` ra mắt **v18.1**, KHÔNG phải v20. File này giữ lại để dùng đúng,
> không liệt kê như "mới v20".
> Nguồn: https://blog.angular.dev/announcing-angular-v20-b5c9c06cf301,
> https://github.com/angular/angular/releases/tag/20.0.0

## Tổng quan

Mục này giới thiệu `@let` — biến cục bộ khai báo ngay trong template. Đọc để biết cú pháp và phạm vi hiệu lực trước khi xem các ví dụ bên dưới.

`@let` cho phép khai báo **biến cục bộ ngay trong template** mà **không cần thêm logic vào Component class**.

> **Tóm gọn 1 câu:** `@let` = "biến tạm" của template — khai báo một dòng, dùng ngay tại chỗ, khỏi đụng vào Component class.

## API mới

Mục này trình bày cú pháp khai báo của `@let`. Đọc để nắm khuôn hình thức trước khi xem vì sao nó hữu ích.

- Khuôn cú pháp một dòng của `@let`.

> 📄 **Code ví dụ:** [`examples/21-cuc-phap-khai-bao-let.txt`](examples/21-cuc-phap-khai-bao-let.txt)

`@let` khai báo một biến cục bộ trong template, giá trị được tính toán và **tự động cập nhật** khi binding thay đổi. Biến chỉ có hiệu lực trong phạm vi block mà nó được khai báo (`@if`, `@for`, `@switch`, hoặc root template).

> **Tóm gọn 1 câu:** Cú pháp chỉ một dòng — `@let tên = biểu thức;` — và biến sống đúng trong block khai báo nó.

## Tại sao cần `@let`?

Mục này giải thích bài toán mà `@let` sinh ra để giải quyết. Đọc để hiểu khoảng trống trước v18.1.

Trước Angular 20, nếu bạn muốn tái sử dụng một giá trị computed trong template, bạn có hai lựa chọn đều có nhược điểm:

| Cách làm | Nhược điểm |
|---|---|
| Tính lại expression nhiều lần trong template | Code trùng lặp, kém maintainable |
| Tạo thêm property/method trong Component class | Component tăng thêm code, tăng coupling |

> **Cách đọc bảng này:** mỗi dòng là một "đường vòng" trước đây; cột Nhược điểm cho biết tại sao cả hai đều không lý tưởng — nền tảng để hiểu `@let` giải quyết gì.

`@let` giải quyết vấn đề này bằng cách cho phép bạn khai báo biến cục bộ trực tiếp trong template. Hãy hình dung: thay vì tính đi tính lại một phép toán trên từng dòng bảng tính, bạn ghi kết quả vào một ô riêng rồi tham chiếu thôi.

## Ví dụ thực tế

Mục này mở đầu bộ ví dụ chạy thật (component + template + output) để bạn thấy `@let` in ra gì trước khi phân tích từng dòng.

### Component (`app.ts`)

> 📄 **Code ví dụ:** [`examples/01-component-app-ts.ts`](examples/01-component-app-ts.ts)

### Template (`app.html`)

> 📄 **Code ví dụ:** [`examples/02-template-app-html.html`](examples/02-template-app-html.html)

### Kết quả xuất ra

- Bốn dòng kết quả in ra console từ demo `@let` ở trên.

> 📄 **Code ví dụ:** [`examples/22-ket-qua-xuat-ra.txt`](examples/22-ket-qua-xuat-ra.txt)

## Phân tích chi tiết

Mục này mổ xẻ từng mảnh của ví dụ ở trên — khai báo, phối hợp `@if`, và pattern kiểm tra key. Đọc tuần tự để hiểu flow.

### 1. `@let` khai báo biến cục bộ

> 📄 **Code ví dụ:** [`examples/03-1-let-khai-bao-bien-cuc-bo.html`](examples/03-1-let-khai-bao-bien-cuc-bo.html)

- `'magicDamage' in attack` là một **JavaScript expression** kiểm tra key `magicDamage` có tồn tại trong object `attack`
- `hasMagicDamage` là biến cục bộ, **tự động cập nhật** khi `attack` thay đổi
- Biến **chỉ sống trong scope** của `@for` block

### 2. Kết hợp với `@if`

> 📄 **Code ví dụ:** [`examples/04-2-ket-hop-voi-if.html`](examples/04-2-ket-hop-voi-if.html)

- `@if` sử dụng biến `hasMagicDamage` để quyết định render hay không
- Template string `` {{ `Dealt ${attack.magicDamage} points of magic damage.` }} `` hiển thị giá trị damage

### 3. Pattern "check key existence"

> 📄 **Code ví dụ:** [`examples/05-3-pattern-check-key-existence.ts`](examples/05-3-pattern-check-key-existence.ts)

Đây là pattern phổ biến khi xử lý **union types** hoặc **optional properties** trong template.

## So sánh trước và sau v18.1

Mục này đặt cạnh nhau code cùng một việc, trước và sau khi có `@let`, để thấy mức gọn gàng. Đọc để so số dòng và độ sạch của component class.

### Trước v18.1

> 📄 **Code ví dụ:** [`examples/06-truoc-v18-1.ts`](examples/06-truoc-v18-1.ts)

> 📄 **Code ví dụ:** [`examples/07-truoc-v18-1.html`](examples/07-truoc-v18-1.html)

### Sau v18.1 (với `@let`)

> 📄 **Code ví dụ:** [`examples/08-sau-v18-1-voi-let.ts`](examples/08-sau-v18-1-voi-let.ts)

> 📄 **Code ví dụ:** [`examples/09-sau-v18-1-voi-let.html`](examples/09-sau-v18-1-voi-let.html)

## Các use case phổ biến

Mục này liệt kê những tình huống hay gặp nhất mà `@let` phát huy giá trị. Đọc để nhận ra khi nào nên dùng.

### 1. Tái sử dụng giá trị computed

> 📄 **Code ví dụ:** [`examples/10-1-tai-su-dung-gia-tri-computed.html`](examples/10-1-tai-su-dung-gia-tri-computed.html)

### 2. Cache giá trị expensive computation

> 📄 **Code ví dụ:** [`examples/11-2-cache-gia-tri-expensive-computation.html`](examples/11-2-cache-gia-tri-expensive-computation.html)

### 3. Kiểm tra điều kiện phức tạp

> 📄 **Code ví dụ:** [`examples/12-3-kiem-tra-ieu-kien-phuc-tap.html`](examples/12-3-kiem-tra-ieu-kien-phuc-tap.html)

### 4. Local variable trong `@for`

> 📄 **Code ví dụ:** [`examples/13-4-local-variable-trong-for.html`](examples/13-4-local-variable-trong-for.html)

## Scope rules

Mục này chốt các quy tắc phạm vi hoạt động của biến `@let` — phần dễ sai nhất khi mới dùng.

- `@let` chỉ có hiệu lực trong **block** mà nó được khai báo
- Không thể truy cập `@let` ở **ngoài block** khai báo nó
- Tên biến phải **duy nhất** trong scope

> 📄 **Code ví dụ:** [`examples/14-scope-rules.html`](examples/14-scope-rules.html)

> **Tóm gọn 1 câu:** Biến `@let` nằm trong block nào thì chỉ dùng được trong block đó — coi nó như biến local của một cặp `{ }`.

## `@let` có vi phạm nguyên tắc "HTML chỉ view, logic nằm trong TS" không?

### Nguyên tắc Separation of Concerns (SoC)

Nguyên tắc gốc: **View chỉ render, logic nằm trong TypeScript**. Đây là nguyên tắc đúng, nhưng cần hiểu **đúng bản chất** của "logic" trong template.

### Template ĐÃ LUÔN chứa logic — từ trước khi có `@let`

> 📄 **Code ví dụ:** [`examples/15-template-a-luon-chua-logic-tu-truoc-khi.html`](examples/15-template-a-luon-chua-logic-tu-truoc-khi.html)

`@let` **không tạo paradigm mới** — nó chỉ chính thức hóa pattern mà developers đã dùng từ lâu.

### Phân biệt 2 loại "logic"

| Loại | Ví dụ | Nên ở đâu? |
|------|-------|------------|
| **Presentation logic** | `fullName = first + ' ' + last`, conditional display, computed display values | ✅ Template (view) |
| **Business logic** | API calls, state management, validation rules, data transformation phức tạp | ✅ TypeScript / Services |

> **Cách đọc bảng này:** mỗi dòng là một loại "logic" trong app; cột "Nên ở đâu?" chỉ chỗ đúng — `@let` chỉ thuộc hàng Presentation logic (dòng đầu).

`@let` thuộc về **presentation logic** — nó chỉ tính toán giá trị để **hiển thị**, không thay đổi trạng thái hay thực hiện side-effect. Ví von: template là "sảnh trưng bày" — bài trí lại đồ cho đẹp được, nhưng không được đập tường hay đổi thiết kế nhà (business logic).

> 📄 **Code ví dụ:** [`examples/16-phan-biet-2-loai-logic.html`](examples/16-phan-biet-2-loai-logic.html)

### `@let` thực ra CẢI THIỆN SoC

**Cách cũ** (trước khi có `@let`) — Component bị "bẩn" bởi presentation logic:

> 📄 **Code ví dụ:** [`examples/17-let-thuc-ra-cai-thien-soc.ts`](examples/17-let-thuc-ra-cai-thien-soc.ts)

**Cách mới** với `@let` — Component class sạch hơn:

> 📄 **Code ví dụ:** [`examples/18-let-thuc-ra-cai-thien-soc.ts`](examples/18-let-thuc-ra-cai-thien-soc.ts)

> 📄 **Code ví dụ:** [`examples/19-let-thuc-ra-cai-thien-soc.html`](examples/19-let-thuc-ra-cai-thien-soc.html)

### `@let` KHÔNG THỂ thay thế business logic

`@let` bị ràng buộc bởi các giới hạn cố hữu của template:
- **Không thể** gọi HTTP request
- **Không thể** thay đổi state / mutation
- **Không thể** thực hiện side-effect
- **Chỉ có thể** tạo alias / computed value cho display

→ Về bản chất, **Angular template system đã giới hạn** `@let` chỉ dùng được cho presentation logic.

### Kết luận

- Block kết luận 4 ý: `@let` thuộc presentation logic nên không vi phạm Separation of Concerns.

> 📄 **Code ví dụ:** [`examples/23-ket-luan-let-khong-vi-pham-soc.txt`](examples/23-ket-luan-let-khong-vi-pham-soc.txt)

> **Quy tắc thực tế**: Nếu logic đó **chỉ phục vụ việc hiển thị** và **không có side-effect**, nó **thuộc về view** — dù bạn đặt trong `@let`, binding expression, hay template method.

> **Tóm gọn 1 câu:** `@let` không vi phạm Separation of Concerns — nó chỉ bê presentation logic về đúng nhà (template) và không bao giờ đụng được vào business logic.

## Chạy thử

Mục này hướng dẫn chạy demo để thấy `@let` hoạt động thực tế.

> 📄 **Code ví dụ:** [`examples/20-chay-thu.sh`](examples/20-chay-thu.sh)

Mở `http://localhost:4200` để xem kết quả.

> **Tóm gọn 1 câu:** Đây là project Angular hoàn chỉnh (có `package.json`) — `npm install && ng serve` là xem được `@let` chạy thật.

## Reference URL chính thức
- [`@let` template variables — Angular guide](https://angular.dev/guide/templates/variables) · [Control flow syntax guide](https://angular.dev/guide/templates/control-flow)
- [Angular v18.1 (nơi `@let` ra mắt) — Release Notes](https://github.com/angular/angular/releases/tag/18.1.0)
- [Announcing Angular v20 — blog chính thức](https://blog.angular.dev/announcing-angular-v20-b5c9c06cf301)
