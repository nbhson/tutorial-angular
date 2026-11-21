# SSR and Non-Destructive Hydration (Angular 16 - Developer Preview)

> Angular 16 thêm support cho non-destructive hydration (Developer Preview) - SSR hiệu quả hơn, không flickering, cải thiện Core Web Vitals (con số 45% là minh họa từ blog official, không phải cam kết cho mọi app).

## Cài đặt

Mục này nói về lệnh thêm SSR vào project. Đọc để biết cách bật SSR/hydration từ đầu.

> 📄 **Code ví dụ:** [`examples/01-cai-at.sh`](examples/01-cai-at.sh)

> Ghi chú: từ Angular 17+ mới có package `@angular/ssr` với lệnh `ng generate @angular/ssr:ng-add`. Doc này giữ lệnh v16 để tránh lạc chủ đề.

> **Tóm gọn 1 câu:** Một lệnh `ng add` là có SSR trong project — nhớ đây là cú pháp riêng của v16.

## SSR Setup - tách server/client đúng

Mục này nói về lỗi cấu hình thường gặp nhất khi setup SSR: gộp chung config server và client. Đọc để tránh dính bẫy này.

> 📄 **Code ví dụ:** [`examples/02-ssr-setup-tach-server-client-ung.ts`](examples/02-ssr-setup-tach-server-client-ung.ts)

> 📄 **Code ví dụ:** [`examples/03-ssr-setup-tach-server-client-ung.ts`](examples/03-ssr-setup-tach-server-client-ung.ts)

> Không gộp `provideServerRendering()` + `provideClientHydration()` chung một `appConfig` cho cả 2 môi trường. `provideServerRendering()` chỉ dùng ở server config, `provideClientHydration()` chỉ dùng ở client config.

Hãy ví von như nhà hàng có hai lối đi: lối bếp (server) và lối khách (client) — mỗi lối chỉ nhận đúng người của mình, nhầm lối là tắc nghẽn ngay.

> **Tóm gọn 1 câu:** Server config nhận `provideServerRendering()`, client config nhận `provideClientHydration()` — tách hai lối, đừng gộp một config.

Nguồn official:
- https://angular.dev/guide/ssr
- https://angular.dev/guide/hydration
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d

## Tại sao dùng SSR?

Mục này nói về lý do tồn tại của SSR: so sánh trình tự tải trang giữa CSR và SSR.

```
Client-Side Rendering (CSR):
  Browser → Download JS → Execute → Render HTML → Display
  (Slow: user sees blank screen)

Server-Side Rendering (SSR):
  Browser → Request → Server render HTML → Display → Download JS → Hydrate
  (Fast: user sees content immediately)
```

Ví von: CSR giống giao nhà thô cho bạn tự dựng rồi mới ở; SSR là nhận ngay nhà đã dựng sẵn, ở được luôn, sau đó mới lắp điện nước (JS) vào.

| Metric (số minh họa, không phải cam kết cho mọi app) | CSR | SSR |
|--------|-----|-----|
| First Contentful Paint | 3.5s | 1.2s |
| Largest Contentful Paint | 5.0s | 2.1s |
| Cumulative Layout Shift | 0.25 | 0.05 |
| SEO | Poor | Excellent |

> **Cách đọc bảng này:** so từng dòng metric giữa hai cột CSR và SSR — càng xuống dưới càng thấy SSR nhỉnh hơn về tốc độ hiển thị và SEO. Số chỉ mang tính minh họa.

> Bảng số trên chỉ mang tính minh họa flow CSR vs SSR, không phải benchmark chính thức cho mọi project.

> **Tóm gọn 1 câu:** SSR cho user thấy nội dung ngay nhờ server vẽ HTML sẵn trước, khác CSR bắt user chờ JS tải xong.

## Non-Destructive Hydration

Mục này nói về tính năng chính của doc: hydration "không phá hủy" trong v16. Đọc để hiểu nó sửa vấn đề gì của SSR trước đây.

Trước Angular 16, SSR có vấn đề: screen flickering và poor Core Web Vitals. Angular 16 solves this:

> 📄 **Code ví dụ:** [`examples/04-non-destructive-hydration.ts`](examples/04-non-destructive-hydration.ts)

**Cơ chế hoạt động:**
```
Server Render → Browser receives HTML → Display immediately
                ↓
Client JS downloads → Bootstrap → Match existing DOM nodes
                                  ↓
                         Add event listeners
                         Enrich with client capabilities
                         (NOT re-create DOM!)
```

Ví von dễ hiểu: thay vì đập bỏ ngôi nhà server vừa dựng để dựng lại y hệt, client chỉ bước vào và "bắt tay" với từng món đồ có sẵn — gắn công tắc, lắp ổ khóa, chứ không xây lại từ móng.

> **Tóm gọn 1 câu:** Non-destructive hydration tái sử dụng DOM server có sẵn, chỉ gắn thêm sự kiện — hết flickering, đỡ lãng phí công render lại.

## Skip Hydration

