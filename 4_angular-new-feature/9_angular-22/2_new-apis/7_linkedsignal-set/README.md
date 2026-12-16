# linkedSignal: Thêm Option `set` Tùy Biến

## Mục này là gì?

Mục này nói về option `set` tùy biến của `linkedSignal` — và đính chính ngay từ đầu một nhầm lẫn phổ biến. Đọc để biết chính xác cái gì là mới, của bản nào.

Đính chính quan trọng: `linkedSignal` **đã writable từ lúc ra mắt (v19)** — `.set()`/`.update()` luôn có sẵn, không phải thêm mới. Cái mới thật là option **`set`** cho phép chặn hành vi ghi mặc định để **viết ngược (write-back) về source of truth**. Về mặt version, tính năng này nằm trong **v22.1.0** — dòng changelog `add custom set option to linkedSignal` xuất hiện ở mục 22.1.0, **không phải** 22.0.0. Ví von: trước đây `.set()` chỉ ghi vào "bản nháp" local, giờ option `set` cho bạn cắm ống ghi ngược về "cuốn sổ chính".

> **Tóm gọn 1 câu:** `.set()` vốn đã có; cái mới (từ **v22.1**) là option `set` biến linkedSignal thành "view có thể ghi ngược" lên source.

## Vấn đề giải quyết

Mục này nói bài toán mà option `set` giải — khi nào `.set()` mặc định là chưa đủ.

Mặc định, `tempF.set(212)` chỉ ghi giá trị vào chính linkedSignal (local override) — source `tempC` không đổi. Ba tình huống cần nhiều hơn thế:

| Tình huống | Với `.set()` mặc định | Với option `set` |
|---|---|---|
| Hiển thị Fahrenheit, source of truth là Celsius | Ghi F xong là mất đồng bộ với C | `set` convert ngược F→C rồi ghi vào C |
| Field lồng trong parent object (`order.shippingMethod`) | Override local, parent vẫn giá trị cũ | `set` immutable-update parent object |
| Sợ ghi xong phải recompute đắt đỏ | Không kiểm soát được | `set` gọi luôn `rawSet(val)` để ghi trực tiếp |

> **Cách đọc bảng này:** mỗi hàng một tình huống ghi đè — cột giữa cho thấy hành vi mặc định "thừa thiếu" chỗ nào so với cột phải.

Không có option này, bạn phải viết thêm `effect()` đồng bộ 2 chiều — dễ gây loop và khó debug.

> **Tóm gọn 1 câu:** Option `set` sinh ra cho linked-signal mà giá trị ghi vào phải được **phóng xạ ngược** về source (đổi đơn vị, update object cha) thay vì nằm lại local.

## Cú pháp

Mục này trích code thật từ `examples/` của demo.

### Nền cũ: linkedSignal vốn đã `.set()` được

> 📄 **Code ví dụ:** [`examples/01-linkedsignal-von-a-set-uoc-tu-truoc.ts`](examples/01-linkedsignal-von-a-set-uoc-tu-truoc.ts)

- `.set(10)` và `.update(v => v + 1)` trên linkedSignal **đã làm được từ trước v22** — KHÔNG phải tính năng mới.

### Mới v22.1: custom `set` viết ngược về source

> 📄 **Code ví dụ:** [`examples/02-moi-v22-custom-set-viet-nguoc-ve-source.ts`](examples/02-moi-v22-custom-set-viet-nguoc-ve-source.ts)

- Thêm key `set: (valF) => tempC.set(((valF - 32) * 5) / 9)` vào linkedSignal — `tempF.set(212)` giờ quy đổi ngược ghi vào `tempC` (source thành 100).

Signature: `set: (value, rawSet) => void` — `value` là thứ người gọi truyền vào, `rawSet` là setter mặc định nếu bạn vẫn muốn ghi trực tiếp.

### Update property lồng trong parent object

> 📄 **Code ví dụ:** [`examples/03-custom-set-update-property-trong-parent-object.ts`](examples/03-custom-set-update-property-trong-parent-object.ts)

- `set` nhận giá trị mới rồi `order.update(current => ({ ...current, shippingMethod: newMethod }))` — cập nhật property lồng, parent vẫn bất biến.

### Dùng `rawSet` khi muốn ghi trực tiếp

> 📄 **Code ví dụ:** [`examples/04-dung-rawset-khi-muon-ghi-truc-tiep.ts`](examples/04-dung-rawset-khi-muon-ghi-truc-tiep.ts)

- Trong `set: (valF, rawSet) => { … }`: vừa write-back về `tempC`, vừa gọi `rawSet(valF)` để ghi trực tiếp, tránh recompute đắt đỏ.

> **Tóm gọn 1 câu:** Thêm đúng một key `set` vào options của linkedSignal — chữ ký `(value, rawSet)` cho phép chọn write-back, ghi trực tiếp, hoặc cả hai.

