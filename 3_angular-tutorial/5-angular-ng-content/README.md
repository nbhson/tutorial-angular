# Day 5: Content Projection

Ngày này nói về `ng-content` — cách component "nhường chỗ" để cha tự quyết định nội dung nào được lấp vào. Ví von: `ng-content` giống như khung tranh của component, còn nội dung (content) là tấm tranh do người dùng đưa vào.

## Làm thế nào để sử dụng ng-content?

Mục này trả lời câu hỏi nhập môn: đặt `ng-content` đâu đó trong template, và nội dung đặt giữa cặp thẻ component sẽ tự động "chảy" vào chỗ đó.

- Chúng ta có thể sử dụng ngay content được truyền vào (project) ở giữa cặp thẻ mở/đóng.
- Đó là một `perfect use-case cho` **ng-content** có thể được sử dụng. Bạn chỉ cần đặt **ng-content** vào bất kỳ đâu trong template của component là được.

> **Tóm gọn 1 câu:** Đặt `<ng-content>` ở đâu trong template, nội dung viết giữa cặp thẻ component sẽ hiện ở đó — đơn giản như chừa một chỗ trống trong khung tranh.

## Sử dụng multiple ng-content được không?

Mục này đặt ra một câu hỏi thử trí tò mò: nếu đặt `ng-content` hai lần trong template thì sao — nội dung có bị in hai lần không? Đọc để biết hành vi thực tế của Angular.

Bạn có thể nghĩ rằng nếu mình đặt ng-content hai lần ở trên template thì sẽ thế nào? liệu nó có hiển thị gấp đôi số phần tử hay không?

> **Tóm gọn 1 câu:** Đặt nhiều `ng-content` không có nghĩa là nội dung in nhiều lần — mỗi phần tử chỉ được "chiếu" đúng một chỗ.

## ng-content và selector

Mục này nói về cách chia nội dung thành nhiều "khe" riêng, mỗi khe chỉ nhận đúng loại nội dung — giống như ngăn kéo có nhãn: quần vào ngăn quần, áo vào ngăn áo.

- Các dạng của selector có thể bao gồm:

* Tag selector: <ng-content select="some-component-selector-or-html-tag"></ng-content>
* CSS Class selector: <ng-content select=".some-class"></ng-content>
* Attribute selector: <ng-content select="[some-attr]"></ng-content>
* Combine nhiều selectors: <ng-content select="some-component-selector-or-html-tag[some-attr]"></ng-content>

Mặc định nếu không có select thì mặc định nó sẽ lấy tất cả nội dung bên trong 2 cặp tag

> **Tóm gọn 1 câu:** `select` giúp chia nội dung projected vào nhiều khe theo tag/class/attribute; không có `select` thì khe đó hứng toàn bộ phần còn lại.

## ng-content và ngProjectAs

Mục cuối giải quyết tình huống "nhãn dán sai": element của bạn không khớp selector thì sao? `ngProjectAs` cho phép gán lại nhãn để element lọt đúng khe.

- Giả sử Toggle component mong muốn nhận vào một component có selector là app-label, và chúng ta sẽ cung cấp một component app-label với nhiều tính năng rất xịn xò.
- Thường sử dụng cho ng-container vì ng-container không được render ra, nên không thể select được. Trong trường hợp đó chúng ta sẽ sử dụng ngProjectAs để gán một tên khác thay thế để có thể select được

> **Tóm gọn 1 câu:** `ngProjectAs` là cách "dán lại nhãn" cho nội dung (đặc biệt với `ng-container` vốn không render ra) để nó khớp selector và rơi đúng khe `ng-content` mong muốn.
