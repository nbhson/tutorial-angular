# 4. SimpleChanges là Generic Type (Angular 21)

## SimpleChanges generic là gì?

Mục này trả lời: v21 đổi gì ở `SimpleChanges`? Ví von: trước đây `ngOnChanges` trao cho bạn một vali đen thui không dán nhãn — mở ra không biết bên trong là gì, phải đoán và ép kiểu; giờ vali có thể dán nhãn rõ từng ngăn: ngăn nào chứa kiểu gì, nhìn phát biết liền.

Từ Angular 21.0.0 (commit "make SimpleChanges generic" — PR #64535), `SimpleChanges` trở thành **generic type**: bạn truyền vào kiểu của các `@Input()` và TypeScript biết ngay `changes.age.currentValue` là `number` hay `changes.userName.currentValue` là `string`.

Shape thật trong source v21: `SimpleChange<T = any>` mang thêm generic, còn `SimpleChanges<T>` là conditional type — nếu `T extends object` thì trả mapped type `{ [Key in keyof T]?: SimpleChange<...> }` (mọi key optional, tự unwrap signal input), ngược lại giữ đúng index signature cũ.

> 📄 **Code ví dụ:** [`examples/07-shape-simplechanges-trong-source.ts`](examples/07-shape-simplechanges-trong-source.ts) (trích declaration thật, kèm ghi chú tương thích ngược)

Điểm vàng: **không truyền generic thì mọi thứ y như cũ** (`SimpleChange<any>` theo index signature) — nâng cấp không vỡ code.

> **Tóm gọn 1 câu:** `SimpleChanges` giờ generic — truyền kiểu input vào thì từng "ngăn vali" được dán nhãn type, không truyền thì vẫn là `any` như cũ cho code cũ khỏi vỡ.

## Vấn đề giải quyết

Mục này cho thấy vấn đề ngay trong code: trước đây IDE không cứu được bạn, giờ compile-time bắt lỗi sớm.

### Trước Angular 21 — `any` toàn tập

- `changes.age.currentValue` chỉ là `any` — IDE chịu, sai kiểu chỉ nổ lúc chạy.

> 📄 **Code ví dụ:** [`examples/01-tai-sao-can-thay-oi.ts`](examples/01-tai-sao-can-thay-oi.ts)

Muốn cộng trừ phải cast mù:

> 📄 **Code ví dụ:** [`examples/05-truoc-angular-21.ts`](examples/05-truoc-angular-21.ts)

### Sau Angular 21 — type-safe

- Với `SimpleChanges<User>`, `changes.age.currentValue` là `number` — sai kiểu là đỏ ngay khi gõ.

> 📄 **Code ví dụ:** [`examples/02-tai-sao-can-thay-oi.ts`](examples/02-tai-sao-can-thay-oi.ts)

> **Tóm gọn 1 câu:** Generic `SimpleChanges` biến lỗi kiểu từ "chạy mới nổ" thành "vừa gõ đã đỏ" — phát hiện sớm, sửa rẻ.

## Cú pháp

Mục này lắp ráp demo thật của folder: interface model → component → hook đã typed.

### Bước 1 — Model các input bằng interface

> 📄 **Code ví dụ:** [`examples/03-interface-model.ts`](examples/03-interface-model.ts)

- `export interface User { userName: string; age: number }` — khai đúng kiểu của hai `@Input()` sẽ truyền làm type argument.

### Bước 2 — Component dùng `SimpleChanges<User>`

> 📄 **Code ví dụ:** [`examples/04-component-class.ts`](examples/04-component-class.ts)

- `UserInfoComponent` với hai `@Input({ required: true })` + `ngOnChanges(changes: SimpleChanges<User>)`: guard `if (changes.age)` trước khi đọc, rồi `currentValue`/`previousValue` tự là `number` — tính `newAge - oldAge` không cần `as number`. File example viết đủ cả nhánh `userName` (ra `string`) lẫn button "Sinh nhật" demo.

### Bước 3 — So sánh trọn vẹn trước/sau

> 📄 **Code ví dụ:** [`examples/05-truoc-angular-21.ts`](examples/05-truoc-angular-21.ts) (cast thủ công)
> 📄 **Code ví dụ:** [`examples/06-sau-angular-21.ts`](examples/06-sau-angular-21.ts) (tự suy kiểu)

Mẹo cú pháp từ docs chính thức: ngoài interface, bạn có thể truyền **chính class component** — `ngOnChanges(changes: SimpleChanges<MyComponent>)` — và generic còn **tự unwrap signal input** (`input()`/`model()`) sang kiểu giá trị reading, khỏi lo `InputSignal<...>`.

> **Tóm gọn 1 câu:** Khai báo interface (hoặc dùng class component) làm type argument, guard key bằng `if (changes.x)` — thế là hết cast.

## Cách hoạt động chi tiết

Mục này mô tả luồng `ngOnChanges` với generic — ai tạo object changes, bên trong chứa gì, state trước→sau.

- Ba bước: render đầu, framework dựng object changes chứa cả hai input (`firstChange: true`, previousValue `undefined`); lần đổi `[age]` sau, changes chỉ chứa key thực sự đổi nên guard `if (changes.age)` quyết định nhánh chạy, giá trị previous/current đều đúng kiểu theo generic; đọc cố tình sai kiểu — compile ERROR, không tới runtime.

> 📄 **Sơ đồ:** [`examples/08-luong-ngonchanges-voi-generic.txt`](examples/08-luong-ngonchanges-voi-generic.txt)

> **Tóm gọn 1 câu:** Framework chỉ đưa vào `changes` những input THỰC SỰ đổi — generic cho biết mỗi cái kiểu gì, còn guard cho biết cái nào xuất hiện.

## So sánh nhanh

| Khía cạnh | Trước v21 (`SimpleChanges`) | Sau v21 (`SimpleChanges<T>`) |
|---|---|---|
| Kiểu của `currentValue`/`previousValue` | `any` | Đúng kiểu input tương ứng |
| Type assertion (`as number`) | Cần khi tính toán | Bỏ được |
| Signal input (`input()`) | `InputSignal<number>` — dễ nhầm đang đọc wrapper | Tự unwrap ra `number` |
| Code cũ không truyền generic | Chạy bình thường | Chạy y nguyên (backward-compatible) |
| IDE autocomplete trên `changes.` | Tên key tự do (string index) | Gợi ý đúng danh sách input |

> **Cách đọc bảng này:** hàng nào cũng có ô "backward-compatible/chạy y nguyên" — đây là tính thêm chứ không bắt buộc đổi; ai chưa muốn typed thì không bị ép.

> **Tóm gọn 1 câu:** Thêm một type argument — được cả autocomplete, đúng kiểu, đỡ cast, xử lý được signal input; mất mát duy nhất: phải khai báo interface/class.

## Khi nào dùng?

**Nên typed khi:**

- Component có `@Input()`/signal input dùng `ngOnChanges` với logic tính toán trên giá trị (như demo tuổi +1).
- Bạn đang đầy `as string` / `as number` trong `ngOnChanges` — đây là tín hiệu nên truyền generic.

**Không cần khi:**

- Bạn bỏ hẳn `ngOnChanges` để theo signal input + `computed()` (hướng hiện đại Angular khuyến nghị) — hook không dùng thì không cần typed.
- Codebase cũ chưa bật strict — không sao, mặc định vẫn `any` như trước.

> **Tóm gọn 1 câu:** Còn dùng `ngOnChanges` thì typed ngay cho an toàn; còn nếu đã chuyển sang `computed()` thì feature này chỉ là tùy chọn.

## Lưu ý khi dùng (pitfalls + version note)

1. **Mọi key đều optional trong mapped type** — generic KHÔNG biến `changes.age` thành luôn-tồn-tại; vẫn phải `if (changes.age)` trước khi đọc (demo đã viết đúng pattern này).
2. **`previousValue` lần đầu là `undefined`** dù generic tự tin về kiểu — demo guard `oldAge !== undefined` trước khi trừ; đừng bỏ.
3. **Version note:** vào v21.0.0 (19/11/2025), dạng thêm tính (feat), mặc định backward-compatible với generic parameter là `any`/index-signature.
4. **Type argument chỉ cần khớp input bạn quan tâm** — truyền interface subset cũng dùng được, nhưng truyền class component (`SimpleChanges<MyComponent>`) là cách "zero maintenance" nhất vì không phải giữ interface đồng bộ.

> **Tóm gọn 1 câu:** Generic dán nhãn kiểu chứ không đảm bảo key tồn tại — vẫn guard `changes.x`, vẫn check `previousValue`, và nhớ mặc định cũ (`any`) không hề bị gỡ.

## Reference

- [Announcing Angular v21 — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [SimpleChanges API — angular.dev](https://angular.dev/api/core/SimpleChanges)
- [OnChanges API — angular.dev](https://angular.dev/api/core/OnChanges)
- [Release notes 21.0.0 — GitHub](https://github.com/angular/angular/releases/tag/21.0.0)
- [PR #64535 — make SimpleChanges generic](https://github.com/angular/angular/pull/64535)
- [Angular 21 – what's new — angular.love](https://angular.love/angular-21-whats-new)