## Flow hoạt động từng bước

Mục này đi theo ví dụ Fahrenheit/Celsius để thấy từng bước dữ liệu chảy.

- `tempF.set(212)`: Angular gọi `set(212, rawSet)` → tính ngược `(212 − 32) × 5/9 = 100` ghi vào `tempC` → computation chạy lại → hai bên khớp (212/100); đối chiếu nhánh không có option `set` (chỉ local override, "bản nháp" mồ côi) và nhánh dùng `rawSet` (ghi trực tiếp, chú ý nhất quán với giá trị computation suy ra).

> 📄 **Kịch bản:** [`examples/06-kich-ban-temp-f-set-212.txt`](examples/06-kich-ban-temp-f-set-212.txt)

> **Tóm gọn 1 câu:** `set()` biến thao tác ghi thành "sửa source thật" — computation tự chạy lại và mọi reader của source đều thấy dữ liệu mới.

## API — phần nào cũ, phần nào mới

Mục này tách rạch ròi các thành phần của linkedSignal theo mốc version. Đọc để khỏi cite sai nguồn như các bài tổng hợp.

| Phương thức / option | Mô tả | Từ khi nào |
|--------|-------------|------------|
| `linkedSignal(() => expr)` / `linkedSignal({source, computation})` | Tạo linked signal | v19 (experimental) — stable từ v20 |
| `.set(value)` / `.update(fn)` / `.asReadonly()` | Ghi đọc vốn có của WritableSignal | Có từ đầu |
| **Option `set: (value, rawSet) => void`** | Tùy biến hành vi ghi, write-back về source | ✅ **v22.1.0** |
| Option `equal`, `debugName` | So sánh giá trị / tên DevTools | Có từ đầu |

> **Cách đọc bảng này:** đọc cột "Từ khi nào" trước để tách phần cũ và phần mới — chỉ một dòng là tính năng mới, và lưu ý nó thuộc **v22.1** chứ không phải v22.0.

> **Tóm gọn 1 câu:** Cả nhà linkedSignal có từ v19; tân binh duy nhất là option `set`, và tân binh này về đội **v22.1**.

## Khi nào dùng?

Mục này trả lời câu hỏi "bài toán nào xứng đáng dùng option `set`". Đọc trước khi refactor những chỗ đang dùng `effect` đồng bộ ngược.

**Nên dùng option `set` khi:**

- Linked signal là **biểu diễn khác** của cùng một dữ liệu (F/C, % / fraction, slug / title) — ghi vào biểu diễn phải sửa bản gốc
- Cần update **property lồng** trong object signal lớn mà không đụng các key khác
- Muốn tránh cặp `computed` + `effect` hai chiều đồng bộ thủ công

**Không cần dùng khi:**

- Giá trị user nhập chỉ là override tạm, source không cần biết → `.set()` thường đủ
- Phép quy đổi ngược tốn kém/mất mát thông tin — cân nhắc ghi thẳng vào source thay vì làm linkedSignal trung gian

> **Tóm gọn 1 câu:** Dùng khi "mỗi thao tác ghi là một lần sửa source thật"; còn override tạm thì .set() thường đủ.

## Lưu ý khi dùng (pitfalls)

1. **Đừng nhầm version**: tài liệu/blog tổng kết "Angular 22 features" thường gộp chung 22.0 + 22.1 — dòng `add custom set option to linkedSignal` nằm ở **v22.1.0** (29/07/2026), project khóa 22.0.x chưa có.
2. **Write-back làm computation chạy lại**: nếu `set` vừa sửa source vừa `rawSet` cùng giá trị "độ phóng đại" khác nhau (như F/C làm tròn), lần recompute sau có thể lệch — cân nhắc dùng một trong hai cơ chế.
3. **`set` nhận `(value, rawSet)`**: quên parameter 2 mà vẫn muốn ghi trực tiếp là mất lối thoát; ngược lại quên `rawSet` khi cần là computation chạy vô ích.
4. **Không có migration bắt buộc** — option hoàn toàn additive, code cũ giữ nguyên hành vi:

> 📄 **Code ví dụ:** [`examples/05-migration.ts`](examples/05-migration.ts)

> **Tóm gọn 1 câu:** Nhớ ba điều: version thật là v22.1, write-back sẽ kick lại computation, và `rawSet` tồn tại để bạn không phải tự tính lại những gì đã biết.

## Reference

- [Angular v22.1.0 changelog — feat(core): add custom set option to linkedSignal](https://github.com/angular/angular/releases/tag/v22.1.0)
- [linkedSignal API](https://angular.dev/api/core/linkedSignal)
- [Dependent state with linkedSignal — Customizing the set operation](https://angular.dev/guide/signals/linked-signal)
- [Angular 22 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v22-c52bb83a4664)
