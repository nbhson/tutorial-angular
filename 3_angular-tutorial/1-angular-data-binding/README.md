# DAY 1: ANGULAR DATA BINDING

- `Bind data`: ràng buộc dữ liệu vào cái gì đấy

- Một component trong Angular chỉ là một TypeScript (TS) class thông thường, và nó đi kèm với một decorator để gắn thêm meta-data như template (HTML) mà nó định nghĩa là gì.
- Câu hỏi đặt ra là làm thế nào để tôi hiển thị một dữ liệu nào đó tên, tuổi, ngày tháng năm sinh, một string, number bất kỳ, hay bất kỳ thứ gì (object) có thể hiển thị được?

> Chúng ta sẽ có một vài cách để 2 thành phần là ts và html có thể communicate với nhau

Hãy hình dung TS và HTML như hai người đứng hai bên một cửa sổ: TS cầm dữ liệu, HTML là nơi hiển thị. Data binding chính là những "cửa sổ" đó — có chiều TS → HTML, chiều HTML → TS, và cửa sổ hai chiều. Bốn phần dưới đây là 4 kiểu cửa sổ đó.

## Phần 1 - Interpolation binding

> Bind data từ ts -> html

Vậy làm sao đưa dữ liệu từ TS ra HTML? Cách đầu tiên là interpolation. Nó có thể hiểu là hãy tính toán cái `expression` bên trong dấu `{{}}` này, nếu có trả về cái gì thì display nó ra ngay vị trí chỗ dấu `{{}}`. Giống như đặt một "ô trống" trong văn bản, Angular tự điền giá trị vào.

> 📄 **Code ví dụ:** [`examples/01-phan-1-interpolation-binding.ts`](examples/01-phan-1-interpolation-binding.ts)

> **Tóm gọn 1 câu:** Interpolation `{{ }}` tính biểu thức trong TS rồi in kết quả ra đúng chỗ đó trên HTML — chiều TS → HTML.

## Phần 2 - Attribute biding

> Bind data từ ts -> html

> 📄 **Code ví dụ:** [`examples/02-phan-2-attribute-biding.html`](examples/02-phan-2-attribute-biding.html)

Trong dự án Angular,bạn sẽ dùng dấu vuông vuông [property]="expression" để thực hiện khai báo property binding. Nếu interpolation chỉ "in chữ", thì property binding cho phép "gán giá trị động cho thuộc tính" của thẻ — như bật/tắt disabled, đổi src ảnh.

**Lưu ý**: ngoài property binding cho các phần tử HTML, chúng ta cũng có thể áp dụng property binding cho các component.

> 📄 **Code ví dụ:** [`examples/03-phan-2-attribute-biding.html`](examples/03-phan-2-attribute-biding.html)

> **Tóm gọn 1 câu:** Property binding `[property]` gán giá trị động từ TS vào thuộc tính của thẻ HTML hoặc của component — vẫn là chiều TS → HTML nhưng "chạm" được vào thuộc tính.

## Phần 3 - Event binding

> Bind data từ html -> ts

Chiều ngược lại: làm sao để HTML "báo" về cho TS khi có gì đó xảy ra? Để gắn event listener vào một phần tử nào đó ở trên template, chúng ta có thể sử dụng cú pháp ngoặc tròn tròn như sau:

> 📄 **Code ví dụ:** [`examples/04-phan-3-event-binding.ts`](examples/04-phan-3-event-binding.ts)

Chỉ là lúc này chúng ta sẽ trỏ đến method bên trong Component. Ví von: ngoặc tròn `(click)` giống như "cúc chuông" gắn trên cửa — khách bấm (event xảy ra trên HTML), chuông đổ trong nhà (method trong TS chạy).

> 📄 **Code ví dụ:** [`examples/05-phan-3-event-binding.html`](examples/05-phan-3-event-binding.html)

> **Tóm gọn 1 câu:** Event binding `(event)` nối hành động trên HTML tới method trong TS — chiều HTML → TS.

## Phần 4 - Two-way binding

- Trong thực tế two-way binding chính là kết hợp của **binding dữ liệu từ class ra template thông qua property binding, và từ template vào class thông qua event binding.**
- Nó chứa cú pháp ngắn gọn dạng vuông vuông tròn tròn như sau:

Hãy hình dung `[()]` như chiếc cửa hai chiều có lò xo: người ra vào cả hai phía mà cửa tự đóng lại ngay — dữ liệu đổi ở TS thì HTML cập nhật, người dùng gõ trên HTML thì TS nhận ngay.

> 📄 **Code ví dụ:** [`examples/06-phan-4-two-way-binding.html`](examples/06-phan-4-two-way-binding.html)

Để sử dụng ngModel bạn cần imports FormsModule, nhưng trong bài này chúng ta chỉ cần hiểu, nó là cách viết tắt của dạng tương ứng là:

> 📄 **Code ví dụ:** [`examples/07-phan-4-two-way-binding.html`](examples/07-phan-4-two-way-binding.html)

> **Tóm gọn 1 câu:** Two-way binding `[(ngModel)]` là đường đường "quá bánh" của property binding + event binding, giúp dữ liệu chạy hai chiều TS ↔ HTML chỉ trong một cú pháp.
