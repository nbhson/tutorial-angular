# 6. Content Projection (⚠️ INVENTED — KHÔNG có `ng-slot`)

> Đính chính toàn file: **KHÔNG có `ng-slot` trong Angular 20**.
> Docs chính thức vẫn là **`ng-content` + fallback** (`<ng-content select="...">`,
> default content qua nhiều `ng-content` / `@if`).
> Mọi ví dụ `<ng-slot name="...">`, `[props]`, `let-item` dưới đây (bản gốc) là **invented**,
> giữ lại chỉ để đối chiếu sai/đúng — KHÔNG dùng trong code thật.

## Cách đúng (vẫn `ng-content`)

Mục này là phần **duy nhất đúng** của cả file: dạy content projection thật trong Angular bằng `ng-content`. Đọc kỹ mục này; mọi mục từ "## API mới" trở xuống đều là **nội dung invented** chỉ để đối chiếu.

### 1. `ng-content` một chỗ trống (default slot)

Component cha đặt một thẻ `<ng-content />` làm "ổ cắm"; mọi node con viết giữa thẻ component sẽ được chèn vào đó.

> 📄 **Code ví dụ:** [`examples/01-cach-ung-van-ng-content.html`](examples/01-cach-ung-van-ng-content.html)

### 2. Nhiều chỗ trống với `select`

Khi cần nhiều vị trí, dùng `select` để chỉ định node nào rơi vào đâu theo CSS selector. Ở ví dụ trên, `<ng-content select="[header]">` hứng phần tử mang attribute `header`, `<ng-content>` (không select) hứng phần còn lại, `<ng-content select="[footer]">` hứng phần tử mang attribute `footer`.

### 3. Fallback (nội dung dự phòng)

Nội dung đặt **bên trong** cặp thẻ `<ng-content>...</ng-content>` là fallback — chỉ hiện khi cha **không** cung cấp node khớp. Ví dụ `<ng-content>Default Body</ng-content>` in "Default Body" nếu cha không truyền gì vào slot default.

> **Lưu ý quan trọng:** fallback của `ng-content` **luôn bị DOM dựng sẵn** rồi mới bị gỡ/ẩn nếu có content thật, nên nó tốn tài nguyên nếu nặng. Để fallback "lười" (chỉ render khi thật sự cần), bọc trong `ng-template` + `*ngIf`/`@if`, hoặc dùng `@if` kết hợp query.

**Tóm tắt cách đúng:**

| Nhu cầu | Cách viết đúng (Angular) |
|---|---|
| Một chỗ trống | `<ng-content />` |
| Nhiều chỗ theo vị trí | `<ng-content select="[header]" />` (attribute/CSS selector) |
| Nội dung dự phòng | `<ng-content>Default</ng-content>` hoặc `@if` + `@ContentChild` |
| Chiếu nội dung theo tên kiểu Web Component | `<slot>` **chỉ khi** dùng `encapsulation: ShadowDom` — không phải cú pháp template mặc định |

> **Cách đọc bảng này:** cột trái là nhu cầu, cột phải là cú pháp Angular **thật**; đối chiếu với các mục invented bên dưới để thấy `ng-slot name=` tương ứng ô nào — Angular dùng `select`, không dùng `name`.

**Flow chiếu nội dung (theo ví dụ trên):**

- Sơ đồ ASCII (đúng): node của parent rơi vào 3 ổ `ng-content` theo `select`, không khớp thì dùng fallback.

> 📄 **Sơ đồ:** [`examples/14-flow-chieu-noi-dung-ng-content.txt`](examples/14-flow-chieu-noi-dung-ng-content.txt)

> **Tóm gọn 1 câu:** Chưa bao giờ có `ng-slot` — content projection chuẩn vẫn là `ng-content`, chọn chỗ bằng `select`, dự phòng bằng nội dung bên trong thẻ (hoặc `@if` để lazy).

## Nội dung gốc (INVENTED — chỉ để đối chiếu, đừng copy)

Phần dưới là "bảo tàng sai lầm": mọi ví dụ `ng-slot` từ đây trở xuống đều là nội dung invented, không tồn tại trong Angular. Giữ nguyên chỉ để đối chiếu sai/đúng — đừng copy vào code thật.

> ⛔ **Từ đây trở xuống là nội dung gốc SAI (invented)** — giữ nguyên chỉ để thấy lỗi ng-slot trông thế nào. **KHÔNG** copy vào code thật. Muốn dùng, hãy quay lại mục "Cách đúng" ở trên.

## ❌ API mới (INVENTED — `ng-slot` KHÔNG tồn tại)

> 📄 **Code ví dụ:** [`examples/02-api-moi.html`](examples/02-api-moi.html)

> 📄 **Code ví dụ:** [`examples/03-api-moi.html`](examples/03-api-moi.html)

| Trước (`ng-content`) | Sau (`ng-slot`) — ⛔ SAI |
|---|---|
| `<ng-content select="[header]">` | `<ng-slot name="header">` |
| `<ng-content>` | `<ng-slot>` |
| Không có default content | `<ng-slot>Default</ng-slot>` |
| Không có slot props | `<ng-slot [props]="data">` |

