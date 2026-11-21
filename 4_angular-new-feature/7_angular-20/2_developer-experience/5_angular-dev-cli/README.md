# 5. CLI trong v20 (đã hiệu chỉnh — KHÔNG có `ng analyze` / `ng performance`)

> Đính chính toàn file: **KHÔNG có `ng analyze` / `ng performance` / `generate --mock`**.
> CLI thật trong v20: schematic **`--zoneless`**, **template HMR default**,
> `ng update @angular/core @angular/cli`, `TestBed.tick()` cho zoneless tests.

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

Angular Dev CLI giải quyết:
- **Smart code generation** với templates
- **Automated migration** scripts
- **Bundle analysis** tools
- **Performance optimization** suggestions

> **Tóm gọn 1 câu:** CLI giống trợ lý đắc lực: sinh code, migrate, phân tích bundle giúp bạn thay vì tự làm tay từng bước.

## Ví dụ thực tế

Ba ví dụ dưới đây đi từ sinh component, migrate project, tới test zoneless — mỗi ví dụ là một công việc thật hằng ngày.

### 1. Generate Component

> 📄 **Code ví dụ:** [`examples/02-1-generate-component.sh`](examples/02-1-generate-component.sh)

**Kết quả:**
```
src/app/features/admin/dashboard/
├── dashboard.component.ts
├── dashboard.component.html
├── dashboard.component.scss
├── dashboard.component.spec.ts
└── dashboard.component.routes.ts
```

### 2. Migrate lên v20 (thật)

> 📄 **Code ví dụ:** [`examples/03-2-migrate-len-v20-that.sh`](examples/03-2-migrate-len-v20-that.sh)

### 3. Test zoneless với `TestBed.tick()` (mới quanh v20)

> 📄 **Code ví dụ:** [`examples/04-3-test-zoneless-voi-testbed-tick-moi-quanh.ts`](examples/04-3-test-zoneless-voi-testbed-tick-moi-quanh.ts)

## Flow chi tiết

Mục này mô tả hành trình một lệnh `ng generate` đi từ gõ phím tới sản phẩm — đọc để hiểu CLI đã làm hộ bạn những gì.

```
ng generate component dashboard
        │
        ▼
Angular CLI tạo files từ templates
        │
        ▼
dashboard.component.ts
dashboard.component.html
dashboard.component.scss
dashboard.component.spec.ts
        │
        ▼
Auto-update app.routes.ts
        │
        ▼
Component sẵn sàng sử dụng
```

> **Tóm gọn 1 câu:** Một dòng lệnh là CLI lo từ A–Z: sinh đủ 5 files, cập nhật routes, component sẵn sàng dùng ngay.

## Best practices

Mục này là 5 quy tắc ngắn để dùng CLI v20 đúng cách — lưu ý dòng cuối là "cấm" vì lệnh không tồn tại.

1. **Dùng `ng generate`** thay vì tạo files thủ công
2. **Dùng `--zoneless`** cho project mới muốn thử zoneless preview
3. **Use `ng update`** để upgrade an toàn (+ `--dry-run` trước)
4. **Dùng `TestBed.tick()`** cho zoneless tests
5. ❌ Không dùng `ng analyze` / `ng performance` — không tồn tại

> **Tóm gọn 1 câu:** Nhớ đúng 3 lệnh thật (`ng generate`, `ng update`, `TestBed.tick()`) và khỏi mơ tới `ng analyze`/`ng performance`.

## Chạy thử

> 📄 **Code ví dụ:** [`examples/05-chay-thu.sh`](examples/05-chay-thu.sh)