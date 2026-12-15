# 1. linkedSignal

## linkedSignal là gì?

Mục này giới thiệu `linkedSignal` — API signal mới ra mắt trong Angular 19.

Hãy tưởng tượng một danh sách lựa chọn mà user được phép chọn tự do, nhưng danh sách đó có thể load lại bất cứ lúc nào. Vấn đề phát sinh: lựa chọn của user có thể "mồ côi" — trỏ vào một option không còn tồn tại trong danh sách mới. `linkedSignal` sinh ra để giải quyết đúng bài toán này.

> **Định nghĩa ngắn gọn:** `linkedSignal` là signal **vừa ghi được thủ công, vừa tự chạy lại khi signal nguồn (`source`) thay đổi** — và bạn kiểm soát được giá trị cũ nên giữ hay reset.

Nó kết hợp ưu điểm của 2 API cũ:

| Giống ai | Ở điểm nào |
|---|---|
| `signal()` | Gọi `.set()` để ghi giá trị thủ công bất cứ lúc nào |
| `computed()` | Tự chạy lại (recompute) khi dependency thay đổi |

**Ví dụ đời thực:** bộ lọc sản phẩm. User tự chọn bộ lọc (ghi thủ công). Khi danh sách sản phẩm load lại (source đổi), bộ lọc vẫn còn hợp lệ thì giữ nguyên, không còn nữa thì tự reset — user không bao giờ giữ một bộ lọc "mồ côi". Demo trong folder này chính là bài toán đó, với "bộ lọc" thay bằng "màu yêu thích".

> **Tóm gọn 1 câu:** `linkedSignal` = signal ghi được + tự chạy lại theo source + bạn quyết định giữ/reset giá trị cũ.

## Vấn đề giải quyết

Mục này nói về khoảng trống mà `linkedSignal` lấp vào — vì sao cần thêm một API khi đã có `signal` và `computed`.

Trước Angular 19, muốn có "state phái sinh nhưng user chỉnh được", bạn chỉ có 2 lựa chọn và mỗi cái thiếu một nửa:

| Nhu cầu | `signal()` | `computed()` |
|---|---|---|
| User ghi giá trị thủ công (`.set()`) | ✅ | ❌ read-only, không set được |
| Tự chạy lại khi source đổi | ❌ phải tự viết code sync | ✅ |

Hậu quả nếu chỉ dùng 2 API này:

- Dùng `computed()`: derived value tự tính lại đúng, nhưng **read-only** — user không override được.
- Dùng `signal()`: user override được, nhưng khi source đổi bạn **phải tự viết code** kiểm tra và reset giá trị thủ công.

`linkedSignal()` lấp đúng khoảng trống đó: vừa ghi được, vừa tự chạy lại khi source đổi.

> **Tóm gọn 1 câu:** `computed` không cho ghi, `signal` không tự tính lại — `linkedSignal` lấy ưu điểm của cả hai.

## Cú pháp

Mục này nói về cách khai báo `linkedSignal`.

> 📄 **Code ví dụ:** [`examples/01-cu-phap.ts`](examples/01-cu-phap.ts)

### Dạng 1 — options đầy đủ (source + computation tách riêng)

Dùng khi computation cần biết **giá trị cũ** để quyết định giữ hay reset:

```ts
linkedSignal<S, D>({
  source: () => S,                        // signal nguồn — đổi là computation chạy lại
  computation: (source, previous) => D,   // cách tính giá trị mới
  equal?: ValueEqualityFn<D>,             // tùy chọn: tự so sánh giá trị mới vs cũ
  debugName?: string,                     // tùy chọn: tên hiển thị trong DevTools
}): WritableSignal<D>
```

Trong đó `computation` nhận 2 tham số:

- `source`: giá trị **mới** của source signal.
- `previous`: object `{ source, value }` chứa giá trị và source **cũ**; lần chạy đầu tiên là `undefined` (chưa có giá trị cũ).

### Dạng 2 — shorthand

