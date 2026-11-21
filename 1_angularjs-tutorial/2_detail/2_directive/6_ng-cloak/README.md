# Directive

## ng-cloak 

Mục này nói về hiện tượng "nhấp nháy" khi trang vừa tải. Đọc để biết vì sao template thô bị ló ra và cách `ng-cloak` che nó lại.

-Nhiều lần, các ứng dụng AngularJS sẽ hiển thị sự nhấp nháy của tài liệu HTML khi ứng dụng chính được khởi động.
> Điều này sẽ hiển thị mã AngularJS trong một khoảng thời gian.
- Việc sử dụng chỉ thị ng-cloak là để giữ cho các phần tử trong AngularJS không được trình duyệt web trình bày ngay trong trạng thái chưa hoàn thành, chưa hoàn chỉnh, chưa được biên dịch & ở dạng thô, trong khi chương trình cơ bản vẫn đang được tải.
- Điều này về cơ bản là để ngăn chặn tác động nhấp nháy không mong muốn được hiển thị nhiều lần ngay từ đầu khi chương trình được tải. Phần dữ liệu chưa hoàn thành sau đó chỉ cần giữ và chờ dữ liệu đến.

Hãy hình dung sân khấu trước giờ G: diễn viên (mã AngularJS) vẫn đang đứng sau bức màn chờ hiệu ứng, nếu không có bức màn, khán giả nhìn thấy cả hậu trường lộn xộn. `ng-cloak` chính là tấm rèm sân khấu — giữ template chưa biên dịch không bị ló ra, và khi AngularJS biên dịch xong là tự động hạ rèm.

> **Tóm gọn 1 câu:** `ng-cloak` che phần tử chưa biên dịch khỏi màn hình trong lúc app tải, ngăn hiện tượng nhấp nháy template thô ngay từ đầu.
