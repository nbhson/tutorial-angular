# Converting Function — Chuyển đổi giá trị trong AngularJS 1.x

> ⚠️ **Nội dung legacy**: bài này thuộc giáo trình **AngularJS 1.x** — framework đã **EOL từ 01/2022**.
> Chỉ đọc để hiểu lịch sử và đối chiếu với Angular hiện đại. **KHÔNG dùng cho project mới.**
> Xem bản modern ở `3_angular-tutorial/10-angular-pipe`.

## Mục tiêu

Sau bài này bạn sẽ:

- Hiểu các cách chuyển đổi (convert) giá trị trong AngularJS 1.x: string ↔ number, date, boolean.
- Biết các hàm global API của AngularJS: `angular.lowercase`, `angular.uppercase`, `angular.isString`...
- Biết vị trí đúng của việc convert: trong **controller/service**, không nên trong template.
- Đối chiếu được với Angular hiện đại (Pipe) và JavaScript thuần (`Number()`, `parseInt()`...).

## Khái niệm

Mục này nói về việc convert nên đặt ở đâu trong app và dùng gì để convert. Đọc để chọn đúng chỗ đặt logic — đặt sai chỗ thì code khó test và khó bảo trì về sau.

Trong AngularJS 1.x, việc chuyển đổi dữ liệu thường xảy ra ở 3 chỗ. Hãy ví von như đổi tiền: nên đổi một lần ở quầy đổi tiền (controller/service) cho sổ sách rõ ràng, chứ đừng đổi lắt nhắt ngay quầy hàng (template) mỗi khi cần thanh toán.

| Nơi convert | Ví dụ | Khuyến nghị |
|---|---|---|
| Controller / Service | `Number($scope.input)` | ✅ Nên — logic nằm ở JS |
| Template (expression) | `{{ +price }}` | ⚠️ Chỉ convert nhẹ |
| Filter / Pipe | `{{ price | number }}` | ✅ Nên cho hiển thị |

> **Cách đọc bảng này:** đọc từ trái sang phải — nơi đặt code convert, ví dụ cú pháp cụ thể, và mức khuyến nghị (✅ nên dùng, ⚠️ chỉ dùng cho convert nhẹ). Quy tắc chung: tính toán đặt ở JS, template chỉ lo hiển thị.

### Global API của AngularJS (đã deprecated một phần)

> 📄 **Code ví dụ:** [`examples/01-global-api-cua-angularjs-a-deprecated-mot-phan.js`](examples/01-global-api-cua-angularjs-a-deprecated-mot-phan.js)

> **Tóm gọn 1 câu:** Convert nên ở controller/service hoặc filter cho hiển thị — như đổi tiền nên ở quầy, đừng đổi lắt nhắt ngay quầy hàng.

## Ví dụ code

Mục này nói về hai tình huống convert gặp hằng ngày: biến input của người dùng thành số, và biến chuỗi ISO thành `Date`. Đọc để xem cách làm đúng nằm ở file nào, code như thế nào.

### 1. Convert input người dùng thành số

Vì sao phải convert? Vì form input luôn trả về **string** — kể cả khi người dùng gõ con số. Muốn tính toán phải đổi sang number, giống như tiền lẻ phải đổi ra tờ đủ lớn mới chia được.

> 📄 **Code ví dụ:** [`examples/02-1-convert-input-nguoi-dung-thanh-so.html`](examples/02-1-convert-input-nguoi-dung-thanh-so.html)

> 📄 **Code ví dụ:** [`examples/03-1-convert-input-nguoi-dung-thanh-so.js`](examples/03-1-convert-input-nguoi-dung-thanh-so.js)

### 2. Convert date từ ISO string

Chuỗi ISO như địa chỉ viết tay — muốn so sánh hay format thì phải "phiên dịch" thành `Date` trước đã.

> 📄 **Code ví dụ:** [`examples/04-2-convert-date-tu-iso-string.js`](examples/04-2-convert-date-tu-iso-string.js)

> 📄 **Code ví dụ:** [`examples/05-2-convert-date-tu-iso-string.html`](examples/05-2-convert-date-tu-iso-string.html)

> **Tóm gọn 1 câu:** Input của form là string, date trả về là ISO string — đều phải "phiên dịch" một lần trong controller rồi mới tính toán hay hiển thị.

## Đối chiếu với Angular hiện đại