Không cần source tách riêng — tự động track mọi signal được đọc bên trong computation:

```ts
linkedSignal<D>(() => D): WritableSignal<D>
```

Ví dụ: `greeting = linkedSignal(() => \`Hello ${this.colorOptions().length} colors\`)`.

### Khi nào computation chạy?

Điểm dễ nhầm nhất — nhớ rõ 2 quy tắc:

1. **`.set()` / `.update()` ghi trực tiếp** vào signal, giá trị mới có hiệu lực ngay; computation **không** chạy.
2. **Computation chỉ chạy lại khi source đổi** (hoặc khi bất kỳ signal nào được đọc bên trong computation thay đổi — ở dạng shorthand). Việc đọc signal trong template (`favoriteColorId()`) **không** làm computation chạy lại.

> **Tóm gọn 1 câu:** Dạng đầy đủ khi cần dùng `previous` để giữ/reset giá trị cũ, shorthand cho dẫn xuất đơn giản; `.set()` ghi ngay còn computation chỉ chạy khi source đổi.

## Files trong project

### `src/app/app.component.ts` — Component chính

> 📄 **Code ví dụ:** [`examples/02-src-app-app-component-ts-component-chinh.ts`](examples/02-src-app-app-component-ts-component-chinh.ts)

### `src/app/app.component.html` — Template

> 📄 **Code ví dụ:** [`examples/03-src-app-app-component-html-template.html`](examples/03-src-app-app-component-html-template.html)

Demo gồm 2 signal và 3 nút bấm:

- `colorOptions` (source): danh sách màu, khởi tạo `[Red(1), Green(2), Blue(3)]`
- `favoriteColorId` (linkedSignal): ID màu user chọn, khởi tạo `null`
- Template: các nút chọn màu + dòng `Selected: {{ favoriteColorId() }}` + nút **Change Options**

## Cách hoạt động chi tiết

Mục này mô tả kịch bản demo từng bước — đọc để thấy chính xác **ai ghi giá trị, vào lúc nào, và UI hiển thị gì**.

### Kịch bản 1: chọn màu rồi đổi source → auto reset

```
Bước 1 — Khởi tạo
  favoriteColorId chạy computation lần đầu, previous = undefined (chưa có giá trị cũ)
  → trả về null
  UI: "Selected: "        ← null render thành chuỗi rỗng trong template

Bước 2 — User bấm nút "Green"
  onFavoriteColorChange(2) → favoriteColorId.set(2)
  → .set() ghi TRỰC TIẾP vào signal, computation KHÔNG chạy
  UI: "Selected: 2"       ← hiển thị ngay lập tức

Bước 3 — User bấm "Change Options"
  colorOptions.set([Red(1), Yellow(4), Orange(5)])     ← source đổi
  → linkedSignal TỰ ĐỘNG chạy lại computation với:
      source   = mảng màu MỚI
      previous = { source: mảng CŨ, value: 2 }         ← giá trị user vừa set được mang vào đây
  → kiểm tra: id 2 còn nằm trong mảng mới không? → KHÔNG (Green đã bị loại)
  → trả về null                                        ← AUTO RESET
  UI: "Selected: "
```

### Kịch bản 2: chọn màu vẫn còn trong source → giữ nguyên

```
User bấm "Red" (id 1)        → set(1) → UI: "Selected: 1"
User bấm "Change Options"    → source đổi → computation chạy:
  previous.value = 1, mảng mới VẪN còn id 1  → giữ 1
UI: "Selected: 1"            ← lựa chọn hợp lệ được giữ nguyên
```

### Quy tắc chung

> Giá trị cũ **còn hợp lệ** với source mới (vẫn tồn tại trong danh sách) → giữ.
> Giá trị cũ **mất chỗ đứng** (bị loại khỏi danh sách) → reset.

Sơ đồ luồng dữ liệu:

