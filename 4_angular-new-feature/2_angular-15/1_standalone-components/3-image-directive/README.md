# NgOptimizedImage (Angular 15)

> `NgOptimizedImage` directive mới giúp tối ưu image loading tự động - lazy loading, preconnect, CDN support.

Ví von cho dễ hình dung: `NgOptimizedImage` như một nhân viên kho ảnh chuyên nghiệp — biết ảnh nào khách sắp nhìn (tải ngay), ảnh nào ở dưới đáy trang (để đó, cần mới tải), và biết đường tắt nào tới kho ảnh nhanh nhất (preconnect).

## Vấn đề

Mục này nêu "bệnh" của ảnh trên web trước khi có thuốc đặc trị: tại sao ảnh hay làm trang chậm.

Hầu hết images trên web đều không được optimize đúng cách - thiếu lazy loading, không preload, render blocking.

## Giải pháp với `NgOptimizedImage`

Mục này giới thiệu "liều thuốc": chỉ thay `src` bằng `ngSrc` là phần lớn việc tối ưu được Angular lo giúp bạn.

> 📄 **Code ví dụ:** [`examples/01-giai-phap-voi-ngoptimizedimage.ts`](examples/01-giai-phap-voi-ngoptimizedimage.ts)

## Tính năng chính

Mục này bóc tách từng tính năng của directive, từ lazy loading tới CDN loader. Đọc tuần tự để nắm đủ bộ công cụ.

### 1. Lazy Loading tự động

Mục này cho thấy ảnh ngoài màn hình sẽ "ngủ" cho tới khi người dùng cuộn tới — tiết kiệm băng thông và tăng tốc tải trang.

> 📄 **Code ví dụ:** [`examples/02-1-lazy-loading-tu-ong.html`](examples/02-1-lazy-loading-tu-ong.html)

### 2. Priority (Eager loading)

Mục này xử lý chiều ngược lại: ảnh hero nằm đầu trang cần tải ngay, không được phép chờ.

> 📄 **Code ví dụ:** [`examples/03-2-priority-eager-loading.html`](examples/03-2-priority-eager-loading.html)

### 3. Preconnect

Mục này nói về việc "bắt tay trước" với server ảnh — mở đường truyền từ sớm để khi cần tải thì không mất thời gian bắt nối.

> 📄 **Code ví dụ:** [`examples/04-3-preconnect.ts`](examples/04-3-preconnect.ts)

### 4. Responsive Images

Mục này nói về việc phát đúng "cỡ ảnh" cho đúng thiết bị — điện thoại nhỏ nhận ảnh nhỏ, màn hình to nhận ảnh nét, khỏi tải thừa.

> Đừng viết `srcset` thủ công với filenames. Dùng `ngSrcset` (chỉ descriptors `400w/800w` hoặc `1x/2x`),
> directive tự suy filename từ `ngSrc`; hoặc chỉ cần `sizes` để auto-generate `srcset` từ loader.
> Docs: https://angular.dev/guide/image-optimization

> 📄 **Code ví dụ:** [`examples/05-4-responsive-images.html`](examples/05-4-responsive-images.html)

### 4b. Fill mode [experimental trong v15] + auto-srcset

Mục này nói về hai tính năng mới đúng của v15: ảnh tràn đầy container (`fill`) và tự sinh `srcset` — kèm mấy lưu ý đi kèm.

> 📄 **Code ví dụ:** [`examples/06-4b-fill-mode-experimental-trong-v15-auto-srcset.html`](examples/06-4b-fill-mode-experimental-trong-v15-auto-srcset.html)

- Auto-`srcset` generation + `fill` là 2 feature mới đúng của v15.
- `priority` + SSR tự tạo `<link rel="preload">` trong `<head>`.
- `loaderParams`, `disableOptimizedSrcset`, breakpoints mặc định `[16,32,...,3840]`.

### 5. CDN Loader

Mục cuối về tính năng: cấu hình loader để URL ảnh tự được "trang điểm" chuẩn CDN — resize, format, quality do loader lo.

> 📄 **Code ví dụ:** [`examples/07-5-cdn-loader.ts`](examples/07-5-cdn-loader.ts)

## Flow Diagram

Sơ đồ dưới đây so sánh hành trình của một tấm ảnh "thường" và tấm ảnh có `NgOptimizedImage` kèm theo.

```
Traditional:
  <img src="..."> → Load immediately → Blocking

NgOptimizedImage:
  <img ngSrc="..." width="..." height="...">
  → Auto lazy loading (default)
  → Preconnect (if CDN)
  → Width/height → No layout shift
  → priority → Above-fold images
```

## Best Practices

Mục này là "quy tắc sử dụng ảnh" để gom trọn lợi ích performance.

1. **Luôn set width/height** – Tránh layout shift
2. **Priority cho hero images** – Above-the-fold
3. **CDN loader** – Tự động optimize URLs
4. **Sử dụng `sizes` attribute** – Cho responsive images

> **Tóm gọn 1 câu:** `NgOptimizedImage` là "quản lý kho ảnh" tự động: lazy loading mặc định, priority cho ảnh hero, preconnect với CDN — chỉ cần thay `src` bằng `ngSrc` là được.

---

**Summary**: `NgOptimizedImage` giúp tối ưu image loading tự động với lazy loading, preconnect, CDN support. Chỉ cần thêm `ngSrc` và set dimensions là có optimized images.