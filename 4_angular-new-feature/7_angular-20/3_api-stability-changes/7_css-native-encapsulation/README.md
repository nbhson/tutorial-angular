# 7. View Encapsulation (⚠️ đính chính — v20 KHÔNG thêm option nào)

> Đính chính toàn file: `ViewEncapsulation.None/Emulated/ShadowDom` có từ lâu và
> **v20 không thay đổi/sáng tạo gì thêm về encapsulation**. **Không có** chuyện
> "v20 cải thiện `encapsulation: 'none'`" như bản gốc viết — đó là nội dung bịa.
> Option cách ly hoàn toàn thật sự tên **`ViewEncapsulation.ExperimentalIsolatedShadowDom`**
> và chỉ xuất hiện ở **v21** (experimental), KHÔNG phải v20.
> Nguồn: https://github.com/angular/angular/releases/tag/20.0.0, PR #62723 (v21).

## API đúng

Mục này xác định lại đúng trạng thái các option encapsulation: ba option `Emulated/None/ShadowDom` đều có từ lâu, **v20 không thêm option nào**, còn option cách ly thật (`ExperimentalIsolatedShadowDom`) phải tới **v21** mới xuất hiện.

> 📄 **Code ví dụ:** [`examples/01-api-ung.ts`](examples/01-api-ung.ts)

**Encapsulation — trạng thái đúng:**

| Option | Trạng thái |
|---|---|
| `ViewEncapsulation.Emulated` | Default, có từ lâu |
| `ViewEncapsulation.None` | Global styles, có từ lâu — **không** có gì mới trong v20 |
| `ViewEncapsulation.ShadowDom` | Có từ lâu |
| `ViewEncapsulation.ExperimentalIsolatedShadowDom` | ⚠️ **v21** (experimental) — KHÔNG có trong v20 |

> **Cách đọc bảng này:** ba dòng đầu là toàn bộ lựa chọn encapsulation có sẵn **từ trước v20** — v20 không thêm gì mới vào danh sách này. Dòng cuối là tính năng thật nhưng thuộc **v21**, nhắc ở đây để bạn không tìm hoài trong v20.

## Tại sao cần feature này?

Mục này nêu 3 hạn chế của các option encapsulation **hiện có**. Đọc để hiểu khoảng trống mà **v21** sau này lấp bằng `ExperimentalIsolatedShadowDom` — chứ **không phải** v20.

| Vấn đề | Giải thích |
|---|---|
| **Emulated scoped** | Một số CSS features không hoạt động (`:host`, `::part`) |
| **Shadow DOM** | Browser support không đầy đủ |
| **Global styles** | Conflict với styles khác |

> **Cách đọc bảng này:** mỗi dòng là một option và điểm yếu của nó — Emulated thiếu CSS features, ShadowDom thiếu browser support, None dễ xung đột.

> ⛔ **Đính chính bản gốc:** đoạn "Angular 20 cải thiện `encapsulation: 'none'`: better compatibility, modern CSS features, Shadow DOM fallback" là **invented** — v20 **không** thay đổi gì về `encapsulation`. Xóa.

Thực tế, điều duy nhất đáng nói về encapsulation quanh thời điểm này là hướng đi **tương lai**:

- **v20:** giữ nguyên `Emulated` (mặc định) / `None` / `ShadowDom` — không API mới.
- **v21:** thêm `ViewEncapsulation.ExperimentalIsolatedShadowDom` — dùng Shadow DOM để **cách ly hoàn toàn** (style không lọt vào cũng không lọt ra), khác `ShadowDom` thường vốn cho style ngoài đi vào qua `::part`/CSS variables.

Ví von: encapsulation giống việc mỗi component có một căn phòng riêng — Emulated là vách ngăn mỏng (chống xuyên hơi tốt nhưng không kín), ShadowDom là phòng bê tông kín cửa nhưng vẫn mở ô gió cho CSS variables, còn `None` là mở toang cửa cho style chảy khắp nhà. `ExperimentalIsolatedShadowDom` (v21) bịt nốt cả ô gió đó.

> **Tóm gọn 1 câu:** Mỗi option encapsulation là một kiểu "phòng riêng" của component — chọn mức cách ly nào là bài toán cân bằng giữa riêng tư và chia sẻ style.

