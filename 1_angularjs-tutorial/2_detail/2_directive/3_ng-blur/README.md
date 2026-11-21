# Directive

## ng-blur

Mục này nói về sự kiện "mất tiêu điểm". Đọc để biết khi nào `ng-blur` được kích hoạt và nó hành xử thế nào với sự kiện onblur gốc.

- `ng-blur` trong AngularJS được kích hoạt khi một phần tử HTML mất tiêu điểm.
- Nó không ghi đè với sự kiện onblur ban đầu của phần tử, tức là cả biểu thức ng-dim và sự kiện onblur ban đầu sẽ thực thi.

Ví von: người dùng đang gõ vào ô nhập rồi "nhảy" sang chỗ khác — đúng khoảnh khắc lùi bước ra khỏi ô đó, chuông `ng-blur` reo. Và chuông này reo thêm chứ không cướp tiếng của chuông `onblur` gốc: cả hai cùng kêu.

> **Tóm gọn 1 câu:** `ng-blur` chạy khi phần tử mất tiêu điểm, và nó chạy song song chứ không thay thế sự kiện `onblur` gốc của phần tử.