> ⛔ **Bảng này SAI** — cột "Sau" liệt kê cú pháp bịa. Thực tế Angular vẫn dùng `select` (cột trái), `ng-slot` chưa từng tồn tại.

## ❌ Tại sao cần feature này? (INVENTED)

| Vấn đề với `ng-content` | Giải pháp với `ng-slot` — ⛔ SAI |
|---|---|
| Không có default content | Default content trực tiếp |
| Selectors phức tạp | Named slots đơn giản |
| Không có slot props | Props API |
| Không tương thích Web Components | Tương thích `<slot>` |

> ⛔ **Bảng này SAI** — tiền đề "ng-content không có default content" đã không đúng: `ng-content` CÓ fallback, và không cần `ng-slot` để làm việc đó.

## ❌ Ví dụ thực tế (INVENTED)

### 1. Basic Slot

> 📄 **Code ví dụ:** [`examples/04-1-basic-slot.ts`](examples/04-1-basic-slot.ts)

> 📄 **Code ví dụ:** [`examples/05-1-basic-slot.html`](examples/05-1-basic-slot.html)

### 2. Named Slots

> 📄 **Code ví dụ:** [`examples/06-2-named-slots.ts`](examples/06-2-named-slots.ts)

> 📄 **Code ví dụ:** [`examples/07-2-named-slots.html`](examples/07-2-named-slots.html)

### 3. With Slot Props

> 📄 **Code ví dụ:** [`examples/08-3-with-slot-props.ts`](examples/08-3-with-slot-props.ts)

> 📄 **Code ví dụ:** [`examples/09-3-with-slot-props.html`](examples/09-3-with-slot-props.html)

### 4. Layout Component

> 📄 **Code ví dụ:** [`examples/10-4-layout-component.ts`](examples/10-4-layout-component.ts)

> 📄 **Code ví dụ:** [`examples/11-4-layout-component.html`](examples/11-4-layout-component.html)

## ❌ Flow chi tiết (INVENTED)

- Block ASCII flow của `ng-slot` — API bịa, giữ lại chỉ để đối chiếu, KHÔNG dùng trong code thật.

> 📄 **Block minh họa sai:** [`examples/15-flow-invented-ng-slot.txt`](examples/15-flow-invented-ng-slot.txt)

## ❌ So sánh trước và sau Angular 20 (INVENTED)

### Trước Angular 20

> 📄 **Code ví dụ:** [`examples/12-truoc-angular-20.html`](examples/12-truoc-angular-20.html)

### Sau Angular 20

> 📄 **Code ví dụ:** [`examples/13-sau-angular-20.html`](examples/13-sau-angular-20.html)

**Lợi ích (⛔ ẢO — dựa trên API không tồn tại):**
- ❌ ~~Default content trực tiếp~~ → `ng-content` đã có fallback sẵn
- ❌ ~~Named slots đơn giản hơn~~ → dùng `select`
- ❌ ~~Tương thích Web Components~~ → không cần `ng-slot` để làm việc này
- ❌ ~~Type-safe slot props~~ → không tồn tại

## Best practices (đúng — không dùng `ng-slot`)

Mục này chốt lại cách làm chuẩn — chỉ 3 dòng nhưng quan trọng nhất của cả file.

1. **Dùng `ng-content` + fallback** (KHÔNG có `ng-slot`)
2. **Dùng `select="[header]"`** cho named projection
3. ❌ Không dùng `<ng-slot>`, `[props]`, `let-item` — đều invented

> **Tóm gọn 1 câu:** Nếu ai rủ bạn dùng `ng-slot` trong Angular — từ chối khéo: nó chưa từng tồn tại, hãy dùng `ng-content` + fallback như docs chính thức.

## Chạy thử

Mục này hướng dẫn kiểm chứng content projection **đúng**. **Lưu ý:** folder chỉ chứa `examples/` (snippet), **không có `package.json`** — hãy chép code vào một project Angular 20. Chỉ chạy được file `examples/01-cach-ung-van-ng-content.html`; các ví dụ `ng-slot` bên dưới **không chạy được vì API bịa**.

- Lệnh chạy: tạo project Angular 20, chép `examples/01-cach-ung-van-ng-content.html` vào rồi `ng serve` — các ví dụ ng-slot không chạy được vì API bịa.

> 📄 **Code ví dụ:** [`examples/16-chay-thu.sh`](examples/16-chay-thu.sh)

> **Tóm gọn 1 câu:** Chỉ code `ng-content` chạy được; cả đống `ng-slot` invented phía dưới compile sẽ báo lỗi — folder lại còn không có `package.json` nên phải chép vào project thật.

## Reference URL chính thức

- [Slotting child content with `ng-content` — Angular guide](https://angular.dev/guide/templates/ng-content)
- [Content projection — Angular guide](https://angular.dev/guide/components/content-projection)
- [Announcing Angular v20 — blog](https://blog.angular.dev/announcing-angular-v20-b5c9c06cf301) (không hề nhắc tới `ng-slot`)
