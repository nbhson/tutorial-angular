# Comparing Function — So sánh giá trị trong AngularJS 1.x

> ⚠️ **Nội dung legacy**: bài này thuộc giáo trình **AngularJS 1.x** — framework đã **EOL từ 01/2022**.
> Chỉ đọc để hiểu lịch sử và đối chiếu với Angular hiện đại. **KHÔNG dùng cho project mới.**
> Xem bản modern ở `3_angular-tutorial/16-angular-service`.

## Mục tiêu

Sau bài này bạn sẽ:

- Phân biệt `==` / `===` / `angular.equals()` trong AngularJS 1.x.
- Dùng `angular.equals()` để so sánh sâu (deep compare) object và array.
- Hiểu vai trò của hàm so sánh trong `$watch`, filter `orderBy` và dirty check của form.
- Đối chiếu với Angular hiện đại (`Object.is`, `===`, deep-equal trong test) và React.

## Khái niệm

Mục này nói về 3 cách so sánh giá trị trong AngularJS 1.x và khi nào dùng cái nào. Đọc xong bạn sẽ biết vì sao hai object "trông giống nhau" mà `===` vẫn bảo khác.

Hãy ví von như nhận diện người: `===` hỏi "có phải đúng một người đó không" (so thẻ căn cước — tức tham chiếu), còn `angular.equals` hỏi "hai người có giống nhau từng điểm không" (soi từng chi tiết — deep compare). Dùng nhầm cái này khi cần cái kia là tương tác trong app sẽ sai không thương tiếc.

| Cách | So sánh | Dùng khi nào |
|---|---|---|
| `==` | Lỏng (có ép kiểu) | Hầu như **không nên** dùng |
| `===` | Chặt, theo tham chiếu với object | Primitive: string, number, boolean |
| `angular.equals(a, b)` | Sâu (deep): so từng property | Object, array, JSON data |

> **Cách đọc bảng này:** cột Cách là cú pháp, cột So sánh cho biết nó so "lỏng hay chặt, nông hay sâu", cột Dùng khi nào gợi ý tình huống phù hợp — đọc theo dòng để chọn đúng công cụ.

`angular.equals` trả về `true` khi:

- Hai giá trị primitive bằng nhau (`NaN` được coi là bằng `NaN` — khác với `===`).
- Hai object/array có **cùng số key** và mọi giá trị tương ứng đều `angular.equals` bằng nhau.
- Hai giá trị cùng tham chiếu.

> **Tóm gọn 1 câu:** `===` so thẻ căn cước (tham chiếu), `angular.equals` soi từng chi tiết (deep compare) — muốn so nội dung object/array thì phải dùng deep compare.

## Ví dụ code

Mục này nói về 4 tình huống dùng hàm so sánh trong thực chiến: dirty check form, `$watch`, comparator của `orderBy` và unit test. Đọc để thấy mỗi tình huống "mượn" cách so sánh nào.

### 1. So sánh hai object từ form (dirty check thủ công)

Tình huống kinh điển: kiểm tra form đã bị thay đổi so với bản gốc chưa — giống như bạn chụp ảnh màn hình đầu giờ, cuối giờ so lại để biết có ai "đụng tay" vào hay chưa.

> 📄 **Code ví dụ:** [`examples/01-1-so-sanh-hai-object-tu-form-dirty.js`](examples/01-1-so-sanh-hai-object-tu-form-dirty.js)

> 📄 **Code ví dụ:** [`examples/02-1-so-sanh-hai-object-tu-form-dirty.html`](examples/02-1-so-sanh-hai-object-tu-form-dirty.html)

### 2. Hàm so sánh với `$watch`

`$watch` nhận tham số thứ 3 là `objectEquality` — dùng `angular.equals` bên trong:

> 📄 **Code ví dụ:** [`examples/03-2-ham-so-sanh-voi-watch.js`](examples/03-2-ham-so-sanh-voi-watch.js)

> ⚠️ Deep watch với object lớn rất tốn hiệu năng — mỗi digest cycle phải duyệt toàn bộ object.

### 3. Comparator trong `orderBy` filter

Filter `orderBy` nhận comparator function, ví dụ sắp xếp theo độ dài tên: `$scope.byNameLength = function (user) { return (user.name || '').length; };`.

### 4. So sánh trong unit test (Jasmine)

Dùng `angular.equals` thay `toBe` (vì `toBe` so tham chiếu, hai object cùng nội dung nhưng khác reference sẽ fail):

> 📄 **Code ví dụ:** [`examples/04-4-so-sanh-trong-unit-test-jasmine.js`](examples/04-4-so-sanh-trong-unit-test-jasmine.js)

