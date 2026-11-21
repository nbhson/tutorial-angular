# 7. Encapsulation quanh v20 (đã hiệu chỉnh — mới là `IsolatedShadowDom` experimental)

> Đính chính toàn file: `ViewEncapsulation.None/Emulated/ShadowDom` có từ lâu.
> `encapsulation: 'none'` KHÔNG phải native CSS mới.
> Mới quanh v20 là **`IsolatedShadowDom` (experimental)** — Shadow DOM cô lập hơn
> cho style isolation mà vẫn tương thích Angular (xem release notes v20).

## API đúng

Mục này xác định lại đúng trạng thái các option encapsulation — cái nào có từ lâu, cái nào mới quanh v20.

> 📄 **Code ví dụ:** [`examples/01-api-ung.ts`](examples/01-api-ung.ts)

**Encapsulation — trạng thái đúng:**

| Option | Trạng thái |
|---|---|
| `ViewEncapsulation.Emulated` | Default, có từ lâu |
| `ViewEncapsulation.None` | Global styles, có từ lâu — KHÔNG phải mới v20 |
| `ViewEncapsulation.ShadowDom` | Có từ lâu |
| `IsolatedShadowDom` | Mới quanh v20, **experimental** |

> **Cách đọc bảng này:** quét cột Trạng thái để nhận diện — 3 dòng đầu là "hàng cũ" (chỉ nhắc lại), duy nhất dòng cuối `IsolatedShadowDom` là hàng mới quanh v20 và còn experimental.

## Tại sao cần feature này?

Mục này nêu 3 hạn chế của các option encapsulation hiện có. Đọc để hiểu `IsolatedShadowDom` sinh ra để lấp khoảng trống nào.

| Vấn đề | Giải thích |
|---|---|
| **Emulated scoped** | Một số CSS features không hoạt động (`:host`, `::part`) |
| **Shadow DOM** | Browser support không đầy đủ |
| **Global styles** | Conflict với styles khác |

> **Cách đọc bảng này:** mỗi dòng là một option và điểm yếu của nó — Emulated thiếu CSS features, ShadowDom thiếu browser support, None dễ xung đột.

Angular 20 cải thiện `encapsulation: 'none'`:
- Better compatibility với CSS libraries
- Support modern CSS features
- Shadow DOM fallback

Ví von: encapsulation giống việc mỗi component có một căn phòng riêng — Emulated là vách ngăn mỏng (chống xuyên hơi tốt nhưng không kín), ShadowDom là phòng bê tông kín cửa, còn `None` là mở toang cửa cho style chảy khắp nhà.

> **Tóm gọn 1 câu:** Mỗi option encapsulation là một kiểu "phòng riêng" của component — chọn mức cách ly nào là bài toán cân bằng giữa riêng tư và chia sẻ style.

## Ví dụ thực tế

Bốn ví dụ dưới đây minh họa từng option và cách trộn chúng trong một app.

### 1. Basic None

> 📄 **Code ví dụ:** [`examples/02-1-basic-none.ts`](examples/02-1-basic-none.ts)

### 2. ShadowDom

> 📄 **Code ví dụ:** [`examples/03-2-shadowdom.ts`](examples/03-2-shadowdom.ts)

### 3. Mixed Encapsulation

> 📄 **Code ví dụ:** [`examples/04-3-mixed-encapsulation.ts`](examples/04-3-mixed-encapsulation.ts)

### 4. CSS Variables with ShadowDom

> 📄 **Code ví dụ:** [`examples/05-4-css-variables-with-shadowdom.ts`](examples/05-4-css-variables-with-shadowdom.ts)

> 📄 **Code ví dụ:** [`examples/06-4-css-variables-with-shadowdom.css`](examples/06-4-css-variables-with-shadowdom.css)

## Flow chi tiết

Mục này mô tả điều gì xảy ra khi chọn `encapsulation: None` — style thoát ra toàn app, kèm cả lợi lẫn hại.

```
Component with encapsulation: None
        │
        ▼
Angular không inject style scopes
        │
        ▼
CSS classes applied globally
        │
        ▼
Component styles affect entire app
        │
        ├── Advantages: Full CSS features
        └── Disadvantages: Potential conflicts
```

> **Tóm gọn 1 câu:** `None` mở toang cánh cửa style: toàn quyền dùng CSS nhưng style có thể "chảy" ảnh hưởng cả app — dùng có chủ đích.

## So sánh trước và sau Angular 20

Hai đoạn code viết cùng một component — xem khác biệt về khai báo encapsulation giữa hai thời kỳ.

### Trước Angular 20

> 📄 **Code ví dụ:** [`examples/07-truoc-angular-20.ts`](examples/07-truoc-angular-20.ts)

### Sau Angular 20

> 📄 **Code ví dụ:** [`examples/08-sau-angular-20.ts`](examples/08-sau-angular-20.ts)

**Lợi ích:**
- ✅ Better Shadow DOM support
- ✅ CSS variables pass-through
- ✅ Modern CSS compatibility
- ✅ Mixed encapsulation trong app

## Best practices

Mục này là 5 quy tắc chọn encapsulation — nguyên tắc chung: default `Emulated`, trừ khi có lý do rõ ràng.

1. **Dùng `Emulated`** cho phần lớn components
2. **Dùng `None`** khi cần global styles
3. **Dùng `ShadowDom`** cho independent widgets
4. **CSS variables** để customize từ bên ngoài
5. **Test encapsulation** khi dùng Shadow DOM

> **Tóm gọn 1 câu:** Mặc định cứ để `Emulated`; chỉ mở cửa (`None`) hoặc dựng tường dày (`ShadowDom`) khi có lý do rõ ràng, và luôn test kỹ style.

## Chạy thử

```bash
cd 4_angular-new-feature/7_angular-20/3_api-stability-changes/7_css-native-encapsulation
npm install
ng serve