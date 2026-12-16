# NgOptimizedImage - Advanced (Angular 15)

> Deep dive vào `NgOptimizedImage` với advanced configurations và performance testing.

Nếu bài cơ bản (`3-image-directive`) là "học lái xe", thì mục này là "học đổ đường đua": đi sâu vào CDN loaders, preload config và đo lường hiệu năng thực tế.

## CDN Loaders

Mục này nói về bộ loader có sẵn cho các CDN phổ biến — thay vì tự viết hàm dựng URL, bạn khai báo loader và Angular lo phần resize/format.

Angular 15 hỗ trợ built-in loaders cho popular CDNs:

> 📄 **Code ví dụ:** [`examples/01-cdn-loaders.ts`](examples/01-cdn-loaders.ts)

> 📄 **Code ví dụ:** [`examples/02-cdn-loaders.ts`](examples/02-cdn-loaders.ts)

## Responsive Images

Mục này nhắc lại và mở rộng phần responsive: dùng `ngSrcset` + `sizes`, khỏi viết `srcset` thủ công. Chi tiết cơ bản xem ở bài `3-image-directive`.

> Dùng `ngSrcset` + `sizes`, không viết `srcset` thủ công. Xem bài cơ bản `3-image-directive`.

> 📄 **Code ví dụ:** [`examples/03-responsive-images.html`](examples/03-responsive-images.html)

## Fill mode + auto-srcset (mới đúng của v15) + SSR preload

Mục này tập trung hai tính năng mới đúng của v15: `fill` (ảnh tràn container) và auto-`srcset`, cùng cơ chế preload khi dùng SSR.

- `fill` [experimental trong v15]: `<img ngSrc="hero.jpg" fill priority>`
- Auto-`srcset` từ loader khi có `sizes`
- `priority` + SSR tự sinh `<link rel="preload">` trong `<head>` (không cần config loader options)

> `placeholder` (blur) KHÔNG phải v15 – có từ v17+ (PR #53783). Đừng dùng `[placeholder]="blurHash"` trong project v15.
> Muốn tìm hiểu placeholder, xem docs bản mới: https://angular.dev/guide/image-optimization

## Preload Configuration

Mục này nói về cách tinh chỉnh preload — "gửi xe trước" để ảnh quan trọng không xếp hàng chờ.

> 📄 **Code ví dụ:** [`examples/04-preload-configuration.ts`](examples/04-preload-configuration.ts)

## Performance Metrics

Mục này đưa số liệu so sánh trước/sau khi dùng `NgOptimizedImage`. Đọc để thấy cải thiện nằm ở những chỉ số nào (FCP, LCP, CLS...).

> Official chỉ công bố 1 con số: Land's End cải thiện 75% LCP (lab). Bảng dưới là minh họa local, không phải benchmark official.
> Nguồn: https://blog.angular.dev/angular-v15-is-now-available-df7be7f2f4c8

| Metric | Traditional (minh họa) | NgOptimizedImage (minh họa) |
|--------|-------------|-----------------|
| First Contentful Paint | 3.2s | 1.8s |
| Largest Contentful Paint | 4.1s | 2.4s |
| Cumulative Layout Shift | 0.15 | 0.02 |
| Total Blocking Time | 800ms | 200ms |

> **Cách đọc bảng này:** mỗi dòng là một chỉ số hiệu năng web (càng nhỏ càng tốt): so ngang cột giữa (không optimize) và cột phải (có `NgOptimizedImage`) để thấy độ cải thiện. Lưu ý số liệu là minh họa local, chỉ con số 75% LCP của Land's End là official.

> **Tóm gọn 1 câu:** Bảng cho thấy ảnh được tối ưu đúng cách giúp trang vẽ nhanh gần một nửa, ít bị "nhảy layout" — nhưng nhớ đây là minh họa, không phải benchmark chính thức.

## Best Practices

Mục này là "quy tắc đổ đường đua" — kiểm soát ảnh để hết tối đa lợi thế hiệu năng.

1. **Identify above-the-fold images** – Dùng `priority`
2. **Use CDN loaders** – Tự động optimize URLs
3. **Set exact dimensions** – Tránh CLS
4. **Monitor LCP** – Đảm bảo hero image load nhanh

> **Tóm gọn 1 câu:** Dùng built-in CDN loader, set `priority` cho ảnh above-the-fold và khai báo đúng kích thước — đó là ba đòn quyết định hiệu năng ảnh.

---

**Summary**: NgOptimizedImage Advanced với CDN loaders, responsive images, và preloading config giúp tối ưu performance cho image-heavy applications.