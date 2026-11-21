# Expression

> Các Expressions (biểu thức) trong AngularJS được sử dụng để liên kết dữ liệu của ứng dụng với HTML. Các biểu thức trong AngularJS được viết trong dấu ngoặc kép: {{expressions}}. Chúng hoạt động tương tự như các chỉ thị ng-bind: `ng-bind="expression"`

Hãy hình dung `{{ expression }}` như một "cửa sổ nhỏ" gắn trên HTML: bạn nhìn xuyên qua nó để xem dữ liệu đang nằm trong JavaScript. Dữ liệu đổi, cửa sổ lập tức hiển thị cảnh mới — bạn không phải can thiệp gì thêm. Đó chính là cách biểu thức gắn kết (bind) dữ liệu ứng dụng với HTML.

## ng-app directive

Mục này nói về "công tắc nguồn" của ứng dụng AngularJS. Đọc để biết ứng dụng được khởi động từ đâu và cách tải các mô-đun.

- ng-app directive trong AngularJS được sử dụng để xác định phần tử `gốc` của một ứng dụng AngularJS. 
- Directive này tự động khởi tạo ứng dụng AngularJS khi tải trang.
- Nó có thể được sử dụng để tải các mô-đun khác nhau trong Ứng dụng AngularJS.

Giống như công tắc điện: chưa bật công tắc (`ng-app`) thì dù toàn bộ bóng đèn đã lắp đủ, cả căn nhà vẫn tối. AngularJS cũng chỉ "sống" khi thấy `ng-app` trên trang.

## ng-init directive

- ng-init directive được sử dụng để khởi tạo dữ liệu Ứng dụng AngularJS. 
- Nó xác định giá trị ban đầu cho một ứng dụng AngularJS và gán giá trị cho các biến. 

Ví von: `ng-init` giống bước "đổ nguyên liệu vào nồi" trước khi nấu — bạn gán sẵn giá trị ban đầu cho biến để biểu thức có ngay thứ để hiển thị thay vì ô trống.

> **Tóm gọn 1 câu:** Expression là cây cầu nối dữ liệu từ JavaScript sang HTML qua cú pháp `{{ }}`, được "bật nguồn" bởi `ng-app` và có dữ liệu ban đầu nhờ `ng-init`.
