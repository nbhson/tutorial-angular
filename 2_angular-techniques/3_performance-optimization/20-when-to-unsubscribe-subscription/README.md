# When To Unsubscribe a Subscription

Bài này trả lời một câu hỏi muôn thuở: subscription nào cần chủ động "khóa vòi", subscription nào Angular/GC tự lo? Hãy mang theo hình ảnh này khi đọc: một subscription là một vòi nước đang chảy — component chết mà vòi chưa khóa thì nước vẫn chảy tràn, đó chính là memory leak.

## Angular EventEmitter

Mục này nói về trường hợp phổ biến nhất: event binding và Output của component. Đọc để biết khi nào Angular tự khóa vòi giúp bạn.

- Angular EventEmitter hiện tại đang được extends từ một Subject. Do đó hoàn toàn có thể query các component instances và subscribe vào các Output này, hoặc khi bạn dùng event binding.

- Trong các trường hợp trên, nếu bạn dùng event binding thì không cần unsubscribe, vì Angular đã tự làm việc đó cho bạn. Trường hợp bạn từ subscribe thì bạn phải tìm một cách nào đó để unsubscribe, tránh trường hợp có thể bị memory leak.

> **Tóm gọn 1 câu:** Dùng event binding thì Angular tự khóa vòi giúp bạn — nhưng tự tay subscribe vào EventEmitter thì bạn phải tự khóa.

## Subject Trong Một Component

Mục này so sánh hai ví dụ trong cùng một component: một cái an toàn, một cái rò rỉ. Đọc để rút ra quy luật: có pipe operator "dài hơi" thì vòi không tự ngừng.

### Ví dụ 1 (Product Component)

> 📄 **Code ví dụ:** [`examples/01-vi-du-1-product-component.ts`](examples/01-vi-du-1-product-component.ts)

- Đối với trường hợp cụ thể như trên, bạn chỉ subscribe trực tiếp vào Subject mà không thực hiện thêm bất cứ pipe operators nào khác thì bạn hoàn toàn không cần thiết phải unsubscribe khi component OnDestroy.

- Về cơ bản thì một Subject như trên sẽ chỉ như một function thông thường, khi component bị destroyed thì nó cũng bị trình dọn dẹp rác (GC) loại bỏ đi.

> **Tóm gọn 1 câu:** Subscribe "trần trụi" vào Subject trong component — GC sẽ dọn cùng component, không cần unsubscribe.

### Ví dụ 2 (Category Component)

> 📄 **Code ví dụ:** [`examples/02-vi-du-2-category-component.ts`](examples/02-vi-du-2-category-component.ts)

- Lúc này, dù component đã bị destroyed nhưng stream inner kia vẫn chạy không dừng. Đây chính là một điểm memory leak. Ví von: khách đã rời quán rồi mà bếp vẫn cứ nấu món khách từng gọi — pipe operator tạo stream con mà không hủy thì "bếp" (stream) nấu mãi không dừng.

> Do đó bạn phải unsubscribe những stream có thể vẫn chạy sau khi componnent bị destroyed. Như thế sẽ tránh được memory leak.

> **Tóm gọn 1 câu:** Có pipe tạo stream con (như switchMap-style inner stream) thì component chết mà stream vẫn sống — bắt buộc phải unsubscribe.

## ActivatedRoute

Mục này áp dụng quy luật ở trên vào một service rất hay dùng: ActivatedRoute. Đọc để biết lúc nào nó thuộc "ví dụ 1", lúc nào rơi vào "ví dụ 2".

> 📄 **Code ví dụ:** [`examples/03-activatedroute.ts`](examples/03-activatedroute.ts)
- Một trong các biến thể của dạng Observable chúng ta vừa gặp ở phần trước chính là ActivatedRoute. Khi chúng ta inject service này vào component. Mỗi khi component được khởi tạo, thì có một instance của ActivatedRoute cũng được khởi tạo. Nó có chứa một số Observable như paramMap, queryParamMap.

- Lúc này nếu bạn chỉ subscribe vào như ví dụ đầu tiên với Subject thì nó cũng hoạt động tương tự. Bạn có thể không cần unsubscribe. GC sẽ dọn dẹp nó đi cùng với component instance khi nó bị destroyed.

- Nhưng thông thường chúng ta sẽ có thể lấy thông tin nào đó dựa theo param hoặc query như call AJAX, lắng nghe vào chanel nào đó bằng WebSocket. Do đó bạn sẽ rơi vào ví dụ thứ hai của phần Subject ở trên. Lúc này bạn nên làm tương tự để tránh bị memory leak.

> **Tóm gọn 1 câu:** Chỉ đọc paramMap thì khỏi unsubscribe — nhưng từ param mà gọi AJAX hay mở WebSocket thì phải khóa vòi như ví dụ 2.

## Subscribe Vào Một Observable Từ Một Service

Mục này xét trường hợp nguồn phát sống lâu hơn component. Đọc để hiểu quy tắc vàng: nguồn sống lâu hơn người nghe thì người nghe phải tự dọn.