```
             ┌────────────────────────────┐
User click → │ favoriteColorId.set(id)    │ ──→ giá trị mới, hiển thị ngay
             └────────────────────────────┘
                        ▲
             ┌──────────┴─────────────────────┐
source đổi → │ computation(source, previous)  │ ──→ chỉ chạy KHI source đổi:
(colorOptions│   giá trị cũ còn hợp lệ → giữ  │     giá trị mới = kết quả
 .set(...))  │   giá trị cũ mất chỗ → null    │
             └────────────────────────────────┘
```

> **Tóm gọn 1 câu:** `.set()` ghi ngay lập tức; computation chỉ chạy lúc source đổi để quyết định giữ giá trị cũ còn hợp lệ hay reset.

## So sánh với các API khác

| Tiêu chí | signal() | computed() | linkedSignal() |
|----------|----------|------------|----------------|
| Ghi giá trị thủ công (`.set()`) | ✅ | ❌ | ✅ |
| Tự chạy lại khi dependency/source đổi | ❌ | ✅ | ✅ |
| Track dependency tự động | ❌ | ✅ | ✅ |
| Kiểm soát giữ/reset giá trị cũ khi source đổi | ❌ | ❌ | ✅ |

> **Cách đọc bảng này:** quét dọc theo cột `linkedSignal()` — cột duy nhất có đủ ✅ cả 4 tiêu chí, minh chứng nó gộp ưu điểm của 2 API còn lại.

> **Tóm gọn 1 câu:** Chỉ `linkedSignal` thỏa cả 4 tiêu chí — ghi được, tự recompute, track dependency, và kiểm soát được giá trị cũ.

## Khi nào dùng linkedSignal?

Mục này nói về các tình huống thực tế nên chọn `linkedSignal`.

**Nên dùng khi:**

- **Form/selection state cần reset khi source thay đổi** — ví dụ: danh sách option load lại → selection không còn hợp lệ thì tự reset (chính là kịch bản demo trong folder này)
- **UI state phụ thuộc data nhưng user được phép tùy chỉnh** — ví dụ: mặc định suy ra từ data, user đổi ý thì override, data reload thì kiểm tra lại tính hợp lệ
- **Derived state cần override thủ công** — nơi `computed()` bó tay vì read-only

**Không cần dùng khi:**

- Giá trị chỉ đọc, suy ra thuần từ dependency → dùng `computed()` cho đơn giản
- State độc lập, không phụ thuộc source nào → dùng `signal()`

> Lưu ý version: `linkedSignal` ra mắt **experimental trong v19**, **stable từ v20**.

> **Tóm gọn 1 câu:** Dùng khi state phái sinh vừa cần tự reset theo source, vừa cần user ghi đè tay; còn lại hãy chọn `computed` hoặc `signal` cho đơn giản.

## Lưu ý khi dùng (pitfalls)

1. **`previous` là object `{ source, value }`, không phải giá trị thô.** Luôn kiểm tra nó tồn tại trước khi đọc:

   ```ts
   if (previous && previous.value !== null) { ... }
   ```

2. **So sánh tường minh, đừng dùng truthy-check.** Các giá trị như `0`, `''`, `false` là hợp lệ — viết `previous?.value || fallback` sẽ nuốt mất chúng.

3. **Trong template, `null` render thành chuỗi rỗng.** `{{ favoriteColorId() }}` với giá trị `null` hiển thị rỗng chứ không hiện chữ "null". Muốn thân thiện hơn: `{{ favoriteColorId() ?? 'Chưa chọn' }}`.

> **Tóm gọn 1 câu:** Đọc `previous` theo shape `{ source, value }`, so sánh tường minh thay vì truthy-check, và nhớ `null` trong template render thành rỗng.

## Reference

- [Angular 19 Release — linkedSignal](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84)
- [What's New in Angular 19](https://angular.love/angular-19-whats-new)
- [linkedSignal API Docs](https://angular.dev/api/core/linkedSignal)
- [Dependent state with linkedSignal — Angular Guide](https://angular.dev/guide/signals/linked-signal)
