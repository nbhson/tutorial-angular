# HTML DOM

Mục này nói về việc ẩn/hiện phần tử HTML theo điều kiện. Đọc để biết khi nào dùng ng-show và ng-hide.

`ng-show` and `ng-hide` Directive:
> Cả hai lệnh đều sử dụng để hiển thị hoặc ẩn phần tử của HTML. Nó phụ thuộc vào giá trị của các chỉ thị. Giá trị là "true" hoặc "false".

Ví von: đây là công tắc đèn cho từng phần tử — gạt đúng vị trí true/false là phần tử hiện lên hay biến mất, không cần code JavaScript nào thao tác trực tiếp vào DOM.

## ng-show

ng-show = false: comment và ẩn element

Giống như kéo rèm che: phần tử vẫn còn nguyên trong DOM, chỉ là mắt thường không thấy nữa.

## ng-hide

ng-show = true: add class ng-hide

> **Tóm gọn 1 câu:** `ng-show`/`ng-hide` ẩn hoặc hiện phần tử HTML theo giá trị true/false — phần tử vẫn ở trong DOM, chỉ được thêm lớp `ng-hide` để ẩn đi.
