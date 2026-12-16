# Better stack traces (Angular 15 x Chrome DevTools)

Mục này nói về cải thiện "đèn pin soi đường" khi debug: stack traces trong Chrome DevTools giờ sạch và có nghĩa hơn. Đọc để biết lỗi async sẽ hiện ra sao và tìm đúng frame nào để định vị.

Ví von: stack trace cũ giống như xem một bức thư bị kẻ vô danh chèn thêm cả trăm dòng nhiễu vào giữa — giờ Angular với Chrome "tẩy sạch" những dòng đó, chỉ để lại đúng câu chữ của bạn.

Angular hợp tác với Chrome DevTools dùng **async stack tagging API** để nối các async frames
và loại bỏ `zone.js` noise + linked errors. Không cần config code – xem trực tiếp trong Chrome DevTools.
Nguồn: https://blog.angular.dev/angular-v15-is-now-available-df7be7f2f4c8

Trước: stack lẫn `zone.js/_ZoneDelegate/invokeTask/Zone.run/resolvePromise...` gây nhiễu.

Sau: stack sạch, giữ lại frames có nghĩa (`fetch (async)`, `AppComponent_click_3_listener (app.component.html:4)`
là template listener mapping – điểm giá trị nhất để định vị lỗi).

> 📄 **Code ví dụ:** [`examples/01-better-stack-traces-angular-15-x-chrome-devtools.json`](examples/01-better-stack-traces-angular-15-x-chrome-devtools.json)

> 📄 **Code ví dụ:** [`examples/02-better-stack-traces-angular-15-x-chrome-devtools.json`](examples/02-better-stack-traces-angular-15-x-chrome-devtools.json)

> **Tóm gọn 1 câu:** Async stack tagging "tẩy sạch" nhiễu zone.js khỏi stack trace — bạn nhìn vào đâu cũng thấy frame có nghĩa, định vị lỗi nhanh hơn hẳn, không cần config gì cả.

> Bằng cách cung cấp dấu vết ngăn xếp sạch hơn và tập trung hơn, việc gỡ lỗi trở nên hiệu quả hơn và ít tốn thời gian hơn. Các nhà phát triển có thể nhanh chóng xác định nguồn lỗi hoặc ngoại lệ và hiểu rõ hơn về luồng ứng dụng của họ. Các tính năng của Angular 15 cải thiện đáng kể trải nghiệm gỡ lỗi cho các ứng dụng Angular bằng cách cung cấp ngữ cảnh rõ ràng hơn và giảm thiểu thông tin không liên quan.