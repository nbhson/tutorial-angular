# Directive

Mục này nói về "gia đình nhà ng-bind" — các directive gắn dữ liệu vào nội dung phần tử. Đọc để phân biệt bind thường, bind HTML và bind nhiều biểu thức.

## ng-bind

- `ng-bind` trong AngularJS được sử dụng để ràng buộc / thay thế nội dung văn bản của bất kỳ phần tử HTML cụ thể nào bằng giá trị được nhập trong biểu thức đã cho.
- Giá trị của nội dung HTML được chỉ định cập nhật bất cứ khi nào giá trị của biểu thức thay đổi trong ng-bind.

Ví von: `ng-bind` như màn hình led gắn trước cửa hàng — máy chủ đổi nội dung nào, màn hình lập tức chạy theo nội dung đó.

## ng-bind-html

- `ng-bind-html`` trong AngularJS được sử dụng để liên kết innerHTML của một phần tử HTML với dữ liệu ứng dụng và xóa mã nguy hiểm khỏi chuỗi HTML.
- Dịch vụ $ sanitize phải dành cho chỉ thị ng-bind-html. Nó được hỗ trợ bởi tất cả các phần tử HTML.

Khác với `ng-bind` chỉ đổ chữ thuần, `ng-bind-html` đổ cả thẻ HTML vào — vì vậy nó như lưới lọc rác: `$sanitize` giữ lại HTML lành lặn, xóa bỏ mã nguy hiểm trước khi hiển thị.

## ng-bind-template

- `ng-bind-template` trong AngularJS được sử dụng để thay thế nội dung của một phần tử HTML bằng giá trị của biểu thức đã cho.
- Nó được sử dụng để liên kết nhiều hơn một biểu thức. Nó có thể có nhiều biểu thức {{}}. Nó được hỗ trợ bởi tất cả các phần tử HTML.

Nếu `ng-bind` là màn hình led chỉ chạy một dòng thông báo, thì `ng-bind-template` là bảng LED ghép nhiều dòng — gắn được nhiều biểu thức `{{}}` cùng lúc.

> **Tóm gọn 1 câu:** `ng-bind` thay văn bản bằng một biểu thức, `ng-bind-html` gắn cả HTML sau khi lọc sạch bằng $sanitize, còn `ng-bind-template` gắn nhiều biểu thức `{{}}` cùng lúc.
