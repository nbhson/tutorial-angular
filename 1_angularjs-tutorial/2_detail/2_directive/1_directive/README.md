# Directive

Mục này tổng hợp các directive nền tảng hay dùng nhất. Đọc để biết mỗi directive đảm nhận vai trò gì trong template.

## ng-bind-template

Mục đầu nói về việc khởi tạo ứng dụng. Đọc để biết directive nào là "công tắc nguồn" của AngularJS.

- `ng-app` directive trong AngularJS được sử dụng để xác định phần tử gốc của một ứng dụng AngularJS.
- Directive này tự động khởi tạo ứng dụng AngularJS khi tải trang. Nó có thể được sử dụng để tải các mô-đun khác nhau trong Ứng dụng AngularJS. 

Giống như công tắc điện tổng của căn nhà: chưa bật thì mọi bóng đèn dù lắp đủ vẫn tối.

## ng-init

- `ng-init` directive được sử dụng để khởi tạo dữ liệu Ứng dụng AngularJS. 
- Nó xác định giá trị ban đầu cho một ứng dụng AngularJS và gán giá trị cho các biến.

Ví von: `ng-init` là bước "đổ nguyên liệu vào nồi" trước khi nấu — cho biến có sẵn giá trị ban đầu để hiển thị.

## ng-model

- `ngModel` là một directive liên kết input, select và textarea, đồng thời lưu trữ giá trị người dùng cần trong một biến và chúng ta có thể sử dụng biến đó bất cứ khi nào chúng ta yêu cầu giá trị đó. 
- Nó cũng được sử dụng trong quá trình xác nhận trong một biểu mẫu.

Hãy hình dung `ng-model` như dây điện hai chiều nối ô nhập với biến: gõ gì thì biến nhận ngay, và biến đổi thì ô nhập tự cập nhật.

## ng-controler

- `ng-controller` directive trong AngularJS được sử dụng để thêm controller vào ứng dụng.
- Nó có thể được sử dụng để thêm các phương thức, hàm và biến có thể được gọi trong một số sự kiện như nhấp chuột, v.v. để thực hiện một số hành động nhất định.

## ng-repeat

- `ng-repeat` là một công cụ tiện dụng để lặp lại một bộ mã HTML một số lần hoặc một lần cho mỗi mục trong một bộ sưu tập các mục.
- ng-repeat chủ yếu được sử dụng trên mảng và đối tượng.

Giống như đóng dấu liên tiếp: một khuôn HTML được đóng đi đóng lại cho từng phần tử trong mảng.

## ng-show

- `ng-show` trong AngluarJS được sử dụng để hiển thị hoặc ẩn phần tử HTML được chỉ định. 
> vẫn tồn tại element nhưng add class ng-hide
- Nếu biểu thức đã cho trong thuộc tính ng-show là true thì phần tử HTML sẽ hiển thị, nếu không nó sẽ ẩn phần tử HTML. 
- Nó được hỗ trợ bởi tất cả các phần tử HTML.

Ví von: kéo rèm che — phần tử vẫn ở đó, chỉ là không nhìn thấy.

## ng-if

- `ng-if` trong AngularJS được sử dụng để loại bỏ hoặc tạo lại một phần của phần tử HTML dựa trên một biểu thức.
> hiden element
- Ng-if khác với ng-hide vì nó loại bỏ hoàn toàn phần tử trong DOM thay vì chỉ ẩn phần hiển thị của phần tử. Nếu biểu thức bên trong nó là false thì phần tử sẽ bị xóa và nếu nó là true thì phần tử sẽ được thêm vào DOM.

So với `ng-show` kéo rèm che thì `ng-if` là dỡ cả đồ nội thất ra khỏi phòng: biểu thức false là phần tử biến mất hẳn khỏi DOM, true thì được bê trở lại.

## ng-disabled

- `ng-disable` trong AngularJS được sử dụng để bật hoặc tắt các phần tử HTML. 

## ng-click

- `ng-click` trong AngularJS được sử dụng để áp dụng hành vi tùy chỉnh khi một phần tử được nhấp.
- Nó có thể được sử dụng để hiển thị / ẩn một số phần tử hoặc nó có thể bật lên cảnh báo khi nút được nhấp.

Ví von: `ng-click` là sợi dây thần kinh phản xạ — tay người dùng vừa bấm, hành động bạn định sẵn (ẩn/hiện phần tử, bật cảnh báo...) phản ứng ngay tức thì.

> **Tóm gọn 1 câu:** Nhóm directive nền tảng: `ng-app` bật nguồn, `ng-init` nạp dữ liệu ban đầu, `ng-model` gắn hai chiều với ô nhập, `ng-controller` gắn bộ điều khiển, `ng-repeat` lặp HTML, còn `ng-show`/`ng-if`/`ng-disabled`/`ng-click` điều khiển hiển thị, bật/tắt và phản ứng với cú click.
