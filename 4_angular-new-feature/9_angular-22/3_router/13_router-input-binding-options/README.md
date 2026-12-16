# Router: `withComponentInputBinding` Options (v22)

## Mục này là gì?

Mục này nói về hai option tinh chỉnh mới cho `withComponentInputBinding()` trong Angular 22 — phần thưởng kèm theo của đợt cải tổ router. Đọc để biết cách tắt bind query params và xử lý input "lạc lõng".

`withComponentInputBinding()` (đã có từ trước) nhận thêm tham số **`options: ComponentInputBindingOptions`** từ v22.0: `{ queryParams, unmatchedInputBehavior }`. Router bind input của component theo thứ độ ưu tiên: query params → path/matrix params → route data → resolver data; options mới cho bạn can thiệp đúng hai chỗ hay gây khó chịu. Ví von: trước đây binding là công tắc chỉ có bật/tắt, giờ thêm hai núm vặn tinh chỉnh.

> **Tóm gọn 1 câu:** Một tính năng bật bằng `withComponentInputBinding()` — hai núm vặn mới (`queryParams`, `unmatchedInputBehavior`) quyết định *bind cái gì* và *làm gì khi input không khớp key nào*.

## Vấn đề giải quyết

Mục này chỉ hai cơn đau cụ thể mà mỗi option giải.

| Cơn đau | Không có option | Có option (v22) |
|---|---|---|
| App tự quản lý query state (bảo mật/độ dài URL); router bind mọi query param vào input cùng tên, kể cả thứ bạn không muốn | Input nhận giá trị từ query ngoài ý muốn | `queryParams: false` — chỉ bind path/matrix params, data, resolver data |
| `unmatchedInputBehavior='undefinedIfStale'`: navigation tới route khác mà input chưa từng được router set → bị set `undefined` mất giá trị local component tự gán | Input bay giá trị dù router chưa từng "sở hữu" nó | `'undefinedIfStale'` chỉ set `undefined` khi input **từng** nằm trong router data của outlet đó |

> **Cách đọc bảng này:** mỗi hàng một cơn đau cụ thể — không có thì không cần đọc tiếp cột phải; có thì đúng option tương ứng sẽ gỡ.

Mặc định cũ (`queryParams: true`, `'alwaysUndefined'`) đều hợp lý cho số đông — options sinh ra cho minority có lý do chính đáng.

> **Tóm gọn 1 câu:** `queryParams: false` giành lại quyền kiểm soát query string; `undefinedIfStale` ngừng "bẩn tay" vào input mà router chưa từng sở hữu.

## Cú pháp

Mục này trích code thật từ `examples/` của demo.

> 📄 **Code ví dụ:** [`examples/01-vi-du-code.ts`](examples/01-vi-du-code.ts)

- Hai option đặt thẳng trong lời gọi: `withComponentInputBinding({ queryParams: false })` và `withComponentInputBinding({ unmatchedInputBehavior: 'undefinedIfStale' })`.

Ký hiệu đầy đủ (theo API docs):

- `ComponentInputBindingOptions` chỉ có hai key: `queryParams?: boolean` (default `true`) và `unmatchedInputBehavior?: 'alwaysUndefined' | 'undefinedIfStale'` — interface đầy đủ kèm chú thích default nằm trong file.

> 📄 **Code ví dụ:** [`examples/02-component-input-binding-options.ts`](examples/02-component-input-binding-options.ts)

> **Tóm gọn 1 câu:** Chỉ hai key — đặt trong lời gọi `withComponentInputBinding({...})` tại `provideRouter`.

## Flow hoạt động từng bước

Mục này mô tả một navigation được bind thế nào.

- Kịch bản `/users/42?tab=profile#frag` với component có inputs `userId`/`tab`/`debugFlag`: gom nguồn theo thứ tự ưu tiên (query → path/matrix → static data → resolver) → lọc theo `queryParams` → apply `unmatchedInputBehavior` cho input còn lại (`'alwaysUndefined'` set `undefined`, `'undefinedIfStale'` để yên nếu chưa từng nằm trong router data) → change detection render qua signal input + OnPush.

