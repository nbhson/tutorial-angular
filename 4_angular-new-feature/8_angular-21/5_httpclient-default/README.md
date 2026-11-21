# 5. HttpClient Provided by Default (Angular 21)

## Tổng quan

Mục này chốt thay đổi: HttpClient giờ được "gói sẵn trong hộp quà" khi tạo project — không cần tự khai báo `provideHttpClient()` nữa.

Từ Angular 21, **HttpClient được cung cấp mặc định** — developer không cần gọi `provideHttpClient()` trong `appConfig` nữa. Nếu project của bạn dùng Angular 21+, bạn có thể bỏ qua dòng `provideHttpClient()` trong providers array.

> **Tóm gọn 1 câu:** Từ v21, HttpClient đi kèm sẵn như wifi miễn phí trong khách sạn — bạn vẫn có thể "cài riêng" (`provideHttpClient()`) nhưng mặc định không cần.

## Tại sao thay đổi?

Mục này giải thích bối cảnh: trước đây mỗi project mới đều phải khai báo thủ công một dòng ai cũng cần.

Trước đây, mỗi project mới đều phải thêm `provideHttpClient()` thủ công:

> 📄 **Code ví dụ:** [`examples/01-tai-sao-thay-oi.ts`](examples/01-tai-sao-thay-oi.ts)

Với Angular 21, HttpClient đã được provide mặc định — code trên vẫn hoạt động nhưng dòng `provideHttpClient()` không còn cần thiết nữa.

> **Tóm gọn 1 câu:** Dòng `provideHttpClient()` giờ là thủ tục thừa — code cũ vẫn chạy, nhưng project mới có thể xóa nó đi cho gọn.

## Ví dụ

Ba ví dụ dưới đây đối chiếu trước/sau Angular 21 và một service hoàn chỉnh không cần provide.

### Trước Angular 21

> 📄 **Code ví dụ:** [`examples/02-truoc-angular-21.ts`](examples/02-truoc-angular-21.ts)

### Sau Angular 21

> 📄 **Code ví dụ:** [`examples/03-sau-angular-21.ts`](examples/03-sau-angular-21.ts)

### Full Example — Service không cần provide

> 📄 **Code ví dụ:** [`examples/04-full-example-service-khong-can-provide.ts`](examples/04-full-example-service-khong-can-provide.ts)

> 📄 **Code ví dụ:** [`examples/05-full-example-service-khong-can-provide.ts`](examples/05-full-example-service-khong-can-provide.ts)

## Compatibility

Mục này trả lời câu hỏi lo lắng nhất: project cũ có vỡ không? — Không, mọi thứ backward compatible.

- **Hoàn toàn backward compatible** — `provideHttpClient()` vẫn hoạt động bình thường
- **Không cần migration** — Project hiện có vẫn chạy tốt
- **Project mới** — Bỏ qua `provideHttpClient()` để code gọn hơn

> **Tóm gọn 1 câu:** Thay đổi này chỉ "thêm đường" không "cắt đường": project cũ yên tâm chạy, project mới được lợi vài dòng code.

## Best Practices

Mục này là 3 quy tắc quyết định xóa hay giữ `provideHttpClient()`.

1. **Project mới Angular 21+** — Bỏ `provideHttpClient()` để code gọn hơn
2. **Project hiện có** — Không cần thay đổi gì, nhưng có thể xóa dòng đó
3. **Kiểm tra compatibility** — Nếu dùng custom providers hoặc interceptors, vẫn cần configure riêng

> **Tóm gọn 1 câu:** Project mới cứ xóa `provideHttpClient()`, trừ khi bạn cần cấu hình riêng interceptors hay custom providers — khi đó khai báo vẫn như cũ.

## Tham khảo

- [Angular 21 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Angular HttpClient Guide](https://angular.dev/guide/http/making-requests)