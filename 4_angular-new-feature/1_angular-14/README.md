# Angular 14 New Features

Tổng hợp các feature mới trong Angular 14. Mỗi folder chứa một demo project minh họa cho feature cụ thể.

## Tổng quan theo nhóm

Mục này gom các feature của Angular 14 thành hai nhóm để dễ nắm bức tranh tổng thể: nhóm nào về Forms/Component, nhóm nào về DI/Routing. Xem bảng trước, đọc chi tiết sau.

### Core & Forms

Mục này nói về những thay đổi "trái tim" của app: component và form. Đọc để biết Angular 14 tập trung vào gì — câu trả lời ngắn gọn: Type Safety.

Angular 14 tập trung mạnh vào Type Safety cho Forms:

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [Standalone Components](1_core-forms/1_standalone-components/README.md) | Component độc lập không cần NgModule |
| 2 | [Typed Forms](1_core-forms/2_typed-form/README.md) | FormGroup, FormControl, FormArray có type-safe |

> **Cách đọc bảng này:** cột `#` trùng số thứ tự các demo project tương ứng, cột Feature là link tới demo, cột Mô tả tóm tắt feature đó làm gì.

> **Tóm gọn 1 câu:** Nhóm này đưa forms thành "người cẩn trọng" — soát lỗi kiểu ngay lúc viết code, và thử nghiệm component không cần NgModule.

### Dependency Injection & Routing

| # | Feature | Mô tả |
|---|---------|-------|
| 3 | [`inject()` Function](2_di-routing/3_inject/README.md) | Inject dependencies ngoài constructor |
| 4 | [Title on Router](2_di-routing/4_title-on-router/README.md) | Set page title trong route config |

> **Cách đọc bảng này:** hai dòng là hai tiện ích: một cái nới lỏng cách lấy dependency, một cái đơn giản hóa việc đặt tiêu đề trang; Feature trỏ tới demo tương ứng.

> **Tóm gọn 1 câu:** Nhóm này giúp lấy dependency linh hoạt hơn ngoài constructor và đặt title trang ngay trong route config.

## ĐÁNH GIÁ TỔNG QUAN

Mục này là phần "soi gương": Angular 14 mạnh ở đâu, yếu ở đâu, và bạn nên bắt đầu từ đâu nếu muốn áp dụng.

### Điểm mạnh:

1. **Typed Forms** – Loại bỏ runtime type errors trong forms
2. **Standalone Components** – Bước đầu tiên bỏ NgModule, code gọn hơn
3. **`inject()` function** – Alternative mới cho constructor injection

> **Tóm gọn 1 câu:** Điểm mạnh của Angular 14 xoay quanh một chữ: "sạch" — form hết lỗi kiểu, component nhẹ gánh NgModule, inject linh hoạt hơn.

### Điểm cần lưu ý:

1. **Standalone vẫn experimental** – Chưa stable trong Angular 14
2. **Typed Forms có breaking changes** – Cần migrate từ UntypedForms

> **Tóm gọn 1 câu:** Phần cần lưu ý đều là "mới mà chưa chín": Standalone còn experimental, Typed Forms cần công migrate.

### Lời khuyên:

- Bắt đầu migrate forms sang Typed Forms trên project mới
- Thử Standalone Components cho components mới
- Dùng `inject()` function cho cleaner dependency injection

## Yêu cầu

Mục này nói về điều kiện tối thiểu để chạy demo.

- Angular 14+
- Node.js 16+

> **Tóm gọn 1 câu:** Cần Angular 14 trở lên và Node.js 16 trở lên là chạy được.

## Chạy thử

```bash
cd 1_core-forms/1_standalone-components  # Hoặc project khác
npm install
ng serve