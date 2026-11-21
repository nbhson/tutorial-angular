# AJAX - HTTP

> AngularJS cung cấp một dịch vụ điều khiển có tên là AJAX - $ http, phục vụ nhiệm vụ đọc tất cả dữ liệu có sẵn trên các máy chủ từ xa.

Hãy hình dung `$http` như người giao hàng: app của bạn gọi món (gửi request), người giao chạy ra server lấy đồ (dữ liệu) rồi mang về. Cả những method dưới đây chính là các kiểu "đặt hàng" khác nhau.

## Method

Mục này liệt kê các phương thức gọi server mà $http hỗ trợ. Đọc để chọn đúng method cho từng loại tác vụ (lấy, thêm, sửa, xóa...).

.post()
.get()
.head()
.jsonp()
.patch()
.delete()
.put()

## Properties

Mục này nói về các thuộc tính trong response trả về. Đọc để biết sau khi người giao hàng về, bạn móc thông tin gì từ kiện hàng.

.statusText: To define the HTTP status (A String).
.status: To define the HTTP status (A Number).
.data: To carry the response from the server (A string/ An Object).
.config: To generate the request (An Object).

Dễ nhớ nhất là `.data` — kiện hàng chứa dữ liệu server trả về; còn `.status`/`.statusText` là hóa đơn cho biết chuyến giao hàng thành công hay trục trặc.

## ng-repeat directive

Mục này nói về cách hiển thị dữ liệu lấy được thành bảng. Đọc để biết vì sao ng-repeat là trợ thủ đắc lực với dữ liệu dạng danh sách.

Dữ liệu trong bảng về cơ bản là các dòng lặp lại, vì vậy bạn có thể sử dụng ng-repeat directive để tạo bảng một cách dễ dàng.

Giống như đóng dấu liên tiếp: một khuôn hàng (thẻ `<tr>`) được đóng đi đóng lại cho từng phần tử trong mảng dữ liệu.

> **Tóm gọn 1 câu:** $http là người giao hàng đưa dữ liệu server về app qua các method GET/POST..., response chứa status và data, còn ng-repeat giúp rải dữ liệu đó thành bảng dễ dàng.