## Ví dụ thực tế

Bốn ví dụ dưới đây minh họa **các option thật có sẵn từ trước v20** (`None`, `ShadowDom`, trộn, CSS variables). Đây đều là API cũ — chạy được ở v20 nhưng **không phải** tính năng v20 mang lại.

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

- Sơ đồ ASCII: `encapsulation: None` bỏ style scope, CSS thành global, kèm cả lợi lẫn hại.

> 📄 **Sơ đồ:** [`examples/09-flow-encapsulation-none.txt`](examples/09-flow-encapsulation-none.txt)

> **Tóm gọn 1 câu:** `None` mở toang cánh cửa style: toàn quyền dùng CSS nhưng style có thể "chảy" ảnh hưởng cả app — dùng có chủ đích.

## So sánh "trước / sau" — thực chất không có gì đổi ở v20

Mục này trước đây gán nhầm cho v20 những "nâng cấp encapsulation" không tồn tại. Bản đính chính: khai báo encapsulation **giống hệt nhau** giữa trước và trong v20; khác biệt thật chỉ tới ở **v21** với `ExperimentalIsolatedShadowDom`.

### Trước Angular 20

> 📄 **Code ví dụ:** [`examples/07-truoc-angular-20.ts`](examples/07-truoc-angular-20.ts)

### Trong Angular 20 (không đổi)

> 📄 **Code ví dụ:** [`examples/08-sau-angular-20.ts`](examples/08-sau-angular-20.ts)

> ⛔ **Đính chính lợi ích từng viết cho v20:** "Better Shadow DOM support", "CSS variables pass-through", "Modern CSS compatibility" **không phải** thứ v20 thêm vào. Ba cái đó vốn đã có với `ViewEncapsulation.ShadowDom` từ trước. v20 giữ nguyên; tính năng cách ly mới thật là `ExperimentalIsolatedShadowDom` của **v21**.

> **Tóm gọn 1 câu:** Đừng tìm "nâng cấp encapsulation" trong v20 — không có; `Emulated/None/ShadowDom` y như cũ, cái mới (`ExperimentalIsolatedShadowDom`) phải đợi v21.

## Best practices

Mục này là 5 quy tắc chọn encapsulation — nguyên tắc chung: default `Emulated`, trừ khi có lý do rõ ràng.

1. **Dùng `Emulated`** cho phần lớn components
2. **Dùng `None`** khi cần global styles
3. **Dùng `ShadowDom`** cho independent widgets
4. **CSS variables** để customize từ bên ngoài
5. **Test encapsulation** khi dùng Shadow DOM

> **Tóm gọn 1 câu:** Mặc định cứ để `Emulated`; chỉ mở cửa (`None`) hoặc dựng tường dày (`ShadowDom`) khi có lý do rõ ràng, và luôn test kỹ style.

## Chạy thử

Mục này hướng dẫn kiểm chứng các option encapsulation. **Lưu ý:** folder chỉ chứa `examples/` (snippet), **không có `package.json`** — hãy chép code vào một project Angular 20. Code `Emulated/None/ShadowDom` chạy bình thường (vốn có từ trước); riêng `ExperimentalIsolatedShadowDom` phải cài **Angular 21** mới có.

- Lệnh chạy: tạo project Angular 20, chép snippet từ `examples/` vào rồi `npm install` + `ng serve`.

> 📄 **Code ví dụ:** [`examples/10-chay-thu.sh`](examples/10-chay-thu.sh)

> **Tóm gọn 1 câu:** Muốn thử encapsulation thì chép examples vào project Angular 20 — chỉ option `ExperimentalIsolatedShadowDom` là hết tác dụng trên v20 vì nó thuộc v21.

## Reference URL chính thức

- [`ViewEncapsulation` — Angular API](https://angular.dev/api/core/ViewEncapsulation)
- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0) (không có mục encapsulation mới)
- [What's new in Angular v21.0 (nơi `ExperimentalIsolatedShadowDom` ra mắt) — Ninja Squad](https://blog.ninja-squad.com/2025-11-20/what-is-new-angular-21.0)
- [Styling components guide — Angular](https://angular.dev/guide/components/styling)
