# Language Service + Angular DevTools Guide

> Nguồn: https://angular.dev/tools/language-service, /tools/devtools

## Tổng quan
Hai tool DX bắt buộc: **Language Service** (completion/diagnostics trong IDE) + **DevTools** (component tree, DI tree, signals inspect, flame chart). Ví von: Language Service là trợ lý ngồi cạnh soát lỗi ngay lúc bạn gõ, còn DevTools là camera an ninh cho phép tua lại xem Angular đã làm gì lúc chạy.

## Điểm chính
- Language Service: cài extension `Angular Language Service` (VSCode), bật `strictTemplates` để có type-check + extended diagnostics (`nullishCoalescingNotNullable`, `NG8023`...).
- DevTools (Chrome extension): inspect signal graph (v20+), profiler tìm component check thừa, debug hydration mismatch.
- V22 mới: diagnostics `optionalChainNotNullable`, safe-navigation narrowing.

> **Tóm gọn 1 câu:** Cài đủ cặp đôi này thì lỗi template bị bắt ngay trong IDE, còn lỗi hiệu năng được soi xuyên suốt lúc runtime.

## Ví dụ Code
> 📄 **Code ví dụ:** [`examples/01-vi-du-code.json`](examples/01-vi-du-code.json)

> 📄 **Code ví dụ:** [`examples/02-vi-du-code.sh`](examples/02-vi-du-code.sh)

## Tham khảo
- [Language Service](https://angular.dev/tools/language-service)
- [DevTools](https://angular.dev/tools/devtools)
- `4_angular-new-feature/9_angular-22/11_language-service-devtools/`