> 📄 **Kịch bản:** [`examples/03-kich-ban-mot-navigation-duoc-bind.txt`](examples/03-kich-ban-mot-navigation-duoc-bind.txt)

> **Tóm gọn 1 câu:** Gom → lọc theo `queryParams` → quyết xử lý unmatched theo `unmatchedInputBehavior` → ghi input signal; hai option chỉ can thiệp bước 2 và 3.

## So sánh với hành vi cũ

Mục này khẳng định mặc định v22 không phá code đang chạy. Đọc để yên tâm bật/bỏ option tùy lúc.

| Hành vi | Trước v22 (luôn áp dụng) | V22 mặc định | V22 tùy chọn |
|---|---|---|---|
| Bind query params | ✅ luôn | ✅ (`queryParams: true`) | ❌ với `queryParams: false` |
| Input không match | set `undefined` | set `undefined` | `'undefinedIfStale'`: giữ nếu chưa từng match |
| Input trùng key nhiều nguồn | resolver > data > path > query | như cũ | tắt query thì query rời cuộc chơi |

> **Cách đọc bảng này:** bảng nói "mặc định không đổi" — mọi ô khác được chỉ khi bạn chủ động đặt option; yên tâm upgrade.

> **Tóm gọn 1 câu:** V22 mặc định = hành vi cũ; option chỉ mở thêm đường cho ai cần, không phá ai.

## Khi nào dùng / không dùng

Mục này gắn từng option với triệu chứng cụ thể. Đọc để biết app mình có thuộc diện cần vặn núm nào không.

**Dùng `queryParams: false` khi:**
- Component có input trùng tên query param nhạy cảm, bạn tự đọc query qua `ActivatedRoute`/router signal

**Dùng `undefinedIfStale` khi:**
- Component giữ state cục bộ cho input mà router không kiểm soát (default local từ service) và bạn ghét bị set `undefined` mỗi lần navigate

**Không cần đụng options khi:** app nhỏ, input bind một-một với route param.

> Lưu ý version liên quan: feature "họ hàng" — router resources trong `Route` (`withRouterResources()`) — chỉ là **developer preview từ v22.2**, còn `Navigation API` integration xuất phát từ **v21.1** (experimental) và được sửa tiếp qua các patch 22.2.x — đừng gộp tất cả vào "v22.0 có Navigation API".

> **Tóm gọn 1 câu:** Đây là option cho ca khó; nếu chưa bị đau vì query tự bind hay input bay giá trị, để mặc định.

## Lưu ý khi dùng (pitfalls)

1. **Tắt `queryParams` không làm query biến mất** — `ActivatedRoute.queryParams`/`queryParamMap` vẫn đọc bình thường.
2. **Input phải có tên khớp** với key trong router data (path/matrix param, query, route data, resolver data) — không có cơ chế alias.
3. **`'undefinedIfStale'` vẫn có thể làm mất giá trị** nếu input từng được router set rồi lần này không còn key — đó chính xác là mục đích của nó.
4. **Chỉ bật khi `withComponentInputBinding()` đã enable** — options không tự bật binding.

> **Tóm gọn 1 câu:** Options chỉnh hành vi bind, không chỉnh router data; nhớ đọc docs `unmatchedInputBehavior` kỹ — mỗi giá trị chỉ có lỗi khác nhau.

## Reference

- [withComponentInputBinding API](https://angular.dev/api/router/withComponentInputBinding)
- [ComponentInputBindingOptions API](https://angular.dev/api/router/ComponentInputBindingOptions)
- [Angular v22.0.0 changelog](https://github.com/angular/angular/releases/tag/v22.0.0)
- [Router guide — component routing](https://angular.dev/guide/routing/common-router-tasks)
- Thư mục liên quan: [`6_router-params-inheritance/`](../3_router/6_router-params-inheritance/README.md) (params kế thừa — cùng họ router v22)