Mục này nói về "lối thoát" cho những component mà hydration xử lý không nổi. Đọc để biết khi nào và cách thoát hydration an toàn.

Một số components dùng direct DOM manipulation cần skip hydration:

> 📄 **Code ví dụ:** [`examples/05-skip-hydration.html`](examples/05-skip-hydration.html)

> 📄 **Code ví dụ:** [`examples/06-skip-hydration.ts`](examples/06-skip-hydration.ts)

> ⚠️ Cảnh báo: component gắn `ngSkipHydration` sẽ bị **destroy + re-render lại từ đầu ở client** thay vì reuse DOM từ server. Nếu gắn ở root component nghĩa là **tắt hydration cho toàn app**. Chỉ dùng cho component lẻ thao tác DOM trực tiếp, không dùng đại trà.

> **Tóm gọn 1 câu:** `ngSkipHydration` là lối thoát khẩn cho component tự bới DOM — dùng điểm hẹn, đừng dùng cả ngôi nhà.

Nguồn official:
- https://angular.dev/guide/hydration#skip-hydration-for-particular-components
- https://angular.dev/guide/ssr

## Flow Diagram

Mục này gói lại toàn bộ doc bằng hai dòng trình tự — một của SSR cũ, một của v16 — để thấy khác biệt nằm ở khâu nào.

```
Traditional SSR (pre-16):
  Server render → Client display → Client JS load → Destroy DOM → Recreate DOM
  (Flickering + poor performance)

Non-Destructive Hydration (16+, Developer Preview):
  Server render → Client display → Client JS load → Reuse DOM → Add event listeners
  (No flickering + LCP cải thiện - con số 45% trong blog official chỉ là minh họa)
```

> **Tóm gọn 1 câu:** Khác biệt cốt lõi nằm ở một chặng: "Destroy DOM → Recreate" được thay bằng "Reuse DOM".

## HttpClient transfer cache (tránh fetch 2 lần)

Mục này nói về cách tránh gọi API trùng lặp giữa server và client trong một lần tải trang.

> 📄 **Code ví dụ:** [`examples/07-httpclient-transfer-cache-tranh-fetch-2-lan.ts`](examples/07-httpclient-transfer-cache-tranh-fetch-2-lan.ts)

> Request GET qua `HttpClient` ở server sẽ được cache vào `TransferState` và tái dùng ở client, tránh gọi API 2 lần.

Ví von: server đã đi chợ mua sẵn rau, ghi danh sách vào tờ giấy đưa client kèm món ăn — client đọc tờ giấy là biết, khỏi phải quay lại chợ mua lần nữa.

> **Tóm gọn 1 câu:** Transfer cache ghi kết quả fetch của server sang client, giúp mỗi API chỉ được gọi một lần mỗi lượt tải trang.

## Ràng buộc khi dùng hydration (v16 Developer Preview)

Mục này nói về những "luật chơi" bắt buộc tuân theo khi bật hydration. Đọc để biết trước chỗ nào dễ vấp.

- HTML từ server phải **valid** (cấu trúc khớp giữa server/client, tránh thẻ lồng sai), nếu không hydration thất bại và fallback sang re-render.
- Tránh **thao tác DOM trực tiếp** (`innerHTML`, lib chart/canvas...) trong component có hydration - dùng `ngSkipHydration` cho các node đó.
- Mở DevTools console để kiểm tra log `Angular hydrated N components` và các lỗi mismatch DOM; fix mismatch trước khi đo performance.
- CSP `nonce`: nếu site dùng Content Security Policy, truyền nonce cho Angular qua token `CSP_NONCE` để script/style của hydration không bị chặn:

> 📄 **Code ví dụ:** [`examples/08-rang-buoc-khi-dung-hydration-v16-developer-preview.ts`](examples/08-rang-buoc-khi-dung-hydration-v16-developer-preview.ts)

> **Tóm gọn 1 câu:** HTML server phải khớp client, né DOM thủ công, soi console để bắt mismatch, và nhớ `CSP_NONCE` nếu site chặn script.

Nguồn official:
- https://angular.dev/guide/ssr
- https://angular.dev/guide/hydration
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d

## Best Practices

1. **Enable hydration** – Luôn dùng `provideClientHydration()` với SSR
2. **Skip hydration** – Cho components dùng direct DOM manipulation
3. **Test hydration errors** – Check browser console
4. **Monitor Core Web Vitals** – Đảm bảo performance improvement

> **Tóm gọn 1 câu:** Bật hydration mặc định, skip đúng chỗ, soi console bắt lỗi, và đo Core Web Vitals để biết cải thiện thật.

## Reference

- https://angular.dev/guide/ssr
- https://angular.dev/guide/hydration
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d
- https://v16.angular.io/guide/hydration

---

**Summary**: Non-destructive hydration trong Angular 16 (Developer Preview) giúp SSR hiệu quả hơn bằng cách reuse existing DOM thay vì destroy và recreate. Kết quả minh họa: không flickering, LCP cải thiện (con số 45% trong blog official chỉ là ví dụ), và better SEO.