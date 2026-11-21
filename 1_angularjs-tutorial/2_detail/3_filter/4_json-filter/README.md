# Filter

## json

Mục này nói về bộ lọc `json`. Đọc để biết cách biến một object/array JavaScript lộn xộn thành chuỗi JSON có thụt dòng, dễ đọc — rất tiện khi debug ngay trong template.

Bộ lọc `json` của AngularJS được sử dụng để chuyển đổi một object (hoặc array) JavaScript thành chuỗi JSON. Hãy hình dung nó như dịch vụ đóng gói hàng: bạn đưa thùng đồ lộn xộn, họ gói gọn, dán nhãn chuẩn và xếp ngăn nắp từng tầng — object của bạn "được gói" thành chuỗi JSON có xuống dòng và thụt lề dễ đọc.

> {{ json_expression | json : spacing }}

> **Tóm gọn 1 câu:** `json` giống dịch vụ đóng gói hàng — nhận object lộn xộn, trả lại chuỗi JSON ngăn nắp có thụt dòng để bạn (và người khác) đọc được ngay.
