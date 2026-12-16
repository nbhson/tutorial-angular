# Title on Router (Angular 14)

> Angular 14 cho phép set page title trực tiếp trong route config, không cần `TitleService` thủ công.

Ví von: trước đây việc đặt tên trang giống như phải nhờ một người chạy đi dán biển hiệu sau mỗi lần đổi phòng; giờ cái tên được ghi sẵn ngay trong "sơ đồ phòng" (route config) — đổi phòng đến đâu, biển hiệu tự đổi theo.

## Trước Angular 14

Mục này cho thấy cách cũ: phải gọi `TitleService` thủ công ở từng component — lặp đi lặp lại và dễ quên.

> 📄 **Code ví dụ:** [`examples/01-truoc-angular-14.ts`](examples/01-truoc-angular-14.ts)

## Sau Angular 14

Mục này cho thấy cách mới: ghi `title` ngay trong route config, Router tự lo phần dán biển hiệu.

> 📄 **Code ví dụ:** [`examples/02-sau-angular-14.ts`](examples/02-sau-angular-14.ts)

> **Tóm gọn 1 câu:** Từ Angular 14, title của trang khai báo ngay trong route config — Router tự set, không cần gọi `TitleService` thủ công từng component.

## Dynamic Title với `titleResolver`

Mục này xử lý trường hợp title phụ thuộc dữ liệu (ví dụ tên bài viết lấy từ API) — giải pháp là một resolver trả về title động.

> 📄 **Code ví dụ:** [`examples/03-dynamic-title-voi-titleresolver.ts`](examples/03-dynamic-title-voi-titleresolver.ts)

## Title Strategy Pattern

Mục này nâng cấp thêm một nấc: tự định nghĩa chiến lược format title thống nhất cho cả app — như một quy tắc viết biển hiệu chung cho tất cả các phòng.

> 📄 **Code ví dụ:** [`examples/04-title-strategy-pattern.ts`](examples/04-title-strategy-pattern.ts)

## Ví dụ thực tế

Mục này ghép tất cả vào một demo hoàn chỉnh để chạy thử.

> 📄 **Code ví dụ:** [`examples/05-vi-du-thuc-te.ts`](examples/05-vi-du-thuc-te.ts)

## Flow Diagram

Sơ đồ dưới đây vẽ lại "hành trình" của một title: từ lúc người dùng bấm link đến khi title hiện lên tab trình duyệt.

```
Route navigation:
  User click → Router navigate → Route match → Resolve title → Set document title

titleResolver:
  Route params → Fetch data → Return title string → Router set title
```

## Best Practices

Mục này là "quy tắc đặt biển hiệu" — làm thế nào để title vừa đúng, vừa nhất quán, vừa tốt cho SEO.

1. **Luôn set title cho mọi route** – Tốt cho SEO và UX
2. **Sử dụng `titleResolver`** – Cho title động từ data
3. **Custom TitleStrategy** – Cho format title thống nhất
4. **Avoid `Title.setTitle()` manual** – Dùng route config thay thế

> **Tóm gọn 1 câu:** Đặt title như dán biển hiệu trong route config: tĩnh thì ghi `title`, động thì dùng `titleResolver`, thống nhất format thì dùng Custom TitleStrategy.

## Ref

- https://dev.to/brandontroberts/setting-page-titles-natively-with-the-angular-router-393j

---

**Summary**: Angular 14 cho phép set page title trực tiếp trong route config với `title` property. Kết hợp `titleResolver` cho dynamic titles, giúp code gọn hơn và SEO-friendly hơn.