# Design Patterns (AI)

> Nguồn: https://angular.dev/ai/design-patterns

## Tổng quan
Patterns chuẩn để AI (và dev) sinh code Angular hiện đại: signal-first, container/presentation, `resource` cho async, Signal Forms. Ví von: đây là "khung nhà chuẩn" — dùng đúng khung thì AI (cũng như đồng nghiệp mới) dựng lên cái gì cũng ngay ngắn, dễ mở rộng.

## Điểm chính
- Async data: `resource()`/`httpResource()` (stable v22) thay `subscribe` thủ công trong component.
- State: `signal` + `computed` + `linkedSignal(set)` cho derived writable state.
- Forms: Signal Forms `form()` + typed validators (stable v22) thay `FormGroup` cũ cho form mới.
- DI: `inject()` + `@Service` (v22) thay constructor injection dài.

> **Tóm gọn 1 câu:** Bốn pattern hiện đại cho AI sinh code đúng chuẩn: `resource()` cho async, signal family cho state, Signal Forms cho form, `inject()` cho DI.

## Ví dụ Code
> 📄 **Code ví dụ:** [`examples/01-vi-du-code.ts`](examples/01-vi-du-code.ts)

> 📄 **Code ví dụ:** [`examples/02-vi-du-code.ts`](examples/02-vi-du-code.ts)

## Tham khảo
- [Design Patterns](https://angular.dev/ai/design-patterns)
- `4_angular-new-feature/9_angular-22/3_resource-httpresource-stable/`, `7_linkedsignal-set/`