Mục này nói về "cái cũ sang cái mới gọi tên thế nào". Đọc để khi đọc code Angular hiện đại không bị bỡ ngỡ — bản chất bài toán vẫn vậy, chỉ đổi cách viết.

| AngularJS 1.x | Angular hiện đại | Ghi chú |
|---|---|---|
| `angular.lowercase()` / `angular.uppercase()` | `value.toLowerCase()` / `toUpperCase()` (JS thuần) | Global API đã bị xóa từ Angular 4 |
| `{{ x | number }}`, `{{ d | date }}` | `{{ x \| number }}`, `{{ d \| date }}` (Pipe, typed) | Cú pháp giống, nhưng Pipe là class có `PipeTransform` |
| `ng-true-value="'1'"` | `[ngModelOptions]` hoặc xử lý trong component | Reactive Forms không cần trick này |
| Filter `currency` | `CurrencyPipe` với `Intl.NumberFormat` | Hiện đại dùng `Intl` API |
| Convert trong controller | Convert trong service hoặc `computed()` signal | State được bọc trong service |

> **Cách đọc bảng này:** mỗi dòng là một cặp "cũ → mới": cột đầu là cách làm trong AngularJS 1.x, cột giữa là đối tác hiện đại, cột Ghi chú nêu điểm khác biệt đáng nhớ.

Ví dụ tương đương với Angular hiện đại — custom pipe thay cho hàm convert hiển thị:

> 📄 **Code ví dụ:** [`examples/06-oi-chieu-voi-angular-hien-ai.ts`](examples/06-oi-chieu-voi-angular-hien-ai.ts)

> **Tóm gọn 1 câu:** Bài toán convert không đổi, chỉ đổi "địa chỉ": từ global API/filter trong AngularJS sang JS thuần, Pipe và signals ở Angular hiện đại.

## Lỗi thường gặp

Mục này nói về 5 cái bẫy khi convert. Đọc trước để khỏi sa vào — mỗi lỗi đều kèm cách né ngay tại chỗ.

1. **Cộng string thay vì số**: input của `ng-model` có thể là string. `{{ price + qty }}` sẽ nối chuỗi `"1020"` thay vì `30`. Luôn convert bằng `Number()` trong controller.
2. **Dùng `parseInt` không có radix**: `parseInt('08')` trên môi trường cũ trả về 0. Luôn truyền `parseInt(value, 10)`.
3. **`angular.lowercase` đã bị xóa**: nếu copy code cũ sang Angular 4+ sẽ lỗi. Dùng `String.prototype.toLowerCase()`.
4. **Convert trong template quá nhiều**: `{{ (+a) * (+b) | number:2 }}` khó đọc và khó test. Đưa vào controller/pipe.
5. **Quên `isNaN` fallback**: `Number('abc')` trả về `NaN`, nhân lên thành `NaN` và hiển thị `NaN` trên UI.

> **Tóm gọn 1 câu:** Năm lỗi trên đều cùng một mối: không tin tưởng kiểu dữ liệu đầu vào — luôn convert chủ động và kiểm tra kết quả trước khi dùng.

## Bài tập

Mục này là phần tự luyện. Làm theo thứ tự 1 → 4 để đi từ AngularJS cũ sang Angular hiện đại, bài 4 chính là "cây cầu" nối hai thế hệ.

1. Viết controller nhận `giá` và `số lượng` từ 2 input, hiển thị tổng bằng filter `currency` (mặc định `$`), sau đó đổi sang `number` với 0 số thập phân.
2. Viết filter custom `bytes` nhận số byte và trả về `"1.2 MB"` (convert số → chuỗi dễ đọc).
3. Nhận danh sách JSON có trường `createdAt` (ISO string), convert sang `Date` trong controller rồi hiển thị bằng filter `date`.
4. Ánh xạ: viết lại bài 2 thành custom Pipe trong Angular hiện đại (standalone), so sánh độ dài code.

> **Tóm gọn 1 câu:** Làm đủ 4 bài là bạn đi hết một vòng: convert số, convert ra chuỗi dễ đọc, convert date, rồi chuyển toàn bộ sang Pipe hiện đại.

## Reference

- [AngularJS Global API (docs cũ)](https://docs.angularjs.org/api/ng/function)
- [AngularJS `date` filter](https://docs.angularjs.org/api/ng/filter/date)
- [Pipe — Angular.dev](https://angular.dev/guide/pipes)
- [Intl.NumberFormat — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)
