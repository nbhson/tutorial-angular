# 6. Content Projection với `ng-content`

> Content projection trong Angular (kể cả Angular 20) vẫn dùng **`ng-content`**.
> Không có API `ng-slot` — các ví dụ bịa liên quan đã được gỡ bỏ khỏi folder này.

## 1. `ng-content` một chỗ trống (default slot)

Component cha đặt một thẻ `<ng-content />` làm "ổ cắm"; mọi node con viết giữa thẻ component sẽ được chèn vào đó.

> 📄 **Code ví dụ:** [`examples/01-cach-ung-van-ng-content.html`](examples/01-cach-ung-van-ng-content.html)

## 2. Nhiều chỗ trống với `select`

Khi cần nhiều vị trí, dùng `select` để chỉ định node nào rơi vào đâu theo CSS selector. Ở ví dụ trên, `<ng-content select="[header]">` hứng phần tử mang attribute `header`, `<ng-content>` (không select) hứng phần còn lại, `<ng-content select="[footer]">` hứng phần tử mang attribute `footer`.

## 3. Fallback (nội dung dự phòng)

Nội dung đặt **bên trong** cặp thẻ `<ng-content>...</ng-content>` là fallback — chỉ hiện khi cha **không** cung cấp node khớp. Ví dụ `<ng-content>Default Body</ng-content>` in "Default Body" nếu cha không truyền gì vào slot default.

> **Lưu ý quan trọng:** fallback của `ng-content` **luôn bị DOM dựng sẵn** rồi mới bị gỡ/ẩn nếu có content thật, nên nó tốn tài nguyên nếu nặng. Để fallback "lười" (chỉ render khi thật sự cần), bọc trong `ng-template` + `*ngIf`/`@if`, hoặc dùng `@if` kết hợp query.

## Tóm tắt cách đúng

| Nhu cầu | Cách viết đúng (Angular) |
|---|---|
| Một chỗ trống | `<ng-content />` |
| Nhiều chỗ theo vị trí | `<ng-content select="[header]" />` (attribute/CSS selector) |
| Nội dung dự phòng | `<ng-content>Default</ng-content>` hoặc `@if` + `@ContentChild` |
| Chiếu nội dung theo tên kiểu Web Component | `<slot>` **chỉ khi** dùng `encapsulation: ShadowDom` — không phải cú pháp template mặc định |

## Flow chiếu nội dung (theo ví dụ trên)

> 📄 **Sơ đồ:** [`examples/14-flow-chieu-noi-dung-ng-content.txt`](examples/14-flow-chieu-noi-dung-ng-content.txt)

- Node của parent rơi vào 3 ổ `ng-content` theo `select`, không khớp thì dùng fallback.

**Tóm gọn 1 câu:** Content projection chuẩn vẫn là `ng-content`, chọn chỗ bằng `select`, dự phòng bằng nội dung bên trong thẻ (hoặc `@if` để lazy).

## Best practices

1. **Dùng `ng-content` + fallback**
2. **Dùng `select="[header]"`** cho named projection
3. Fallback nặng thì bọc `ng-template` + `@if` để chỉ render khi cần

## Chạy thử

Folder chỉ chứa `examples/` (snippet), **không có `package.json`** — hãy chép code vào một project Angular 20.

- Lệnh chạy: tạo project Angular 20, chép `examples/01-cach-ung-van-ng-content.html` vào rồi `ng serve`.

> 📄 **Script:** [`examples/16-chay-thu.sh`](examples/16-chay-thu.sh)

## Reference URL chính thức

- [Slotting child content with `ng-content` — Angular guide](https://angular.dev/guide/templates/ng-content)
- [Content projection — Angular guide](https://angular.dev/guide/components/content-projection)
- [Announcing Angular v20 — blog](https://blog.angular.dev/announcing-angular-v20-b5c9c06cf301)