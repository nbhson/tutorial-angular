# ng-model directive

> ngModel là một directive liên kết với input, select và textarea, đồng thời lưu trữ giá trị người dùng cần thiết trong một biến và chúng ta có thể sử dụng biến đó bất cứ khi nào chúng ta yêu cầu giá trị đó. Nó cũng được sử dụng trong quá trình validations trong một biểu mẫu.

Hãy hình dung `ng-model` như một dây điện hai chiều nối ô nhập liệu với biến trong JavaScript: người dùng gõ gì, biến nhận ngay cái đó; và khi bạn đổi giá trị biến, ô nhập liệu cũng tự cập nhật theo. Nhờ vậy, khi cần giá trị ở đâu — kể cả lúc validate biểu mẫu — bạn chỉ việc "rút" từ biến ra dùng.

> **Tóm gọn 1 câu:** `ng-model` liên kết input/select/textarea với một biến hai chiều, lưu giá trị người dùng nhập để dùng bất cứ lúc nào và hỗ trợ validate biểu mẫu.
