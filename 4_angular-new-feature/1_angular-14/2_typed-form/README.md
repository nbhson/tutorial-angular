# Typed Forms (Angular 14)

> Typed Forms giúp đảm bảo type safety cho Reactive Forms, loại bỏ runtime type errors.

Ví von cho dễ hiểu: form chưa type giống như một cái hộp không dán nhãn — ai cũng nhét được gì vào đó cũng được, đến lúc mở ra mới phát hiện nhầm lẫn. Typed Forms dán nhãn từng ngăn: nhét sai là TypeScript gạch ngay khi bạn còn đang gõ code.

## Trước Angular 14

Mục này cho thấy "hộp không nhãn" trông thế nào: giá trị lấy ra toàn `any`, sai kiểu cũng không ai báo.

> 📄 **Code ví dụ:** [`examples/01-truoc-angular-14.ts`](examples/01-truoc-angular-14.ts)

## Sau Angular 14

Mục này cho thấy "hộp có nhãn": compiler sẽ cảnh báo ngay nếu bạn gán sai kiểu.

> 📄 **Code ví dụ:** [`examples/02-sau-angular-14.ts`](examples/02-sau-angular-14.ts)

## Typed FormControl

Mục này đi từng phần một, bắt đầu từ hạt nhỏ nhất: một control đơn lẻ có kiểu giá trị rõ ràng.

> 📄 **Code ví dụ:** [`examples/03-typed-formcontrol.ts`](examples/03-typed-formcontrol.ts)

## Typed FormGroup

Mục này nâng lên một tầng: gom nhiều control thành một nhóm, mỗi ô có nhãn kiểu riêng.

> 📄 **Code ví dụ:** [`examples/04-typed-formgroup.ts`](examples/04-typed-formgroup.ts)

## Typed FormArray

Mục này xử lý danh sách controls có thể dài ngắn thay đổi — như danh sách mặt hàng thêm bớt trong giỏ.

> 📄 **Code ví dụ:** [`examples/05-typed-formarray.ts`](examples/05-typed-formarray.ts)

## FormRecord

Mục này dành cho trường hợp đặc biệt: các control có key không biết trước lúc viết code — như dictionary thêm key tùy ý.

> 📄 **Code ví dụ:** [`examples/06-formrecord.ts`](examples/06-formrecord.ts)

## Mixed Typed & Untyped

Mục này cho thấy thời kỳ chuyển tiếp: form cũ chưa migrate hết vẫn "sống chung" với phần mới đã có kiểu.

> 📄 **Code ví dụ:** [`examples/07-mixed-typed-untyped.ts`](examples/07-mixed-typed-untyped.ts)

## Non-nullable Controls

Mục này nói về cách loại hẳn giá trị `null` khỏi kiểu của control — hộp nào cũng có sẵn nội dung, không có ô rỗng.

> 📄 **Code ví dụ:** [`examples/08-non-nullable-controls.ts`](examples/08-non-nullable-controls.ts)

## NonNullableFormBuilder

Mục này giới thiệu builder chuyên dụng cho phần trên: tạo controls non-nullable mà không phải khai báo dài dòng.

> 📄 **Code ví dụ:** [`examples/09-nonnullableformbuilder.ts`](examples/09-nonnullableformbuilder.ts)

## Type Summary

Bảng dưới đây là "từ điển bỏ túi": mỗi loại form control có kiểu giá trị trả về ra sao. Đọc ngang từng dòng để tra nhanh khi cần.

| Component | Type | Description |
|-----------|------|-------------|
| `FormControl<T>` | `T \| null` | Single control value |
| `FormGroup<T>` | `Partial<{ [K in keyof T]: T[K] \| null }>` | Group values |
| `FormArray<T>` | `T[]` | Array of controls |
| `FormRecord<T>` | `{ [key: string]: T }` | Dynamic controls |

> **Cách đọc bảng này:** cột Component là loại control, cột Type là kiểu giá trị bạn nhận khi gọi `.value` (chú ý `null` chỉ xuất hiện khi control disabled — trừ FormArray), cột Description mô tả dùng cho trường hợp nào.

> **Tóm gọn 1 câu:** Bảng này như từ điển tra nhanh: FormControl trả `T | null`, FormGroup trả object kiểu Partial, FormArray trả mảng, FormRecord trả dictionary.

## Best Practices

Mục này là "quy tắc sống còn" khi dùng typed forms trong project thật.

1. **Luôn dùng typed forms** – Tránh runtime errors
2. **Sử dụng interfaces** – Định nghĩa shape của form
3. **NonNullableFormBuilder** – Cho forms có nhiều required fields
4. **UntypedFormControl** – Chỉ dùng khi cần backward compatibility

> **Tóm gọn 1 câu:** Typed Forms đưa lỗi kiểu từ runtime về compile time — lỗi bị phát hiện ngay trên editor thay vì khi người dùng bấm submit.

---

**Summary**: Typed Forms loại bỏ runtime type errors trong Reactive Forms bằng cách sử dụng generics. FormGroup, FormControl, FormArray đều hỗ trợ type-safe, giúp phát hiện lỗi tại compile time thay vì runtime.