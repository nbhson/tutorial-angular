# Micro Frontend — Tổng quan

Tách ứng dụng frontend lớn thành các phần độc lập, mỗi phần do một team phát triển và deploy riêng.

Mục này là bản đồ của folder: đọc để nắm lộ trình công nghệ và biết bài nào nên đọc trước.

| # | Folder | Chủ đề |
|---|---|---|
| 19 | [19-micro-frontend-client/](19-micro-frontend-client/README.md) | Tổng quan micro frontend + các phương pháp áp dụng |
| 20 | [20-module-federation/](20-module-federation/README.md) | Module Federation (webpack/rspack) — mental model nền tảng |
| 21 | [21-native-federation/](21-native-federation/README.md) | **Native Federation v4 — cách tiếp cận hiện tại cho Angular 22** (esbuild, import maps) |

> **Cách đọc bảng này:** đọc theo thứ tự dòng là hợp lý nhất — bài 19 cho ý tưởng, bài 20 cho từ vựng nền tảng (host/remote/shared), bài 21 là "đích đến" cho Angular 22.

## Lộ trình công nghệ

```
Webpack Module Federation (2020)  →  Native Federation v3 (esbuild, 2023)
                                  →  Native Federation v4 + Orchestrator (Angular 22, hiện tại)
```

- Angular đã bỏ webpack từ v17 (esbuild-based `@angular/build:application`), nên cách tiếp cận chuẩn hiện nay là **Native Federation** — cùng mental model (host/remote/share) nhưng chạy trên chuẩn web: ES Modules + Import Maps.
- Module Federation vẫn hữu ích khi mix các app không dùng esbuild (webpack/rspack, Next.js...).

> **Tóm gọn 1 câu:** Lộ trình một chiều từ webpack MF sang Native Federation — Angular 22 chuẩn là Native Federation, webpack MF chỉ còn vai "cầu nối thế hệ cũ".

## Khi nào dùng micro frontend?

Mục này giúp bạn quyết định có nên theo micro frontend hay không. Ví von: đây là quyết định "có nên tách hộ gia đình" — tách nhiều người thì tự do nhưng chi phí sinh hoạt chung tăng, chưa lớn chưa cần thì cứ ở chung cho gọn.

✅ Nhiều team lớn, deploy độc lập · ✅ Tích hợp dần app cũ · ❌ Team nhỏ, app vừa — tốn chi phí vận hành hơn lợi ích.

> **Tóm gọn 1 câu:** Micro frontend đáng giá khi có nhiều team lớn cần deploy độc lập — team nhỏ, app vừa thì chi phí vận hành đắt hơn lợi ích mang lại.

## Tham khảo

- [Native Federation](https://native-federation.com)
- [angular-architects.io — blog Manfred Steyer](https://www.angulararchitects.io)
- [Micro Frontends — blog.angular.dev](https://blog.angular.dev/micro-frontends-with-angular-and-native-federation-7623cfc5f413)
