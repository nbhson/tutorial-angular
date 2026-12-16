# Standalone Components (Angular 14)

> Standalone components là một dạng component được khai báo độc lập, không phụ thuộc việc khai báo trong NgModules. Standalone components gồm components, directives hoặc pipes.

Ví von cho dễ hình dung: trước đây mỗi component như một món hàng bắt buộc phải gửi qua một "công ty vận chuyển" (NgModule) mới tới tay khách; giờ standalone component là món giao hàng trực tiếp — không cần qua trung gian nào cả.

## Trước Angular 14

Mục này nhắc lại cách cũ để bạn thấy được cái "khó chịu" mà standalone khắc phục: khai báo một component mà phải chạy ngang qua NgModule.

Mỗi component phải được khai báo trong một NgModule:

> 📄 **Code ví dụ:** [`examples/01-truoc-angular-14.ts`](examples/01-truoc-angular-14.ts)

## Sau Angular 14 - Standalone

Mục này cho thấy cách mới: gọn hơn hẳn vì component tự lo chuyện dependencies của chính nó.

Component được khai báo độc lập với `standalone: true`:

> 📄 **Code ví dụ:** [`examples/02-sau-angular-14-standalone.ts`](examples/02-sau-angular-14-standalone.ts)

> **Tóm gọn 1 câu:** `standalone: true` biến component thành "cửa hàng tự quản" — không cần khai báo qua NgModule trung gian nữa.

## Bootstrap với Standalone

Mục này nói về điểm chạm đầu tiên của app: không còn `bootstrapModule`, giờ bạn bootstrap thẳng component gốc.

> 📄 **Code ví dụ:** [`examples/03-bootstrap-voi-standalone.ts`](examples/03-bootstrap-voi-standalone.ts)

## Ví dụ thực tế

Mục này mang standalone ra "đường đua" thực tế, xem cách dùng trong project thật trông thế nào.

> 📄 **Code ví dụ:** [`examples/04-vi-du-thuc-te.ts`](examples/04-vi-du-thuc-te.ts)

## Standalone Directive & Pipe

Mục này mở rộng ý standalone ra hai "anh em" khác: directive và pipe cũng khai báo độc lập được như component.

> 📄 **Code ví dụ:** [`examples/05-standalone-directive-pipe.ts`](examples/05-standalone-directive-pipe.ts)

## Import từ Module sang Standalone

Mục này nói về giai đoạn chuyển tiếp: app cũ dùng NgModule vẫn sống khỏe và import được standalone components vào — migrate dần chứ không cần làm một nước.

> 📄 **Code ví dụ:** [`examples/06-import-tu-module-sang-standalone.ts`](examples/06-import-tu-module-sang-standalone.ts)

## Flow Diagram

Sơ đồ dưới đây tóm gọn "đường đi" của component theo cách cũ và cách mới — một đường đi ngang thẳng, một đường phải qua trạm trung gian.

```
Traditional Angular:
  Component → NgModule → Application

Standalone Angular:
  Component → Application (directly)
```

## Best Practices

Mục này là "quy tắc an toàn giao thông" khi đi standalone, tránh những cạm bẫy phổ biến.

1. **Bắt đầu mới với standalone** – Không cần NgModule cho projects mới
2. **Migrate dần** – Có thể import standalone components vào NgModule hiện có
3. **Tránh circular imports** – Standalone components không nên import nhau vòng
4. **Sử dụng `bootstrapApplication`** – Thay vì `platformBrowserDynamic().bootstrapModule()`

> **Tóm gọn 1 câu:** Standalone là bước đầu "bỏ trung gian NgModule": bootstrap thẳng component, migrate dần được, nhưng nhớ tránh import vòng.

## Ref

- https://github.com/angular/angular/discussions/45554

---

**Summary**: Standalone Components loại bỏ sự phụ thuộc vào NgModule, cho phép bootstrap ứng dụng trực tiếp từ component. Đây là bước quan trọng đầu tiên hướng tới architecture đơn giản hơn trong Angular.