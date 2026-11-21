# Scope

> Scope trong AngularJS là phần ràng buộc của HTML view và JavaScript controller. Khi bạn thêm thuộc tính vào đối tượng scope trong JavaScript controller, chỉ khi đó HTML view mới có quyền truy cập vào các thuộc tính đó. Có hai loại scope trong AngularJS.

Hãy hình dung scope như chiếc cầu nối giữa hai bờ sông: một bờ là HTML view, bờ kia là JavaScript controller. Chỉ có gì đặt lên cầu thì bờ bên kia mới thấy được — thuộc tính nào chưa đưa vào scope thì view đành "ngóng trông" mà không với tới.

## $scope

Mục này nói về scope "riêng tư" của từng view. Đọc để hiểu phạm vi dữ liệu view hiện tại nhìn thấy.

- HTML view
- Dữ liệu có sẵn cho view hiện tại được gọi là `model`
- Hàm JavaScript thực hiện / thay đổi / xóa / kiểm soát dữ liệu được gọi là `controller`.

## $rootScope

Mục này nói về scope "chung" cho toàn ứng dụng. Đọc để biết biến đặt ở đây được thấy từ mọi nơi và xử lý xung đột tên ra sao.

Nếu các biến của bạn có cùng tên trong cả phạm vi root và hiện tại thì bộ điều khiển hoặc ứng dụng sẽ sử dụng phạm vi hiện tại (ưu tiên $rootScope).

Ví von: $rootScope như loa phát thanh của cả tòa nhà, còn $scope là loa riêng trong từng phòng. Phòng nào có loa riêng bật thì nghe loa phòng; nếu cùng tên biến, scope hiện tại luôn "chiếm micro".

> **Tóm gọn 1 câu:** Scope là cầu nối dữ liệu giữa view và controller — $scope cho từng view hiện tại, $rootScope chia sẻ cho toàn ứng dụng, và khi trùng tên thì scope hiện tại thắng.
