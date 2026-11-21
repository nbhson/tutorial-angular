# Include

Mục này nói về việc nhúng một trang HTML vào bên trong trang HTML khác. Đọc để biết vì sao HTML thuần làm không được và phải nhờ tới AngularJS.

Việc nhúng trang html trong html không được HTML hỗ trợ, đó là lý do tại sao chúng tôi sử dụng AngularJS Include Directives. Bằng cách sử dụng lệnh ng-controller, chúng ta có thể dễ dàng thực hiện tác vụ.

Ví von: HTML thuần giống như mỗi tờ giấy chỉ viết được một lần, không dán thêm tờ khác vào giữa được. AngularJS Include Directive chính là "băng dính hai mặt" — cho bạn ghép nhiều mảnh HTML nhỏ thành một trang hoàn chỉnh.

> **Tóm gọn 1 câu:** HTML không cho phép nhúng trang vào trang, nên phải dùng AngularJS Include Directive (kết hợp lệnh ng-controller) để ghép nội dung HTML bên ngoài vào trang chính.
