# III. Developer Experience (Angular 20)

Tổng hợp các feature mới tập trung vào Developer Experience trong Angular 20. File này là mục lục — đọc để chọn đúng folder cần đào sâu.

## Danh sách Features

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [Zoneless Change Detection](1_zoneless-change-detection-FULL-VERSION/README.md) | `provideZonelessChangeDetection()` — v20 **Developer Preview** (+`provideBrowserGlobalErrorListeners` #60704); stable 20.2, default 21 |
| 2 | [Signal Diagnostics](2_signal-diagnostics/README.md) | KHÔNG có `.debug` public API — feature thật là DevTools signals + `provideCheckNoChangesConfig()` (#60906) |
| 3 | [Template Type Checking](3_template-type-checking/README.md) | `strictTemplates` có từ **v9** — mới v20 chỉ là host-bindings polish (#60267) + extended diagnostics (#60495/#60279/#59443) |
| 4 | [angular.dev](4_angular-dev/README.md) | Launch từ **v17–v18**, KHÔNG phải mới v20 — chỉ nhắc lại |
| 5 | [angular.dev CLI](5_angular-dev-cli/README.md) | KHÔNG có `ng analyze` / `ng performance` — CLI thật v20: schematic `--zoneless`, template HMR default, `ng update` |

> **Cách đọc bảng này:** cột `#` trùng thứ tự mục "Tổng quan" bên dưới, cột Feature trỏ tới folder demo, cột Mô tả ghi đúng trạng thái thật trong v20 — vài dòng là "đính chính" nên đọc kỹ.

> **Tóm gọn 1 câu:** File này là bản đồ 5 cải thiện DX của v20 — zoneless đang chín dần còn vài cái tên chỉ được nhắc lại.

## Yêu cầu

- Angular 20+
- Node.js >=20.11.1 (drop Node 18)

## Tổng quan

Mục này tóm tắt nhanh từng feature trong 1–2 câu — đủ để nắm ý chính, muốn chi tiết thì đi vào folder tương ứng.

### Zoneless Change Detection

Zoneless là gì? Hãy hình dung Zone.js như một bảo vệ đứng canh mọi cánh cửa (browser API) báo Angular mỗi lần có động tĩnh — tốn công gác lẫn chuông giật liên tục. Zoneless thì bỏ bảo vệ đi: chỉ khi signal đổi, Angular mới được gọi. Angular 20 cho phép bỏ hoàn toàn Zone.js, sử dụng Signals để tự động phát hiện thay đổi. Giảm bundle size, improve performance.

> **Tóm gọn 1 câu:** Zoneless = bỏ "người gác cổng" Zone.js, để signals tự báo Angular khi cần cập nhật UI — nhẹ và nhanh hơn.

### Signal Diagnostics

Công cụ debug mới giúp developer hiểu tại sao signal không cập nhật, component không re-render — giống bác sĩ có máy siêu âm nhìn thẳng vào "bụng" của signals thay vì đoán mò.

> **Tóm gọn 1 câu:** Signal Diagnostics cho bạn mắt x-quang nhìn thẳng vào luồng dữ liệu signal để bắt lỗi re-render nhanh hơn.

### Template Type Checking

Improved strictness cho template types, bắt lỗi sớm hơn khi build — như máy kiểm tra chất lượng đứng ở cuối dây chuyền, kịp loại sản phẩm lỗi trước khi giao hàng.

> **Tóm gọn 1 câu:** Type checking chặt hơn trong template giúp lỗi hiển thị bị bắt ngay lúc build, không đợi tới lúc chạy.

### angular.dev

Documentation site launch từ **v17–v18** (KHÔNG phải mới v20), thay thế angular.io — nhà mới, cửa hàng cũ, hàng hóa đầy đủ hơn.

> **Tóm gọn 1 câu:** angular.dev là "nhà mới" của docs từ v17–v18, v20 chỉ nhắc lại để bạn nhớ đổi bookmark.

### angular.dev CLI

KHÔNG có `ng analyze` / `ng performance` / `ng generate ... --mock`. CLI thật v20: schematic `--zoneless`, template HMR default, `ng update`, `TestBed.tick()`.

> **Tóm gọn 1 câu:** CLI v20 không có `ng analyze`/`ng performance` như tin đồn — thật sự mới là schematic `--zoneless`, HMR default và `TestBed.tick()`.

## Chạy thử

Mục này hướng dẫn chạy demo. Trong 5 folder của nhóm này, **không folder nào có `package.json`** (folder 1 dù mang tên `-FULL-VERSION` cũng chỉ chứa `examples/`), nên hãy chép code trong `examples/` vào một project Angular 20 để chạy — riêng nhóm lệnh CLI (`5_angular-dev-cli`) thì chạy trực tiếp sau `ng new`.

> **Tóm gọn 1 câu:** Nhóm DX chủ yếu là examples để đọc-chép vào project Angular 20; chỉ lệnh CLI là chạy được ngay trên project bạn tự tạo.

## Reference URL chính thức

- [Announcing Angular v20 — blog chính thức](https://blog.angular.dev/announcing-angular-v20-b5c9c06cf301)
- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0)
- [Zoneless guide](https://angular.dev/guide/zoneless) · [Template type checking](https://angular.dev/tools/cli/template-typecheck) · [angular.dev](https://angular.dev/)