### Ví dụ 1 (User Component)

Trong trường hợp trên, kể cả component bị destroyed thì khi cart$ emit một value mới, phần next callback kia vẫn được gọi. Ví von: đài phát thanh (service) vẫn phát sóng đều dù người nghe (component) đã tắt radio — callback vẫn "nghe lén" mãi.

Do đó, đối với các service có life cycle không tương tự như component hiện tại thì bạn nên unsubscribe khi component OnDestroy.

> **Tóm gọn 1 câu:** Service sống lâu hơn component thì subscription phải tự tay dọn trong ngOnDestroy, không thể trông chờ GC.

## HttpClient Có Cần Unsubscribe

Mục này trả lời một thắc mắc rất phổ biến: gọi API xong có phải unsubscribe không? Đọc để hiểu đặc tính "một lần rồi dứt" của HttpClient.

- HttpClient là một Observable khá đặc biệt. Nó chỉ emit (next) một giá trị, sau đó sẽ complete. Khi một Observable complete, nó sẽ không next tiếp các giá trị khác.

- Do đó nếu bạn chỉ subscribe vào chính Observable đó mà không thực hiện các pipe operators có thể không bao giờ dừng thì bạn không cần unsubscribe cũng được. Trường hợp ngược lại hoặc bạn không chắc chắn nó có dừng lại không thì bạn nên unsubscribe.

> **Tóm gọn 1 câu:** HttpClient là vòi nước "tự ngắt sau một hơi" — subscribe thẳng thì ổn, nhưng pipe thêm thứ gì đó có thể chạy mãi thì hãy unsubscribe cho chắc.

## Avoid Unsubscribe

Mục này nói về triết lý "cách tốt nhất là không cần nhớ khóa vòi". Đọc để biết hai công cụ giúp subscription tự dọn dẹp.

Như các bạn thấy thì những phần code ở trên chúng ta phải luôn nhớ khi nào cần unsubscribe, nếu không sẽ có thể sinh ra memory leak. Nếu có cách nào đó tiện lợi hơn mà không cần unsubscribe nhưng vẫn đảm bảo không bị memory leak thì tốt hơn cả.

### Async pipe 

Mục này giới thiệu công cụ tiện nhất: để template tự lo subscribe/unsubscribe.

- Khi làm việc với Angular, bạn hoàn toàn có thể sử dụng async pipe cho một Observable hoặc Promise. **Async pipe sẽ chịu trách nhiệm subscribe và unsubscribe Observable đó cho bạn.** Ví von: đây là "vòi có sẵn đồng hồ hẹn giờ tự khóa" — component chết là pipe tự ngắt, bạn không phải nhớ gì cả.

- Lưu ý: bạn chỉ sử dụng async pipe ở ngoài template, ngoài ra bạn có thể dùng nhiều lần cho một Observable sẽ sinh ra nhiều subscription.

> 📄 **Code ví dụ:** [`examples/04-async-pipe.html`](examples/04-async-pipe.html)

> **Tóm gọn 1 câu:** `async` pipe trong template là cách "vô tư" nhất — tự subscribe, tự unsubscribe; chỉ nhớ là mỗi lần dùng lại tạo một subscription riêng.

### takeUntil 

Mục này đưa ra phương án cho những chỗ async pipe không vừa. Đọc để biết cách dùng takeUntil đúng (và vị trí đặt sai là leak).

Do việc sử dụng async pipe có những giới hạn ở trên, nên bạn có thể dùng một kỹ thuật khác như kết hợp với takeUntil operator ở cuối stream.

> 📄 **Code ví dụ:** [`examples/05-takeuntil.ts`](examples/05-takeuntil.ts)

- Khi OnDestroy được call, chúng ta sẽ emit một tín hiệu (signal), lúc này stream có sử dụng takeUntil sẽ nhận được tín hiệu và ngắt stream phía trên đó.

> Lưu ý: luôn đặt takeUntil ở cuối, vì nếu bạn đặt lưng chừng thì có thể vẫn có stream phía sau nó sinh ra leak.

> **Tóm gọn 1 câu:** `takeUntil` là "công tắc tổng" — component sắp chết thì phát tín hiệu ngắt toàn bộ stream, nhưng nhớ đặt nó ở cuối chuỗi mới cắt được hết.

Cách làm trên vẫn lặp đi lặp lại phần tạo Subject destroyed. Lúc này chúng ta có thể có một giải pháp khác, đó là tạo một service để làm việc này. Service này sẽ có ràng buộc là có life cycle giống như component.

> 📄 **Code ví dụ:** [`examples/06-takeuntil.ts`](examples/06-takeuntil.ts)

> **Tóm gọn 1 câu:** Nhớ khóa vòi bằng tay là mệt — `async` pipe hoặc `takeUntil` giúp vòi tự khóa, hoặc đóng gói luôn thành service dùng chung có vòng đời giống component.
