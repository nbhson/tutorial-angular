# 8. KeyValue Pipe — Hỗ trợ Optional Keys (Angular 21)

## Mục này về cái gì?

Mục này trả lời: v21 đổi gì ở `KeyValuePipe` và **đổi ở tầng nào** (typing chứ không phải runtime). Ví von: chiếc máy ép plastic (pipe) vẫn ép y như cũ; thứ được nâng cấp là **cái nhãn dán lên thành phẩm** — trước đây nhãn ghi "không rõ loại", giờ máy đọc đúng cả những tài liệu có trang tùy chọn (`Partial<T>`).

Commit gốc trong changelog v21.0.0 (mục common): **"Support of optional keys for the KeyValue pipe" (#48814)**.

**Đính chính quan trọng về bản chất thay đổi** (đã đối chiếu diff source `keyvalue_pipe.ts` giữa tag 20.x và 21.0.0):

- Trước đây tài liệu folder này mô tả "`KeyValue` interface bị thay đổi để tương thích optional keys" — **không đúng**. Interface `KeyValue<K, V>` và toàn bộ runtime của pipe (sắp xếp, tạo mảng entry, so sánh) **giữ nguyên từng dòng**.
- Thực tế: v21 thêm **một overload typing** cho hàm `transform`:

> 📄 **Code ví dụ:** [`examples/05-overload-transform-trong-source.ts`](examples/05-overload-transform-trong-source.ts)

Nhờ overload này, khi input là `Partial<User>` / object có optional properties, template type-checking suy ra `item.key` là `'name' | 'age'` (thay vì lỏng lẻo) và `item.value` phản ánh đúng kiểu value (có `| undefined` tương ứng) — IDE autocomplete và `strictTemplates` "hiểu" dữ liệu hơn.

> **Tóm gọn 1 câu:** Không có thay đổi hành vi — v21 chỉ thêm overload khai kiểu cho `transform`, để pipe "nói chuyện" đúng với object `Partial<T>`/optional keys dưới strict template checking.

## Vấn đề giải quyết

Mục này cho thấy lỗi typing kinh điển với `strictTemplates` trước overload mới.

Với Angular ≤ v20, kiểu trả về của pipe với object được khai qua index signature tổng quát, nên khi model có optional keys:

> 📄 **Code ví dụ:** [`examples/01-truoc-angular-21-typing-khong-bao-phu-optional.ts`](examples/01-truoc-angular-21-typing-khong-bao-phu-optional.ts)

- Model `interface User { name?: string; age?: number }` + template `<div *ngFor="let item of user | keyvalue">` — vẫn chạy, nhưng type của `item.key`/`item.value` không phản ánh đúng optional keys dưới `strictTemplates`.

Hệ quả thực tế:

- `item.key` mất liên kết với danh sách khóa thật của interface → typo không bị bắt, autocomplete kém.
- Xử lý value theo từng key (khi `key === 'age'`) phải cast thủ công vì TypeScript không narrow được.
- Với `Partial<User>` hay object trả về từ API, strict mode hoặc "bơ" hoặc "than oan" — không mô tả trung thực dữ liệu.

> **Tóm gọn 1 câu:** Pipe chạy đúng nhưng khai kiểu sai giọng với optional keys — dev mất type-safety ở đúng chỗ hay lỗi nhất: lặp key-value để render.

## Cú pháp

Mục này dùng đúng code demo folder: một signal `Partial<User>` đưa vào `| keyvalue`.

### Sau Angular 21 — cùng code, kiểu chính xác hơn

- Class vẫn khai `user = signal<Partial<User>>({ name: 'Nguyen Van A' })` — chỉ khác là kiểu giờ tương thích `Partial<T>`/optional properties, strict template + IDE autocomplete chính xác hơn.

> 📄 **Code ví dụ:** [`examples/02-sau-angular-21-typing-ung-cho-optional-keys.ts`](examples/02-sau-angular-21-typing-ung-cho-optional-keys.ts)

- Template không đổi một dòng nào: vẫn `*ngFor` trên `user() | keyvalue`, in `item.key`/`item.value` — chỉ type là chính xác hơn.

> 📄 **Code ví dụ:** [`examples/03-sau-angular-21-typing-ung-cho-optional-keys.html`](examples/03-sau-angular-21-typing-ung-cho-optional-keys.html)

### Component trọn vẹn (demo)

> 📄 **Code ví dụ:** [`examples/04-component.ts`](examples/04-component.ts)

- `UserProfileComponent`: signal `Partial<User>` với `{ name: 'Nguyen Van A', age: 25 }` (`isActive`/`email` có thể vắng mặt — type vẫn đúng) render bằng `*ngFor` qua `user() | keyvalue`.

Pipe nhận tham số thứ hai không bắt buộc là `compareFn` để tùy biến thứ tự sort — mặc định sắp theo `defaultComparator`. Đây là behavior cũ, không đổi ở v21.

> **Tóm gọn 1 câu:** Không có API mới để học — bạn viết hệt như cũ, TypeScript âm thầm hiểu đúng hơn khi model là `Partial<T>`.

## Cách hoạt động chi tiết

Mục này mô tả flow render demo và điểm mà overload tham gia (compile-time, không phải runtime).

### Flow biên dịch (nơi thay đổi thật sự nằm)

- Ba bước compile-time: resolve generic `T = Partial<User>` → chọn overload mới, kiểu kết quả `Array<KeyValue<'name' | 'age', string | number | undefined>>`; strictTemplates check từng binding — `item.key` autocomplete đúng 2 khóa, `item.value` có `| undefined` ép xử lý; input nullish thì overload trả `null` khớp khai báo.

> 📄 **Sơ đồ:** [`examples/06-flow-bien-dich-qua-overload.txt`](examples/06-flow-bien-dich-qua-overload.txt)

### Flow runtime (không đổi)

- Khi chạy, pipe vẫn làm ba việc y hệt v20: `Object.keys` dựng mảng `[{key, value}]` → sort bằng `defaultComparator` nếu không truyền `compareFn` → trả iterable đã sort cho `*ngFor` cập nhật DOM; overload không sinh code runtime khác.

> 📄 **Sơ đồ:** [`examples/07-flow-runtime-khong-doi.txt`](examples/07-flow-runtime-khong-doi.txt)

> **Tóm gọn 1 câu:** Overload chỉ "nói" với trình biên dịch; khi chạy, pipe vẫn dựng–sắp–render đúng như mọi version trước.

## So sánh các tầng của thay đổi

| Tầng | Có đổi ở #48814? | Chi tiết |
|---|---|---|
| `KeyValue<K, V>` interface | ❌ | Vẫn 2 field `key`/`value`, không generic mới |
| Runtime `transform` (sort, diff) | ❌ | Code path giữ nguyên |
| Declaration typing | ✅ | Thêm overload `transform<T>` map `keyof T` + `T[keyof T]` |
| Hành vi với Map/array input | ❌ | Overload cũ vẫn phục vụ |
| Template type-checking | ✅ (hưởng lợi) | `item.key`/`item.value` chính xác với object thường |

> **Cách đọc bảng này:** chỉ 2 hàng ✅ — mọi mô tả nào nói vượt quá ("API mới", "hành vi đổi", "interface đổi") là đọc lộn tầng: đây là **typing improvement**, không phải feature runtime.

> **Tóm gọn 1 câu:** Một hàng changelog nhỏ nhưng hay bị hiểu to: chỉ declaration file đổi, mọi thứ chạy thật giữ nguyên.

## Khi nào quan tâm?

**Thấy lợi ích rõ khi:**

- Bật `strictTemplates` và render object "không biết trước khóa nào có" — profile từ API, `Partial<Dto>`, JSON dynamic
- Muốn autocomplete trên `item.key` hoặc narrow value theo key trong template/component
- Code review từng phải thêm `as any` cho kết quả `keyvalue` — hết cần

**Không cần làm gì khi:**

- Dùng pipe với `Map` — overload cũ vẫn phục vụ đúng
- Chưa bật strict template — lợi ích compile-time không hiển hình, code chạy y nguyên
- Cần thứ tự keys chặt chẽ — remember pipe **sắp xếp mặc định**; nếu không muốn sort thì đây vẫn là "issue" cũ mà #48814 không đụng tới

> **Tóm gọn 1 câu:** Đây là feature "hưởng thụ thụ động": nâng Angular + strictTemplates là tự thấy typing đỡ hơn, không có gì để migrate.

## Lưu ý khi dùng (pitfalls + version note)

1. **Version note:** vào v21.0.0 (19/11/2025) dưới dạng **feat typing** #48814; cùng section common còn có "update to cldr 47" (#64032) ảnh hưởng date/number pipe khác chứ không liên quan keyvalue.
2. **Kết quả vẫn có thể `null`** — overload khai `... : null` khi input nullish; đừng index vào kết quả pipe mà không nghĩ tới trường hợp này.
3. **Sort mặc định là defaultComparator** — số xếp theo string ("10" trước "2") nếu không truyền compareFn; hiểu nhầm kinh điển, không liên quan bản nâng cấp này.
4. **Value có `| undefined` trong type** — với `Partial<T>`, template sẽ đòi bạn xử lý undefined khi làm phép toán trên `item.value`; đây là tính năng (bắt lỗi sớm) chứ không phải bug.
5. **Đừng viết hướng dẫn nội bộ kiểu "KeyValue pipe đã được viết lại trong v21"** — như đã đính chính ở trên, chỉ có overload typing được thêm.

> **Tóm gọn 1 câu:** Nâng cấp miễn phí, không migrate, không đổi hành vi — chỉ nhớ pipe vẫn null khi input null và vẫn sort mặc định.

## Reference

- [Release notes 21.0.0 — GitHub](https://github.com/angular/angular/releases/tag/21.0.0)
- [PR #48814 — Support of optional keys for the KeyValue pipe](https://github.com/angular/angular/pull/48814)
- [KeyValuePipe API — angular.dev](https://angular.dev/api/common/KeyValuePipe)
- [Template type checking — angular.dev](https://angular.dev/tools/cli/template-typecheck)
- [Announcing Angular v21 — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Angular 21 – what's new — angular.love](https://angular.love/angular-21-whats-new)
