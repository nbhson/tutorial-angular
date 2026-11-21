# Day 6:  ng-template & ng-container

Ngày này nói về hai "vũ khí ẩn" trong template Angular: `ng-template` (kho chứa HTML chưa render) và `ng-container` (vỏ bọc vô hình). Đọc để biết cách tái sử dụng code template và tránh sinh ra những thẻ div thừa phá vỡ CSS.

Khi dùng `*ngIf` với điều kiện else, chúng ta có thể truyền vào một template reference đc định nghĩa thông qua cú pháp `#templateReferenceName` để render lên UI.

> 📄 **Code ví dụ:** [`examples/01-day-6-ng-template-ng-container.html`](examples/01-day-6-ng-template-ng-container.html)

> Có thể định nghĩa ng-template là một thành phần của Angular để render HTML code. Và phần HTML code nằm trong ng-template không bao giờ được hiển thị trực tiếp ở nơi nó được định nghĩa

Ví von cho dễ nhớ: `ng-template` giống như một món đồ cất trong kho — vẫn tồn tại nhưng chưa lên kệ trưng bày, chỉ khi được "lấy ra" (render) qua một cơ chế nào đó thì khách mới thấy.

## Khi nào dùng ng-template?

Mục này liệt kê các tình huống nên dùng `ng-template`, kèm ví dụ chuyển code copy-paste thành template tái sử dụng.

1. Dùng kết hợp với các Structure Directive của Angular, ví dụ như *ngIf
2. Khi một số UI element trong một component bị lặp lại trong chính component đó, nhưng phần code đó quá nhỏ để tách ra làm một component riêng.

Đây là cách bình thường chúng ta hay làm. Copy and paste code.

> 📄 **Code ví dụ:** [`examples/02-khi-nao-dung-ng-template.html`](examples/02-khi-nao-dung-ng-template.html)

Và đây là cách chúng ta có thể viết lại bằng cách dùng `ng-template` và `ngTemplateOutlet`.

> 📄 **Code ví dụ:** [`examples/03-khi-nao-dung-ng-template.html`](examples/03-khi-nao-dung-ng-template.html)

Khi viết lại code dùng `ng-template`, ưu điểm dễ nhận thấy đó là:

- Nếu cần sửa lại UI cho counter. Thay vì phải sửa ở 3 nơi, bây giờ ta chỉ cần sửa ở một vị trí đó là `ng-template` của counter thôi. Tránh những lỗi typo hay find and replace bị thiếu.
- Vì phần template này chỉ gói gọn trong đúng một dòng code nên dùng ng-template tiện hơn hẳn là phải tách phần counter ra một component mới.

Cũng giống như việc in một cái khuôn rồi đóng dấu nhiều lần, thay vì chép tay ba bản giống nhau — sửa khuôn một chỗ là cả ba bản cùng đúng.

3. Dùng ng-template để pass vào component khác. Hỗ trợ override template có sẵn trong component.

> **Tóm gọn 1 câu:** `ng-template` là kho chứa HTML chưa render — dùng nó để tái sử dụng đoạn template nhỏ, hoặc "đem template đi tặng" component khác khi cần override giao diện có sẵn.

## ng-container

Mục này nói về "vỏ bọc vô hình": bạn cần một thẻ để gom nhóm hoặc áp structural directive, nhưng không muốn nó xuất hiện trong DOM làm hỏng CSS.

ng-container là một custom html tag để khi render trên UI sẽ không có extra tag để tránh ảnh hưởng đến style mình viết. Như ở ví dụ trên, bạn hoàn toàn có thể viết lại thành.

> 📄 **Code ví dụ:** [`examples/04-ng-container.html`](examples/04-ng-container.html)

Tuy nhiên khi render ra UI, sẽ bị thừa một thẻ div bao ngoài.

> 📄 **Code ví dụ:** [`examples/05-ng-container.html`](examples/05-ng-container.html)

> **Tóm gọn 1 câu:** `ng-container` là thẻ bọc "vô hình" — gom nhóm được mà không sinh thêm div thừa trong DOM, giúp CSS của bạn không bị vỡ layout.

## ngTemplateOutlet

Mục này chốt lại công cụ render `ng-template` lên UI, cùng cách truyền dữ liệu vào template — y như truyền `@Input()` cho component vậy.

Qua ví dụ trên thì có thể thấy ngay `ngTemplateOutlet` là cách dùng để render một template được tạo ra bởi `ng-template` lên UI. Cú pháp như sau

- *ngTemplateOutlet="templateRef" (chú ý dấu sao * nhé, không có là không chạy đâu đấy)
- [ngTemplateOutlet]="templateRef"

> Tuy nhiên, như component có @Input() để truyền data từ bên ngoài vào, thì ng-template cũng có cú pháp tương tự để truyền data. Đó chính là `ngTemplateOutletContext`

> **Tóm gọn 1 câu:** `ngTemplateOutlet` là "cần cẩu" đưa template từ kho `ng-template` lên kệ trưng bày, và `ngTemplateOutletContext` là cách gói kèm dữ liệu cho template đó dùng.
