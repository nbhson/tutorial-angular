# 3. Abort Redirection (mới v20 — #60380, đã hiệu chỉnh)

> Đính chính: `Navigation.abort()` có thật (#60380) nhưng **KHÔNG có `.aborted`**.
> `Router.getCurrentNavigation()` đã deprecated từ **20.2** → dùng signal
> `Router.currentNavigation` (hoặc `inject(Router).currentNavigation`).
> Đã xóa các ví dụ tự chế `beforeunload` / debounce.

## Tổng quan

Mục này nói về `Navigation.abort()` — công cụ hủy navigation đang chạy từ v20. Đọc để biết cách xử lý khi user "đổi ý giữa đường" mà không để lại race condition.

Angular 20 giới thiệu `Navigation.abort()` — cho phép **huỷ bỏ navigation đang chạy**.

Ví von: giống như hủy đơn hàng trên app ngay khi vừa bấm nhầm — đơn chưa kịp xử lý xong thì hủy được, không cần chờ giao xong mới trả hàng.

> **Tóm gọn 1 câu:** `Navigation.abort()` cho bạn nút "hủy đơn" cho navigation đang chạy — tránh race condition khi user đổi ý nhanh.

## API đúng

> 📄 **Code ví dụ:** [`examples/01-api-ung.ts`](examples/01-api-ung.ts)

## Tại sao cần feature này?

Mục này mô tả "vụ va chạm" xảy ra khi user click hai link liên tiếp mà navigation cũ chưa xong — lý do `abort()` ra đời.

Khi user click vào một link → route bắt đầu load → nhưng user **thay đổi ý** và click link khác. Lúc này:

- Navigation cũ vẫn đang chạy (đang load lazy module, đang fetch data...)
- Navigation mới bắt đầu
- **Kết quả**: Có thể có race condition, UI bị flicker, hoặc navigation cũ hoàn thành sau navigation mới

`abort()` giải quyết vấn đề này bằng cách **hủy bỏ navigation cũ** ngay lập tức.

## Flow chi tiết

```
User click Link A
        │
        ▼
Navigation A bắt đầu (đang load lazy module)
        │
        ▼
User click Link B (thay đổi ý)
        │
        ▼
Navigation A.abort() → Hủy bỏ navigation A
        │
        ▼
Navigation B bắt đầu → Load route B
        │
        ▼
UI hiển thị route B (không có race condition)
```

## Use cases (đúng API)

### 1. Lazy Loading Module

Khi user click vào route có lazy module lớn, Angular tự quản lý navigation;
`abort()` chỉ dùng khi cần hủy navigation đang chạy từ guard/logic hợp lệ —
không gắn `beforeunload` hay debounce tự chế.

### 2. Fast Navigation — kiểm tra `NavigationCancel`, không phải `.aborted`

> 📄 **Code ví dụ:** [`examples/02-2-fast-navigation-kiem-tra-navigationcancel-khong-phai.ts`](examples/02-2-fast-navigation-kiem-tra-navigationcancel-khong-phai.ts)

## So sánh trước và sau Angular 20

### Trước Angular 20

> 📄 **Code ví dụ:** [`examples/03-truoc-angular-20.ts`](examples/03-truoc-angular-20.ts)

**Nhược điểm:**
- ❌ Không thể hủy navigation đang chạy
- ❌ Phải dùng `canDeactivate` hack
- ❌ Race condition vẫn xảy ra

### Sau v20 (API đúng)

> 📄 **Code ví dụ:** [`examples/04-sau-v20-api-ung.ts`](examples/04-sau-v20-api-ung.ts)

**Lợi ích:**
- ✅ API đơn giản, trực quan
- ✅ Hủy navigation ngay lập tức
- ✅ Không có race condition
- ✅ Works với lazy loading

## Các pattern đúng (không dùng `.aborted`)

### 1. Guard trả UrlTree thay vì check `.aborted`

> 📄 **Code ví dụ:** [`examples/05-1-guard-tra-urltree-thay-vi-check-aborted.ts`](examples/05-1-guard-tra-urltree-thay-vi-check-aborted.ts)

### 2. Component Cleanup với takeUntilDestroyed

> 📄 **Code ví dụ:** [`examples/06-2-component-cleanup-voi-takeuntildestroyed.ts`](examples/06-2-component-cleanup-voi-takeuntildestroyed.ts)

## Best practices

Mục này tổng hợp các quy tắc dùng `abort()` an toàn — đặc biệt những gì KHÔNG nên làm.

1. **Không dùng `navigation?.aborted`** — property này không tồn tại
2. **Dùng `takeUntilDestroyed()`** trong components để cleanup subscriptions
3. **Không abort navigation trong guards** — để Angular xử lý tự nhiên
4. Từ **20.2+** dùng signal `router.currentNavigation()` thay cho `getCurrentNavigation()` (deprecated)

> 📄 **Code ví dụ:** [`examples/07-best-practices.ts`](examples/07-best-practices.ts)

> **Tóm gọn 1 câu:** Dùng `abort()` như nút hủy đơn thật sự, check kết quả qua `NavigationCancel` chứ không phải `.aborted`, và đừng tự abort trong guard.

## Chạy thử

Mục này hướng dẫn chạy demo để xem abort navigation hoạt động.

> 📄 **Code ví dụ:** [`examples/08-chay-thu.sh`](examples/08-chay-thu.sh)

Thử click nhanh giữa các route để xem abort navigation hoạt động.