# 5. CLI trong v20 (đã hiệu chỉnh — KHÔNG có `ng analyze` / `ng performance`)

> Đính chính toàn file: **KHÔNG có `ng analyze` / `ng performance` / `generate --mock`**.
> CLI thật trong v20: schematic **`--zoneless`**, **template HMR mặc định (stable trong v20)**,
> builder **esbuild** nhanh hơn, `ng update @angular/core @angular/cli`, và `TestBed.tick()` (#60993) cho test.

## Commands đúng (v20)

Mục này liệt kê các lệnh CLI thật sự tồn tại trong v20 — đã lọc bỏ những lệnh "ma" như `ng analyze`, `ng performance`.

> 📄 **Code ví dụ:** [`examples/01-commands-ung-v20.sh`](examples/01-commands-ung-v20.sh)

## Tại sao cần?

Mục này nói về các "nỗi đau" mà CLI sinh ra để chữa. Đọc để hiểu vì sao nên dùng CLI thay vì làm tay.

| Vấn đề | Giải thích |
|---|---|
| **Slow build** | Bundle size lớn, build time dài |
| **Code generation** | Phải viết boilerplate thủ công |
| **Migration** | Phải upgrade thủ công từ version cũ |
| **Bundle analysis** | Không biết bundle lớn do đâu |

> **Cách đọc bảng này:** cột Vấn đề là nỗi đau khi làm tay, cột Giải thích nói rõ tại sao nó tốn thời gian — sau đó đoạn dưới cho biết CLI giải quyết thế nào.

Angular CLI v20 giải quyết phần lớn bằng **builder esbuild mặc định** (build nhanh hơn, cảnh báo vượt ngưỡng kích thước) cùng các lệnh thật:

- **`ng generate`** — sinh boilerplate component/service/directive…
- **`ng update`** — migrate tự động giữa các version (+ `--dry-run`)
- **Cảnh báo kích thước bundle** qua build output và `budgets` trong `angular.json` — **KHÔNG** có lệnh `ng analyze`; muốn xem sâu thì dùng `source-map-explorer` hoặc chính báo cáo build
- **`TestBed.tick()`** (#60993) — đồng bộ model→UI trong test, hợp với zoneless

> **Tóm gọn 1 câu:** CLI giúp bạn sinh code, migrate và build nhanh (esbuild + cảnh báo `budgets`) — chứ không có phép màu `ng analyze`; phân tích bundle là việc của báo cáo build / `source-map-explorer`.

## Ví dụ thực tế

Ba ví dụ dưới đây đi từ sinh component, migrate project, tới test zoneless — mỗi ví dụ là một công việc thật hằng ngày.

### 1. Generate Component

> 📄 **Code ví dụ:** [`examples/02-1-generate-component.sh`](examples/02-1-generate-component.sh)

**Kết quả** (`ng generate component dashboard`):

- Cây file kết quả của `ng generate component dashboard` — không có file route nào được sinh thêm.

> 📄 **Sơ đồ:** [`examples/06-ket-qua-generate-dashboard.txt`](examples/06-ket-qua-generate-dashboard.txt)

> ⚠️ **Đính chính:** `ng g component` **KHÔNG** tự sinh file `.routes.ts` và **KHÔNG** tự sửa `app.routes.ts`. Muốn route tự nối vào, phải tạo module với `ng g module <name> --route <path> --module app` (tùy chọn `--route` chỉ có trên schematic `module`, không có trên `component`).

### 2. Migrate lên v20 (thật)

> 📄 **Code ví dụ:** [`examples/03-2-migrate-len-v20-that.sh`](examples/03-2-migrate-len-v20-that.sh)

### 3. Test zoneless với `TestBed.tick()` (mới quanh v20)

> 📄 **Code ví dụ:** [`examples/04-3-test-zoneless-voi-testbed-tick-moi-quanh.ts`](examples/04-3-test-zoneless-voi-testbed-tick-moi-quanh.ts)

## Flow chi tiết

Mục này mô tả hành trình một lệnh `ng generate component` đi từ gõ phím tới sản phẩm — đọc để hiểu CLI làm hộ bạn những gì (và KHÔNG làm gì).

- Sơ đồ ASCII hành trình `ng generate component`: CLI render template ra 4 file, routes KHÔNG tự sinh.

> 📄 **Sơ đồ:** [`examples/07-flow-generate-component.txt`](examples/07-flow-generate-component.txt)

> **Tóm gọn 1 câu:** `ng g component` sinh đủ bộ file component rồi dừng ở đó — nó không tự tạo route hay sửa `app.routes.ts`; muốn vậy phải tự thêm route hoặc dùng `ng g module --route`.

## Best practices

Mục này là 5 quy tắc ngắn để dùng CLI v20 đúng cách — lưu ý dòng cuối là "cấm" vì lệnh không tồn tại.

1. **Dùng `ng generate`** thay vì tạo files thủ công
2. **Dùng `--zoneless`** cho project mới muốn thử zoneless preview
3. **Use `ng update`** để upgrade an toàn (+ `--dry-run` trước)
4. **Dùng `TestBed.tick()`** cho zoneless tests
5. ❌ Không dùng `ng analyze` / `ng performance` — không tồn tại

> **Tóm gọn 1 câu:** Nhớ đúng 3 lệnh thật (`ng generate`, `ng update`, `TestBed.tick()`) và khỏi mơ tới `ng analyze`/`ng performance`.

## Chạy thử

Mục này hướng dẫn thử các lệnh CLI. Folder chỉ chứa `examples/` (snippet lệnh) — các lệnh `ng ...` chạy được ở **bất kỳ** project Angular 20 nào bạn tạo bằng `ng new`.

> 📄 **Script tham khảo:** [`examples/05-chay-thu.sh`](examples/05-chay-thu.sh)

- Chuỗi lệnh CLI thử tính năng v20: `ng new --zoneless`, `ng generate`, `ng update`.

> 📄 **Code ví dụ:** [`examples/08-chay-thu-cli.sh`](examples/08-chay-thu-cli.sh)

> **Tóm gọn 1 câu:** Đây là nhóm lệnh CLI — tạo project bằng `ng new` rồi chạy `ng generate`/`ng update` trực tiếp, không phụ thuộc folder examples có `package.json` hay không.

## Reference URL chính thức

- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0)
- [`ng generate component` — Angular CLI](https://angular.dev/cli/generate/component)
- [`TestBed.tick()` PR #60993](https://github.com/angular/angular/pull/60993) · [`TestBed` — Angular API](https://angular.dev/api/core/testing/TestBed)
- [Zoneless guide (`ng new --zoneless`)](https://angular.dev/guide/zoneless)
