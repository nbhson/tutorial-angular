# linkedSignal: Thêm Option `set` Tùy Biến

## Tổng quan

Mục này nói về option `set` tùy biến của `linkedSignal` — và đính chính ngay từ đầu một nhầm lẫn phổ biến. Đọc để biết chính xác cái gì là mới của v22.

Đính chính quan trọng: `linkedSignal` **đã writable từ trước** (có `.set()`/`.update()` từ lúc ra mắt) — không phải v22 mới thêm. Thay đổi thật trong Angular 22 là thêm option **`set` tùy biến** trong options, cho phép chặn (override) hành vi ghi mặc định để viết ngược (write back) về source of truth. Ví von: trước đây `.set()` chỉ ghi vào "bản nháp" local, giờ option `set` cho bạn cắm ống ghi ngược về "cuốn sổ chính".

## Tính năng chính

Mục này tách phần cũ và phần mới để khỏi nhầm. Đọc để biết signature `set(value, rawSet)` hoạt động ra sao và dùng khi nào.

- **Đã writable từ trước**: `linkedSignal` luôn trả về `WritableSignal` — `.set()`, `.update()`, `.asReadonly()` đều có sẵn
- **Mới trong v22: option `set`**: `linkedSignal(computation, { set })` hoặc `linkedSignal({ source, computation, set })`
- **Signature**: `set: (value, rawSet) => void` — `rawSet` là setter mặc định để ghi trực tiếp khi cần
- **Use case**: Convert ngược (Fahrenheit → Celsius), update property lồng trong parent object, tránh `effect` đồng bộ 2 signals gây cycle

## Ví dụ Code

### linkedSignal vốn đã `.set()` được từ trước

> 📄 **Code ví dụ:** [`examples/01-linkedsignal-von-a-set-uoc-tu-truoc.ts`](examples/01-linkedsignal-von-a-set-uoc-tu-truoc.ts)

### Mới v22: Custom `set` viết ngược về source

> 📄 **Code ví dụ:** [`examples/02-moi-v22-custom-set-viet-nguoc-ve-source.ts`](examples/02-moi-v22-custom-set-viet-nguoc-ve-source.ts)

### Custom `set` update property trong parent object

> 📄 **Code ví dụ:** [`examples/03-custom-set-update-property-trong-parent-object.ts`](examples/03-custom-set-update-property-trong-parent-object.ts)

### Dùng `rawSet` khi muốn ghi trực tiếp

> 📄 **Code ví dụ:** [`examples/04-dung-rawset-khi-muon-ghi-truc-tiep.ts`](examples/04-dung-rawset-khi-muon-ghi-truc-tiep.ts)

## Tham Chiếu API

| Phương thức | Mô tả | Từ khi nào |
|--------|-------------|------------|
| `linkedSignal(() => expr)` | Tạo một linked signal có thể ghi | Có từ trước v22 |
| `.set(value)` | Đặt giá trị trực tiếp | Có từ trước v22 |
| `.update(fn)` | Cập nhật qua hàm | Có từ trước v22 |
| `option set(value, rawSet)` | Tùy biến hành vi ghi, write-back về source | ✅ **Mới v22** |
| `.asReadonly()` | Lấy phiên bản chỉ đọc | Có sẵn |

> **Cách đọc bảng này:** đọc cột "Từ khi nào" trước để tách phần cũ và phần mới — chỉ một dòng là ✅ mới v22, bốn dòng còn lại vốn có sẵn.

> **Tóm gọn 1 câu:** `.set()` vốn có từ trước; cái mới của v22 là option `set(value, rawSet)` cho bạn cắm ống ghi ngược về source of truth thay vì ghi đè bản nháp local.

## Migration

Không cần thay đổi gì cho các app hiện có. Option `set` mới hoàn toàn bổ sung thêm — chỉ dùng khi bạn cần write-back về source thay vì ghi đè local:

> 📄 **Code ví dụ:** [`examples/05-migration.ts`](examples/05-migration.ts)

## Tham khảo
- [Angular v22 changelog — feat(core): add custom set option to linkedSignal](https://github.com/angular/angular/releases/tag/v22.0.0)
- [Angular 22 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v22-c52bb83a4664)
