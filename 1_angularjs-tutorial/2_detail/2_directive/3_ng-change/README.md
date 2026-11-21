# Directive

## ng-change

Mục này nói về sự kiện "giá trị bị đổi". Đọc để biết `ng-change` kích hoạt lúc nào, cần gì đi kèm và dùng với những phần tử nào.

- `ng-change` trong AngularJS được sử dụng bất cứ khi nào giá trị của một phần tử đầu vào thay đổi. 
- Biểu thức được đánh giá ngay lập tức bất cứ khi nào có sự thay đổi trong giá trị đầu vào.
- Nó yêu cầu phải có chỉ thị ng-model. 
- Nó được kích hoạt bất cứ khi nào có bất kỳ thay đổi nào trong đầu vào.
- Nó có thể được sử dụng với các phần tử đầu vào như <input>, <textarea>, <checkbox> và <select>

Ví von: giống như bộ đếm khách vào cửa hàng — mỗi lần số lượng thay đổi là chuông kêu ngay lập tức. Lưu ý bộ đếm này cần "ng-model" làm dây nối mới chạy được: không có `ng-model` thì `ng-change` không có gì để theo dõi.

> **Tóm gọn 1 câu:** `ng-change` đánh giá biểu thức ngay khi giá trị đầu vào thay đổi, luôn cần đi kèm `ng-model` và dùng được với input, textarea, checkbox, select.
