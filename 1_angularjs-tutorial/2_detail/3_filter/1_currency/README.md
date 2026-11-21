# Filter

## currency 

Mục này nói về bộ lọc `currency`. Đọc để biết cách biến một con số trần trụi thành tiền tệ có ký hiệu, có dấu phân cách ngay trong template.

Bộ lọc tiền tệ AngularJS được sử dụng để chuyển đổi một số thành định dạng tiền tệ. Hãy hình dung nó như cô thu ngân: bạn đưa tờ giấy ghi số `1234.5`, cô trả lại ngay "$1,234.50" — không cần bạn tính toán gì thêm. Nếu không có định dạng tiền tệ nào được chỉ định, bộ lọc tiền tệ sẽ sử dụng định dạng nội tệ.

> {{ currency_expression | currency : symbol : fractionSize}}

> **Tóm gọn 1 câu:** `currency` giống cô thu ngân — nhận số, trả lại tiền có ký hiệu và dấu phân cách; không dặn gì thì theo định dạng nội tệ.