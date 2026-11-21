# Events

Mục này nói về cách gắn "tai nghe" cho trang web — mỗi directive là một loại sự kiện mà AngularJS lắng nghe được. Đọc để biết khi người dùng click, gõ phím hay copy, thì nên dùng directive nào.

Events in AngularJS can be added using the Directives mentioned below:

Hãy hình dung mỗi directive dưới đây như một công tắc cảm ứng gắn ở một vị trí riêng trên trang: người dùng thực hiện đúng hành động, AngularJS lập tức chạy đoạn code bạn đã gắn vào đó.

`ng-mousemove`: Movement of mouse leads to the execution of event.

`ng-mouseup`: Movement of mouse upwards leads to the execution of event.

`ng-mousedown`: Movement of mouse downwards leads to the execution of event.

`ng-mouseenter`: Click of the mouse button leads to the execution of event.

`ng-mouseover`: Hovering of the mouse leads to the execution of event.

`ng-cut`: Cut operation leads to the execution of the event.

`ng-copy`: Copy operation leads to the execution of the event.

`ng-keypress`: Press of key leads to the execution of the event.

`ng-keyup`: Press of upward arrow key leads to the execution of the event.

`ng-keydown`: Press of downward arrow key leads to the execution of the event.

`ng-click`: Single click leads to the execution of the event.

`ng-dblclick`: Double click leads to the execution of the event.

## ng-show

ng-show = false: comment và ẩn element

Giống như kéo rèm che: phần tử vẫn còn ở đó, chỉ là mắt thường không nhìn thấy nữa.

## ng-hide

ng-show = true: add class ng-hide

> **Tóm gọn 1 câu:** AngularJS cho sẵn trọn bộ directive `ng-*` để phản hồi mọi thao tác của người dùng — từ click, gõ phím đến copy/cut — còn `ng-show`/`ng-hide` thì ẩn hiện phần tử theo giá trị true/false.
