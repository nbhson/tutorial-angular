# Router: Kế Thừa Params Theo Mặc Định

## Tổng quan

Mục này nói về thay đổi mặc định của Router v22: params cha tự chảy xuống route con. Đọc để biết vì sao bạn xóa được một dòng cấu hình cũ trong project.

Router Angular 22 đặt kế thừa params làm mặc định. Child routes tự động nhận params của parent route mà không cần cấu hình thêm. Ví von: trước đây muốn con ăn thừa mâm của bố thì phải khai giấy tờ, giờ sinh ra đã tự có phần.

## Tính năng chính

Mục này tách 4 lợi ích của mặc định mới. Đọc để biết nó giúp code gọn thế nào và app cũ có bị ảnh hưởng không.

- **Hành vi mặc định**: Child routes tự động kế thừa params của parent
- **Cấu hình đơn giản hơn**: Không cần đặt `paramsInheritanceStrategy` thủ công
- **Tương thích ngược**: Các app hiện có với cấu hình tường minh vẫn hoạt động
- **Code gọn hơn**: Ít boilerplate trong route definitions

## Ví dụ Code

### Cấu Hình Route (Mặc Định Angular 22)

> 📄 **Code ví dụ:** [`examples/01-cau-hinh-route-mac-inh-angular-22.ts`](examples/01-cau-hinh-route-mac-inh-angular-22.ts)

### Truy Cập Params Kế Thừa

> 📄 **Code ví dụ:** [`examples/02-truy-cap-params-ke-thua.ts`](examples/02-truy-cap-params-ke-thua.ts)

### Trước Angular 22 (Bắt Buộc Cấu Hình Thủ Công)

> 📄 **Code ví dụ:** [`examples/03-truoc-angular-22-bat-buoc-cau-hinh-thu.ts`](examples/03-truoc-angular-22-bat-buoc-cau-hinh-thu.ts)

### Với Route Guards

> 📄 **Code ví dụ:** [`examples/04-voi-route-guards.ts`](examples/04-voi-route-guards.ts)

## Migration

Không cần thay đổi gì cho các app hiện có. Nếu trước đây bạn đặt `paramsInheritanceStrategy: 'always'`, giờ bạn có thể bỏ nó:
> 📄 **Code ví dụ:** [`examples/05-migration.ts`](examples/05-migration.ts)

## Mới v22: `withComponentInputBinding({ queryParams, unmatchedInputBehavior })`

`withComponentInputBinding()` nay nhận thêm param `options`:

> 📄 **Code ví dụ:** [`examples/06-moi-v22-withcomponentinputbinding-queryparams-unmatchedinputbehavior.ts`](examples/06-moi-v22-withcomponentinputbinding-queryparams-unmatchedinputbehavior.ts)

| Option | Giá trị | Mô tả |
|--------|---------|-------|
| `queryParams` | `true` (default) / `false` | Có bind query params vào component inputs không |
| `unmatchedInputBehavior` | `'alwaysUndefined'` (default) / `'undefinedIfStale'` | `'alwaysUndefined'` set `undefined` khi không match để tránh stale; `'undefinedIfStale'` chỉ set `undefined` nếu input đó từng có trong router data |

> **Cách đọc bảng này:** mỗi dòng là một option với hai giá trị — cột Giá trị nêu default và lựa chọn thay thế, cột Mô tả giải nghĩa từng giá trị dùng khi nào.

> **Tóm gọn 1 câu:** Params cha giờ tự chảy xuống route con theo mặc định, còn `withComponentInputBinding` thêm hai nút tinh chỉnh cho queryParams và hành vi input "lạc lõng".

## Tham khảo
- [Angular v22 changelog — Add `options` for `withComponentInputBinding`, `unmatchedInputBehavior`, default `paramsInheritanceStrategy: 'always'`](https://github.com/angular/angular/releases/tag/v22.0.0)
- [Angular 22: Key Features and Changes](https://angular.love/angular-22-key-features-and-changes)
