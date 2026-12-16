# SSR & Non-Destructive Hydration (Angular 16 — Developer Preview)

> Angular 16 giới thiệu **Non-Destructive Hydration** (Developer Preview) — SSR hiệu quả hơn, không flickering, cải thiện Core Web Vitals.

---

## 1. Cài đặt SSR

Thêm SSR vào project bằng một lệnh duy nhất:

> 📄 **Code ví dụ:** [`examples/01-cai-at.sh`](examples/01-cai-at.sh)

> **Lưu ý:** Từ Angular 17+ dùng package `@angular/ssr` với lệnh `ng generate @angular/ssr:ng-add`. Doc này giữ lệnh v16 để tránh lạc chủ đề.

> **Tóm gọn:** Một lệnh `ng add` là có SSR trong project — cú pháp riêng của v16.

---

## 2. SSR Setup — tách Server / Client đúng cách

Lỗi cấu hình phổ biến nhất khi setup SSR là **gộp chung config server và client** vào một `appConfig`.

> 📄 **Code ví dụ:** [`examples/02-ssr-setup-tach-server-client-ung.ts`](examples/02-ssr-setup-tach-server-client-ung.ts)  
> 📄 **Code ví dụ:** [`examples/03-ssr-setup-tach-server-client-ung.ts`](examples/03-ssr-setup-tach-server-client-ung.ts)

**Quy tắc vàng:**

| Config | Provider | Môi trường |
|--------|----------|------------|
| Server | `provideServerRendering()` | Chỉ chạy trên Node.js |
| Client | `provideClientHydration()` | Chỉ chạy trên browser |

> **Ví von:** Giống nhà hàng có hai lối đi — lối bếp (server) và lối khách (client). Mỗi lối chỉ nhận đúng người của mình, nhầm lối là tắc nghẽn ngay.

> **Tóm gọn:** Server config nhận `provideServerRendering()`, client config nhận `provideClientHydration()` — tách hai lối, đừng gộp một config.

**Nguồn official:**
- https://angular.dev/guide/ssr
- https://angular.dev/guide/hydration
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d

---

## 3. Tại sao dùng SSR?

### CSR vs SSR — cái nào nhanh hơn?

Khi dùng **CSR** (Client-Side Rendering), trình tự tải trang diễn ra như sau:

1. Browser nhận HTML từ server
2. Browser tải JS bundle về
3. Browser thực thi JS
4. Angular render HTML từ JS
5. Hiển thị nội dung cho user

User phải chờ JS tải xong, chạy xong, mới thấy nội dung. Kết quả: **màn hình trắng lâu**.

Khi dùng **SSR** (Server-Side Rendering), trình tự khác hẳn:

1. Browser gửi request lên server
2. Server render HTML sẵn
3. Browser nhận HTML → hiển thị ngay
4. Browser tải JS về sau
5. Angular "hydrate" (kích hoạt) DOM đã có

Server đã render HTML sẵn, gửi về browser là user thấy nội dung ngay. JS chỉ cần tải về sau để "kích hoạt" tương tác. Kết quả: **user thấy nội dung nhanh hơn nhiều**.

> **Ví von:** CSR giống giao nhà thô cho bạn tự dựng rồi mới ở; SSR là nhận ngay nhà đã dựng sẵn, ở được luôn, sau đó mới lắp điện nước (JS) vào.

### So sánh metric (số minh họa, không phải benchmark chính thức)

| Metric | CSR | SSR |
|--------|-----|-----|
| First Contentful Paint | 3.5s | 1.2s |
| Largest Contentful Paint | 5.0s | 2.1s |
| Cumulative Layout Shift | 0.25 | 0.05 |
| SEO | Poor | Excellent |

> **Cách đọc:** So từng dòng metric giữa hai cột CSR và SSR — càng xuống dưới càng thấy SSR nhỉnh hơn về tốc độ hiển thị và SEO. Số chỉ mang tính minh họa.

> **Tóm gọn:** SSR cho user thấy nội dung ngay nhờ server vẽ HTML sẵn trước, khác CSR bắt user chờ JS tải xong.

---

## 4. Non-Destructive Hydration

### Vấn đề của SSR trước Angular 16

Trước Angular 16, SSR có hai vấn đề lớn:

1. **Screen flickering** — user thấy nội dung từ server, rồi JS tải về, destroy DOM đó, render lại từ đầu → gây nhấp nháy
2. **Core Web Vitals kém** — vì phải destroy + recreate DOM, mất thêm thời gian

### Angular 16 giải quyết như thế nào?

Angular 16 giới thiệu **Non-Destructive Hydration** — thay vì destroy + recreate DOM, client sẽ **tái sử dụng** DOM đã có từ server.

> 📄 **Code ví dụ:** [`examples/04-non-destructive-hydration.ts`](examples/04-non-destructive-hydration.ts)

### Cơ chế hoạt động

1. Server render trang thành HTML tĩnh
2. HTML được gửi về client
3. Angular client không render lại mà chỉ "kích hoạt" (hydrate) DOM đã có sẵn
4. Event listeners, bindings được attach vào DOM đó

