# 4. Resource API (`resource()` — EXPERIMENTAL trong v20, stable v22)

> Đính chính: `resource()` trong v20 vẫn là **experimental** (stable từ v22).
> Signature đúng dùng **`params` + `loader`**, không phải `request`/`query`.
> Xem https://angular.dev/api/core/resource.

## API đúng (v20 experimental)

Mục này giới thiệu cú pháp `resource()` đúng chuẩn v20 — nhớ dùng `params` + `loader`, đừng nhầm với `request`/`query` trong tài liệu mới.

> 📄 **Code ví dụ:** [`examples/01-api-ung-v20-experimental.ts`](examples/01-api-ung-v20-experimental.ts)

Ví von: `resource()` giống thuê một trợ lý giao hàng — bạn chỉ dặn "khi địa chỉ (params) đổi thì đi lấy hàng (loader)", còn trạng thái đang đi/lỗi/thành công trợ lý tự báo cáo.

## Tại sao cần feature này?

Mục này so sánh cách làm thủ công trước đây với `resource()`. Đọc để thấy được đỡ bao nhiêu việc.

| Trước | Sau (`resource()`) |
|---|---|
| Manual loading/error state | Auto `isLoading()`, `error()` |
| Complex RxJS pipe | Simple async loader |
| No built-in cache | Automatic cache |
| Manual re-fetch | Auto re-fetch khi `params` thay đổi |

> **Cách đọc bảng này:** mỗi dòng là một việc bạn từng làm tay bên trái, và `resource()` tự động làm hộ bên phải.

> **Tóm gọn 1 câu:** `resource()` là trợ lý async trọn gói: tự quản loading/error/cache và tự đi lấy lại khi params đổi — bạn chỉ định địa chỉ và cách lấy hàng.

## Ví dụ thực tế

Ba ví dụ dưới đây minh họa từ usage cơ bản tới search reactive và defaultValue.

### 1. Basic Usage

> 📄 **Code ví dụ:** [`examples/02-1-basic-usage.ts`](examples/02-1-basic-usage.ts)

### 2. Search

> 📄 **Code ví dụ:** [`examples/03-2-search.ts`](examples/03-2-search.ts)

### 3. With `defaultValue`

> 📄 **Code ví dụ:** [`examples/04-3-with-defaultvalue.ts`](examples/04-3-with-defaultvalue.ts)

## Best practices

Mục này là 5 quy tắc dùng `resource()` an toàn — lưu ý nó vẫn experimental nên dùng có cân nhắc.

1. **Dùng `resource()`** thay vì manual fetch + state
2. **Set `defaultValue`** để tránh undefined errors
3. **Cache data** qua `params` signal thay đổi
4. **Handle errors** với `profile.error()`
5. **Combine** với `computed()` cho derived data

> **Tóm gọn 1 câu:** Đặt `defaultValue` ngay từ đầu, xử lý `error()` cẩn thận, và nhớ rằng API này vẫn experimental tới v22.

## Chạy thử

```bash
cd 4_angular-new-feature/7_angular-20/3_api-stability-changes/4_resource-api
npm install
ng serve