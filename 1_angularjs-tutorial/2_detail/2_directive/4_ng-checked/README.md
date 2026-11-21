# Directive

## ng-checked

Mục này nói về trạng thái chọn của checkbox/radio. Đọc để biết cách điều khiển "đã tích hay chưa" bằng biểu thức.

- `ng-check` trong AngularJS được sử dụng để đọc trạng thái đã chọn hoặc chưa chọn của hộp kiểm hoặc nút radio thành true hoặc false.
- Nếu biểu thức bên trong thuộc tính ng-check trả về true thì hộp kiểm / nút radio sẽ được chọn, nếu không nó sẽ bị bỏ chọn.

Ví von: `ng-checked` giống như công tắc đóng/ngắt cầu dao — biểu thức trả về true là cầu dao gạt lên (ô được tích), false là gạt xuống (bỏ tích). Trạng thái chọn hay không hoàn toàn do biểu thức quyết định, không phải người dùng bấm sao thì ô chịu vậy.

> **Tóm gọn 1 câu:** `ng-checked` biến trạng thái tích của checkbox/radio thành true/false theo biểu thức — true thì được chọn, false thì bị bỏ chọn.
