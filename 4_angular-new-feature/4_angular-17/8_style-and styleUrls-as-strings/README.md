# `styleUrl` & `styles` as Strings

## Tổng quan

Angular 17 đơn giản hóa cách khai báo styles trong `@Component` decorator — cho phép sử dụng **string thay vì array** khi chỉ có một stylesheet. Đây là cải thiện ergonomics nhỏ nhưng cực kỳ hữu ích trong daily development. Ví von: trước đây ghi danh sách người nhận dù chỉ gửi cho một người, giờ ghi thẳng một tên cho nhanh.

Trước đây, dù chỉ dùng 1 file CSS, bạn vẫn phải khai báo trong array (`styleUrls: ['styles.css']`). Bây giờ có thể dùng `styleUrl: 'styles.css'` trực tiếp.

> **Tóm gọn 1 câu:** `styleUrl` cho phép khai báo một file style bằng một chuỗi đơn thay vì mảng — ít chữ hơn, không đổi cách hoạt động.

## Cấu trúc files

```
8_style-and styleUrls-as-strings/
├── src/
│   ├── app/
│   │   ├── app.component.html          # Root template
│   │   ├── app.component.ts            # Root component — demo styleUrl & styles
│   │   ├── app.component.scss          # External stylesheet
│   │   ├── config/
│   │   │   └── app.config.ts           # App configuration
│   │   └── routes/
│   │       └── app.routes.ts           # Routes
│   ├── main.ts
│   ├── styles.scss
│   └── index.html
├── angular.json
└── package.json
```

## Chi tiết từng file

### `src/app/app.component.ts` — Component với String Styles

Demonstrates cả hai cải tiến: `styles` (inline) và `styleUrl` (external) đều dùng string:

> 📄 **Code ví dụ:** [`examples/01-src-app-app-component-ts-component-voi-string.ts`](examples/01-src-app-app-component-ts-component-voi-string.ts)

**Giải thích:**
- `styles` — String thay vì array: `` styles: `h2 { color: red; }` `` thay vì `` styles: [`h2 { color: red; }`] ``
- `styleUrl` — String thay vì array: `styleUrl: './app.component.scss'` thay vì `styleUrls: ['./app.component.scss']`

## So sánh Cũ vs Mới

### Inline Styles

> 📄 **Code ví dụ:** [`examples/02-inline-styles.ts`](examples/02-inline-styles.ts)

### External Stylesheets

> 📄 **Code ví dụ:** [`examples/03-external-stylesheets.ts`](examples/03-external-stylesheets.ts)

### Multiple Stylesheets — Vẫn dùng array

> 📄 **Code ví dụ:** [`examples/04-multiple-stylesheets-van-dung-array.ts`](examples/04-multiple-stylesheets-van-dung-array.ts)

## Bảng so sánh

| Cũ Syntax | New Syntax | Khi nào dùng |
|-----------|------------|---------------|
| `` styles: [`...`] `` | `` styles: `...` `` | Chỉ 1 inline style block |
| `styleUrls: ['file.css']` | `styleUrl: 'file.css'` | Chỉ 1 external stylesheet |
| `styleUrls: ['a.css', 'b.css']` | `styleUrls: ['a.css', 'b.css']` | Nhiều files → vẫn array |

> **Cách đọc bảng này:** mỗi dòng là một tình huống số lượng style khác nhau — quy tắc chung: một thì dùng string (cột giữa), nhiều thì giữ nguyên array.

> **Tóm gọn 1 câu:** Quy tắc đơn giản: một style thì bỏ ngoặc vuông, nhiều style thì mảng vẫn đứng yên.

## Ưu điểm

Mục này chốt lại vì sao đáng đổi sang cú pháp mới.

1. **Gọn hơn** — Bỏ square brackets không cần thiết
2. **Intuitive hơn** — String cho single value, array cho multiple values
3. **Better formatting** — Automated formatting tools hoạt động tốt hơn với string
4. **Backward compatible** — Cũ syntax vẫn hoạt động

> **Tóm gọn 1 câu:** Đổi cho gọn và tự nhiên hơn — mà đổi hay không đổi đều chạy được.

## Lưu ý quan trọng

Mục này nói về cách phân biệt các biến thể tên property dễ gây nhầm.

1. **`styleUrl`** (không có s) — Chỉ 1 file, dùng string
2. **`styleUrls`** (có s) — Nhiều files, dùng array
3. **`styles`** (không có s ở cuối) — Inline styles, có thể dùng string hoặc array
4. **Vẫn tương thích** — Cũ array syntax vẫn hoạt động bình thường
5. **Angular 17+** — Tính năng này chỉ có từ Angular 17 trở đi

> Note: chỉ `styleUrl`/`styles` có singular form. `templateUrl` không có `template` singular tương ứng — vẫn dùng `templateUrl` + `template` như cũ.

> **Tóm gọn 1 câu:** Phân biệt bằng chữ "s": có "s" là mảng nhiều file, không "s" là string đơn — và nhớ tính năng chỉ có từ v17.

## Cách sử dụng

> 📄 **Code ví dụ:** [`examples/05-cach-su-dung.sh`](examples/05-cach-su-dung.sh)

## Tài liệu tham khảo

- [Angular Component Styles](https://angular.dev/guide/components/styles)
- [Introducing Angular v17](https://blog.angular.dev/introducing-angular-v17-4d7033312e4b)