> **Ví von:** Thay vì đập bỏ ngôi nhà server vừa dựng để dựng lại y hệt, client chỉ bước vào và "bắt tay" với từng món đồ có sẵn — gắn công tắc, lắp ổ khóa, chứ không xây lại từ móng.

> **Tóm gọn:** Non-destructive hydration tái sử dụng DOM server có sẵn, chỉ gắn thêm sự kiện — hết flickering, đỡ lãng phí công render lại.

---

## 5. Skip Hydration

### Khi nào cần skip hydration?

Một số component dùng **direct DOM manipulation** (chart, canvas, thư viện DOM...) không thể hydration được. Angular cho phép "thoát" hydration an toàn.

> 📄 **Code ví dụ:** [`examples/05-skip-hydration.html`](examples/05-skip-hydration.html)  
> 📄 **Code ví dụ:** [`examples/06-skip-hydration.ts`](examples/06-skip-hydration.ts)

> ⚠️ **Cảnh báo:** Component gắn `ngSkipHydration` sẽ bị **destroy + re-render lại từ đầu ở client** thay vì reuse DOM. Nếu gắn ở root component → **tắt hydration cho toàn app**. Chỉ dùng cho component lẻ thao tác DOM trực tiếp, không dùng đại trà.

> **Tóm gọn:** `ngSkipHydration` là lối thoát khẩn cho component tự bới DOM — dùng điểm hẹn, đừng dùng cả ngôi nhà.

**Nguồn official:**
- https://angular.dev/guide/hydration#skip-hydration-for-particular-components
- https://angular.dev/guide/ssr

---

## 6. Flow Diagram — So sánh SSR cũ vs v16

### Traditional SSR (pre-16)

1. Server render HTML
2. Client hiển thị HTML
3. Client JS tải về
4. Client **destroy** DOM cũ
5. Client **recreate** DOM mới từ đầu

→ Gây flickering + hiệu suất kém.

### Non-Destructive Hydration (16+)

1. Server render HTML
2. Client hiển thị HTML
3. Client JS tải về
4. Client **reuse** DOM cũ (KHÔNG destroy)
5. Client chỉ **gắn event listeners**

→ Không flickering + LCP cải thiện.

> **Tóm gọn:** Khác biệt cốt lõi nằm ở một chặng: **"Destroy DOM → Recreate"** được thay bằng **"Reuse DOM"**.

---

## 7. HttpClient Transfer Cache (tránh fetch 2 lần)

Khi dùng SSR, request GET qua `HttpClient` ở server sẽ được **cache vào `TransferState`** và tái dùng ở client — tránh gọi API 2 lần.

> 📄 **Code ví dụ:** [`examples/07-httpclient-transfer-cache-tranh-fetch-2-lan.ts`](examples/07-httpclient-transfer-cache-tranh-fetch-2-lan.ts)

> **Ví von:** Server đã đi chợ mua sẵn rau, ghi danh sách vào tờ giấy đưa client kèm món ăn — client đọc tờ giấy là biết, khỏi phải quay lại chợ mua lần nữa.

> **Tóm gọn:** Transfer cache ghi kết quả fetch của server sang client, giúp mỗi API chỉ được gọi một lần mỗi lượt tải trang.

---

## 8. Ràng buộc khi dùng Hydration (v16 Developer Preview)

| Ràng buộc | Mô tả |
|-----------|-------|
| **HTML phải valid** | Cấu trúc DOM server phải khớp client, tránh thẻ lồng sai. Nếu không → hydration thất bại, fallback sang re-render. |
| **Né DOM manipulation trực tiếp** | Tránh `innerHTML`, lib chart/canvas trong component có hydration — dùng `ngSkipHydration` cho các node đó. |
| **Soi console** | Mở DevTools, kiểm tra log `Angular hydrated N components` và các lỗi mismatch DOM; fix mismatch trước khi đo performance. |
| **CSP `nonce`** | Nếu site dùng Content Security Policy, truyền nonce cho Angular qua token `CSP_NONCE` để script/style của hydration không bị chặn. |

> 📄 **Code ví dụ:** [`examples/08-rang-buoc-khi-dung-hydration-v16-developer-preview.ts`](examples/08-rang-buoc-khi-dung-hydration-v16-developer-preview.ts)

> **Tóm gọn:** HTML server phải khớp client, né DOM thủ công, soi console bắt mismatch, và nhớ `CSP_NONCE` nếu site chặn script.

**Nguồn official:**
- https://angular.dev/guide/ssr
- https://angular.dev/guide/hydration
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d

---

## 9. Best Practices

1. **Enable hydration** — Luôn dùng `provideClientHydration()` với SSR
2. **Skip hydration** — Cho components dùng direct DOM manipulation
3. **Test hydration errors** — Check browser console
4. **Monitor Core Web Vitals** — Đảm bảo performance improvement

> **Tóm gọn:** Bật hydration mặc định, skip đúng chỗ, soi console bắt lỗi, và đo Core Web Vitals để biết cải thiện thật.

---

## Reference

- https://angular.dev/guide/ssr
- https://angular.dev/guide/hydration
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d
- https://v16.angular.io/guide/hydration

---
