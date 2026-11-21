# Directive

Mục này nói về việc gán class CSS động cho phần tử. Đọc để phân biệt `ng-class`, `ng-class-even` và `ng-class-odd`.

## ng-class

- `ng-class` trong AngularJS được sử dụng để chỉ định các lớp CSS trên các phần tử HTML. 
- Nó được sử dụng để liên kết động các lớp trên một phần tử HTML.
- Nếu biểu thức bên trong chỉ thị ng-class trả về true thì chỉ lớp được thêm vào, còn lại nó không được thêm vào. 
- Nó được hỗ trợ bởi tất cả các phần tử HTML.

Ví von: `ng-class` như chiếc áo khoác bỏ được — biểu thức báo true là khoác áo (thêm class) lên phần tử, false là cởi ra. Màu sắc ("style") của trang vì thế thay đổi theo dữ liệu chứ không cần sửa HTML tĩnh.

## ng-class-even

- `ng-class-even`` trong AngularJS được sử dụng để chỉ định các lớp CSS trên mỗi lần xuất hiện đồng đều của các phần tử HTML.
- Nó được sử dụng để liên kết động các lớp trên mọi phần tử HTML chẵn. 
- Nếu biểu thức bên trong chỉ thị ng-class-even trả về true thì chỉ lớp được thêm vào, còn lại nó không được thêm vào. 
- `ng-repeat` là bắt buộc để chỉ thị ng-class-Even hoạt động. Nó được hỗ trợ bởi tất cả các phần tử HTML.

## ng-class-odd

- ng-class-odd  trong AngularJS được sử dụng để chỉ định các lớp CSS trên mỗi lần xuất hiện kỳ ​​lạ của các phần tử HTML. 
- Nó được sử dụng để liên kết động các lớp trên mọi phần tử HTML lẻ. 
- Nếu biểu thức bên trong chỉ thị ng-class-odd trả về true thì chỉ lớp được thêm vào, còn lại nó không được thêm vào. Chỉ thị ng-repeat là bắt buộc để chỉ thị ng-class-odd hoạt động. 
- Nó được hỗ trợ bởi tất cả các phần tử HTML.

Cặp `ng-class-even`/`ng-class-odd` giống như tô màu so le từng hàng ghế trong rạp phim: hàng chẵn một màu, hàng lẻ một màu, giúp người đọc quét mắt theo dòng dễ hơn. Cả hai đều phải có `ng-repeat` đi kèm mới biết "hàng" nào là chẵn, "hàng" nào là lẻ.

> **Tóm gọn 1 câu:** `ng-class` thêm/bỏ class CSS theo biểu thức; `ng-class-even` và `ng-class-odd` là phiên bản đặc biệt tô màu so le các phần tử chẵn/lẻ trong `ng-repeat`.
