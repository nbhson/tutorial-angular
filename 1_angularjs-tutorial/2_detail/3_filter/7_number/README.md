# Filter

## number

Mục này nói về bộ lọc `number`. Đọc để biết cách định dạng một con số thành văn bản có dấu phân cách hàng nghìn và số chữ số thập phân như bạn muốn.

Bộ lọc số của AngularJS được sử dụng để chuyển đổi một số thành một chuỗi văn bản được định dạng. Hãy hình dung nó như máy đếm tiền tại ngân hàng: bạn đưa số `1234567.891` thô sơ, máy trả về `1,234,567.89` — dấu phẩy chèn đúng vị trí, số lẻ làm tròn đúng số chữ số bạn dặn qua tham số `fractionSize`.

> {{ number_expression | number : fractionSize }}

> **Tóm gọn 1 câu:** `number` giống máy đếm tiền — nhận số thô, trả lại chuỗi có dấu phân cách hàng nghìn và số lẻ làm tròn đúng yêu cầu.
