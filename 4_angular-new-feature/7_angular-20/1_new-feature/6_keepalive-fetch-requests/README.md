# 6. Keepalive cho Fetch Requests (⚠️ INVENTED — `withKeepalive()` KHÔNG tồn tại)

> Đính chính toàn file: **KHÔNG có `withKeepalive()` provider trong Angular**.
> `keepalive` là **flag native của Fetch API** truyền per-request (#60621):
> `http.get(url, { keepalive: true })` (yêu cầu `withFetch()`).
> Mọi ví dụ `provideHttpClient(withFetch(), withKeepalive())` trước đây là **invented**.
> Nguồn: https://github.com/angular/angular/releases/tag/20.0.0 (#60621)

## API đúng (per-request flag, không phải provider)

Mục này nêu đúng API thật: `keepalive` là flag truyền theo từng request, không phải provider cài một lần cho cả app.

> 📄 **Code ví dụ:** [`examples/01-api-ung-per-request-flag-khong-phai-provider.ts`](examples/01-api-ung-per-request-flag-khong-phai-provider.ts)

> Giới hạn native fetch `keepalive`: chỉ dùng cho request nhỏ (body ≤64KB theo spec),
> phù hợp beacon/sync ngắn — KHÔNG dùng cho upload file lớn/report vài phút.

> **Tóm gọn 1 câu:** `keepalive` là cờ per-request của Fetch API (nhớ `withFetch()`), không phải `withKeepalive()` provider — và chỉ gánh được request ≤64KB.

## Tại sao cần feature này?

Mục này kể về behavior mặc định "mạnh tay" của Angular HTTP: user rời trang là request bị hủy — và vì sao đôi khi bạn cần ngoại lệ.

Trước Angular 20, khi dùng `withFetch()`, các HTTP requests bị **cancel tự động** khi user navigate sang trang mới. Đây là behavior cố ý để prevent stale data, nhưng gây ra nhiều vấn đề:

| Vấn đề | Giải thích |
|---|---|
| **Upload bị cancel** | User click upload → navigate → upload bị cancel |
| **Long-running request** | User click submit → navigate → request bị abort |
| **Background sync** | Data sync bị interrupt khi navigate |
| **Poor UX** | User thấy lỗi hoặc data không cập nhật |

> **Cách đọc bảng này:** mỗi dòng là một tình huống request bị "cắt giữa đường" khi user rời trang; nếu app của bạn hay gặp một trong các dòng này thì flag `keepalive` là giải pháp.

`{ keepalive: true }` per-request (native fetch flag) giải quyết bằng cách giữ requests tồn tại qua navigation.

## Ví dụ thực tế

Mục này gom các snippet dùng đúng flag per-request — setup, upload, background sync, API dài. Đọc để thấy `{ keepalive: true }` gắn vào đâu.

### 1. Basic Setup (`app.config.ts`) — đúng

> 📄 **Code ví dụ:** [`examples/02-1-basic-setup-app-config-ts-ung.ts`](examples/02-1-basic-setup-app-config-ts-ung.ts)

### 2. File Upload

> 📄 **Code ví dụ:** [`examples/03-2-file-upload.ts`](examples/03-2-file-upload.ts)

### 3. Background Data Sync

> 📄 **Code ví dụ:** [`examples/04-3-background-data-sync.ts`](examples/04-3-background-data-sync.ts)

### 4. Long-running API Call

> 📄 **Code ví dụ:** [`examples/05-4-long-running-api-call.ts`](examples/05-4-long-running-api-call.ts)

## Flow chi tiết

Mục này đặt cạnh hai timeline: không có vs có `keepalive: true`. Đọc để thấy khác biệt nằm ở bước user navigate.

### Không có `keepalive: true` per-request

- Sơ đồ ASCII: không có `keepalive` thì upload bị cancel khi user navigate.

> 📄 **Sơ đồ:** [`examples/17-timeline-khong-co-keepalive.txt`](examples/17-timeline-khong-co-keepalive.txt)

### Với `keepalive: true` per-request (+ withFetch())

- Sơ đồ ASCII: với `{ keepalive: true }` (+ `withFetch()`) request vẫn chạy tiếp sau khi navigate.

> 📄 **Sơ đồ:** [`examples/18-timeline-co-keepalive.txt`](examples/18-timeline-co-keepalive.txt)

## So sánh trước và sau Angular 20

Mục này đối chiếu code trước/sau khi bật flag keepalive per-request. Đọc để thấy mức thay đổi tối giản tới đâu.

### Trước Angular 20

> 📄 **Code ví dụ:** [`examples/06-truoc-angular-20.ts`](examples/06-truoc-angular-20.ts)

### Sau Angular 20

> 📄 **Code ví dụ:** [`examples/07-sau-angular-20.ts`](examples/07-sau-angular-20.ts)

**Lợi ích (khi dùng đúng flag per-request cho request nhỏ):**
- ✅ Upload không bị cancel
- ✅ Long-running requests giữ nguyên
- ✅ Background sync hoạt động
- ✅ Better UX
- ✅ Simple API

## Các use case phổ biến

Mục này điểm các tình huống thực tế hợp với keepalive request nhỏ — download, submit form, sync realtime, payment. Đọc để cân nhắc trước/sau giới hạn ≤64KB.

### 1. File Downloads

> 📄 **Code ví dụ:** [`examples/08-1-file-downloads.ts`](examples/08-1-file-downloads.ts)

### 2. Form Submissions

> 📄 **Code ví dụ:** [`examples/09-2-form-submissions.ts`](examples/09-2-form-submissions.ts)

### 3. Real-time Data Sync

> 📄 **Code ví dụ:** [`examples/10-3-real-time-data-sync.ts`](examples/10-3-real-time-data-sync.ts)

### 4. Payment Processing

> 📄 **Code ví dụ:** [`examples/11-4-payment-processing.ts`](examples/11-4-payment-processing.ts)

## Best practices

1. **Dùng `{ keepalive: true }` per-request** cho beacon/sync nhỏ (≤64KB), không phải provider global
2. **Không dùng** cho upload lớn / report phút-long (vượt giới hạn native keepalive)
3. **Show notification** khi request hoàn thành (vì user có thể đang ở trang khác)
4. **Implement error handling** vì user có thể không thấy error ngay
5. **Monitor request status** bằng service hoặc state management

> **Tóm gọn 1 câu:** Coi `keepalive` như dây thun ngắn — chỉ đủ giữ request nhỏ đi hết đường, việc lớn thì đừng ép nó gánh.

## Khi nào Observable / Fetch Request bị Destroy?

Mục này giải quyết câu hỏi hay gây nhầm: `keepalive` giữ được gì và không giữ được gì. Đọc kỹ phần này để tránh tưởng tượng request vẫn sống khi subscription đã chết.

### Phân biệt Observable Subscription và Fetch Request

- Sơ đồ ASCII tách hai nhánh: Observable subscription bị dọn sạch, fetch request vẫn sống nhờ keepalive.

> 📄 **Sơ đồ:** [`examples/19-so-sanh-observable-voi-fetch-request.txt`](examples/19-so-sanh-observable-voi-fetch-request.txt)

`{ keepalive: true }` **không giữ Observable subscription sống** — nó chỉ giữ cho **fetch request** không bị abort.

### Chi tiết từng layer

#### Layer 1: Observable Subscription (managed by Subscriber)

> 📄 **Code ví dụ:** [`examples/12-layer-1-observable-subscription-managed-by-subscriber.ts`](examples/12-layer-1-observable-subscription-managed-by-subscriber.ts)

**Luôn cleanup** — giống như bất kỳ Observable nào khác.

#### Layer 2: Fetch Request (managed by Angular HTTP infrastructure)

> 📄 **Code ví dụ:** [`examples/13-layer-2-fetch-request-managed-by-angular-http.ts`](examples/13-layer-2-fetch-request-managed-by-angular-http.ts)

### Flow timeline

- Timeline ASCII: subscription chết khi component destroy, fetch chạy tới khi response về rồi bị discard.

> 📄 **Sơ đồ:** [`examples/20-flow-timeline-subscription-fetch.txt`](examples/20-flow-timeline-subscription-fetch.txt)

Fetch request kết thúc khi:
1. **Server response về** → fetch hoàn thành → request destroyed
2. **Network error** → fetch fail → request destroyed
3. **Client disconnect** (đóng tab/browser) → fetch aborted
4. **Timeout** (nếu có cấu hình) → fetch aborted

### Vấn đề thực tế: Ai nhận response?

> 📄 **Code ví dụ:** [`examples/14-van-e-thuc-te-ai-nhan-response.ts`](examples/14-van-e-thuc-te-ai-nhan-response.ts)

### Giải pháp: Dùng root-level service

> 📄 **Code ví dụ:** [`examples/15-giai-phap-dung-root-level-service.ts`](examples/15-giai-phap-dung-root-level-service.ts)

## Tóm tắt

| Concept | Lifecycle | Destroy khi nào? |
|---------|-----------|-------------------|
| **Observable Subscription** | Managed by subscriber | Component destroy / unsubscribe |
| **Fetch Request (with keepalive)** | Managed by Angular HTTP | Response về / error / timeout |
| **Root-level Service** | App lifetime | App close / manual cleanup |
| **Custom Injector** | Manual control | `injector.destroy()` |

> **Cách đọc bảng này:** mỗi dòng là một "đối tượng sống" trong app với tuổi thọ khác nhau; so cột "Destroy khi nào?" để biết cái nào chết cùng component, cái nào sống đến khi response về hay đến lúc app đóng.

**Kết luận:**

- `{ keepalive: true }` per-request (native fetch flag, không phải provider) **không giữ Observable sống** — nó chỉ giữ **fetch request** chạy ngầm
- Observable subscription vẫn được cleanup bình thường qua `takeUntilDestroyed()`, `ngOnDestroy()`, hay `unsubscribe()`
- Nếu cần nhận response sau khi navigate, phải dùng **root-level service** hoặc **state management** để cache kết quả

> **Tóm gọn 1 câu:** `keepalive` chỉ nuôi request chạy ngầm đến khi response về — còn "người nhận hàng" thì phải là root-level service, không phải component đã rời đi.

## Chạy thử

Mục này hướng dẫn xem request vẫn chạy sau khi navigate. **Lưu ý:** folder này chỉ chứa `examples/` (snippet), **không có `package.json`** — hãy chép code vào một project Angular 20 (bật `provideHttpClient(withFetch())`) rồi chạy.

> 📄 **Script tham khảo (chỉ đúng khi đã có project):** [`examples/16-chay-thu.sh`](examples/16-chay-thu.sh)

- Lệnh chạy: tạo project Angular 20 (bật `withFetch()`), chép snippet từ `examples/` vào rồi `ng serve`.

> 📄 **Code ví dụ:** [`examples/21-chay-thu.sh`](examples/21-chay-thu.sh)

Gửi một beacon nhỏ rồi navigate ngay để xem request vẫn hoàn tất ở background.

> **Tóm gọn 1 câu:** Folder chỉ có `examples/` để đọc-chép — đưa code vào project Angular 20 (kèm `withFetch()`) mới thấy keepalive giữ request sống.

## Reference URL chính thức

- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0)
- [Keepalive for fetch PR #60621](https://github.com/angular/angular/pull/60621)
- [`fetch()` `keepalive` — MDN](https://developer.mozilla.org/en-US/docs/Web/API/Request/keepAlive)
- [`provideHttpClient` / `withFetch` — Angular API](https://angular.dev/api/common/http/provideHttpClient)