> **Tóm gọn 1 câu:** Bốn tình huống, một nguyên tắc: so nội dung thì dùng deep compare, so "đúng một đối tượng đó" thì dùng tham chiếu — chọn sai là bug ngầm.

## Đối chiếu với Angular hiện đại

Mục này nói về việc Angular hiện đại giải quyết bài toán so sánh thế nào. Đọc để hiểu vì sao signals khiến deep compare thủ công gần như biến mất.

| AngularJS 1.x | Angular hiện đại / JS hiện đại | Ghi chú |
|---|---|---|
| `angular.equals(a, b)` | `Object.is(a, b)` cho primitive; deep-equal trong test (Vitest `toEqual`) | Không có deep-equal built-in ở runtime |
| `$watch(..., true)` (deep watch) | `effect()` với signals — tự track đúng property được đọc | Không cần deep compare |
| `$watchCollection` | `computed()` / `effect()` trên signal | Signals tự biết khi nào thay đổi |
| Dirty check toàn app ($digest) | `OnPush` + signals | Không còn "check mọi thứ mỗi vòng" |
| `orderBy:comparator` | Custom `computed()` sắp xếp trước khi render | Sort là logic, không nằm ở view |

> **Cách đọc bảng này:** mỗi dòng là một cặp "cũ → mới": cột đầu là cách AngularJS 1.x làm, cột giữa là cách hiện đại thay thế, cột Ghi chú chốt ý chính cần nhớ.

Ví dụ tương đương với Angular hiện đại — không còn cần deep compare thủ công:

> 📄 **Code ví dụ:** [`examples/05-oi-chieu-voi-angular-hien-ai.ts`](examples/05-oi-chieu-voi-angular-hien-ai.ts)

> **Tóm gọn 1 câu:** Angular hiện đại lật ngược cách chơi: thay vì "so để biết gì thay đổi", signals tự báo động đúng chỗ thay đổi — bạn gần như không phải tự so sánh nữa.

## Lỗi thường gặp

Mục này nói về 5 cái bẫy khi so sánh giá trị. Đọc trước để nhận diện được khi bug "trông vô lý" xuất hiện.

1. **Dùng `===` cho object/array**: `{a: 1} === {a: 1}` là `false` vì so tham chiếu. Muốn so nội dung phải deep compare (trong test dùng `toEqual`).
2. **Deep watch object lớn**: `$watch(..., true)` duyệt cả cây object mỗi digest cycle → chậm thấy rõ. Cân nhắc watch từng property.
3. **`==` với `null`/`undefined`**: `0 == ''` là `true`, `"1" == 1` là `true`. Luôn dùng `===`.
4. **Quên `angular.copy` trước khi lưu bản gốc**: nếu chỉ gán `$scope.original = $scope.profile` thì 2 biến cùng tham chiếu — mọi thay đổi đều "giống nhau".
5. **`angular.equals` bỏ qua property bắt đầu bằng `$`**: hai object có thể "bằng nhau" dù khác `$id`/`$$hashKey` của AngularJS — thường là điều mong muốn, nhưng dễ gây nhầm khi debug.

> **Tóm gọn 1 câu:** Hầu hết bug so sánh xuất phát từ một nhầm lẫn: tưởng đang so nội dung mà thực ra đang so tham chiếu (hoặc ngược lại).

## Bài tập

Mục này là phần tự luyện với 3 bài tăng dần độ khó, bài cuối là "cây cầu" sang Angular hiện đại.

1. Viết controller quản lý giỏ hàng: thêm/xóa item, dùng `angular.equals` so giỏ hiện tại với lần lưu gần nhất, hiện nút "Lưu" chỉ khi có thay đổi.
2. Viết unit test Jasmine cho 1 service merge dữ liệu, thử `toBe` để thấy fail, rồi đổi sang `angular.equals`.
3. Ánh xạ bài 1 sang Angular hiện đại: 2 signals + 1 `computed`; so sánh số dòng code.

> **Tóm gọn 1 câu:** Làm đủ 3 bài, bạn sẽ cảm nhận trực tiếp vì sao signals khiến việc so sánh thủ công trở nên dư thừa.

## Reference

- [`angular.equals` — docs AngularJS](https://docs.angularjs.org/api/ng/function/angular.equals)
- [`$watch` scope — docs AngularJS](https://docs.angularjs.org/api/ng/type/$rootScope.Scope)
- [Signals — Angular.dev](https://angular.dev/guide/signals)
- [`toEqual` — Vitest API](https://vitest.dev/api/expect.html#toequal)
- [Object.is — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/is)
