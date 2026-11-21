# Modules

> Mô-đun AngularJS xác định chức năng của ứng dụng được áp dụng trên toàn bộ trang HTML. Nó giúp liên kết nhiều thành phần. Vì vậy, nó chỉ là một nhóm các thành phần liên quan. Nó là một vùng chứa bao gồm các phần khác nhau như bộ controllers, services, directives.

Hãy hình dung module như một chiếc hộp dụng cụ của thợ: bên trong có đủ ngăn kéo cho controllers, services, directives — tất cả được gom về một chỗ, cầm nguyên hộp là mang được cả "năng lực" đi nơi khác.

## ng-controller directive

Mục này nói về cách gắn bộ điều khiển vào ứng dụng. Đọc để biết controller chứa gì và được gọi lúc nào.

- ng-controller directive trong AngularJS được sử dụng để thêm controller vào ứng dụng. 
- Nó có thể được sử dụng để thêm các phương thức, hàm và biến có thể được gọi trong một số sự kiện như nhấp chuột, v.v. để thực hiện một số hành động nhất định.

> **Tóm gọn 1 câu:** Module là vùng chứa gom controllers, services, directives thành một khối; còn `ng-controller` là cách gắn một controller — nơi định nghĩa hàm và biến — vào ứng dụng.

## Module and controllers in file

Mục này nói về việc nên đặt module và controller ở đâu. Đọc để biết vì sao nên tách file thay vì viết chung một chỗ.

- Mặc dù chúng ta có thể tạo module và controllers trong cùng một tệp cùng với tệp HTML yêu cầu nó, tuy nhiên chúng tôi có thể muốn sử dụng module này trong một số tệp khác. 
> Do đó, điều này sẽ dẫn đến dư thừa, vì vậy chúng tôi sẽ thích tạo module, controller và tệp HTML riêng biệt. 
- Module và controller phải được lưu trữ bằng cách sử dụng tệp .js và để sử dụng chúng trong tệp HHTML

Ví von: viết chung tất cả vào một file giống như dán vĩnh viễn cánh cửa vào khung nhà — tiện trong phút chốc nhưng sau này không mở được cho chỗ khác dùng. Tách file để nơi khác cũng "mượn" được module.

> **Tóm gọn 1 câu:** Nên tách module và controller ra file .js riêng thay vì viết chung với HTML, để tái sử dụng được ở nhiều nơi và tránh dư thừa.

## Directives in a module

- Được sử dụng như component child, có thể truyền dữ liệu từ parent to child.

> **Tóm gọn 1 câu:** Directive trong module đóng vai trò component con, nhận dữ liệu truyền xuống từ component cha.
