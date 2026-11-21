# Vite & esBuild — Default Build System cho New Projects

## Tổng quan

Angular 17 đưa **Vite + esBuild** trở thành build system mặc định cho tất cả projects mới, thay thế webpack. Đây là bước ngoặt lớn giúp cải thiện đáng kể hiệu suất build và development experience. Ví von: giống như đổi xe máy cũ lấy xe số tự động — cùng con đường đó nhưng tới đích nhanh và mượt hơn hẳn.

Trước Angular 17, Vite + esBuild chỉ ở developer preview (từ Angular 16). Với Angular 17, nó chính thức trở thành default builder.

> **Tóm gọn 1 câu:** Vite + esBuild chính thức lên ghế default builder từ v17 — cùng việc cũ nhưng build nhanh và HMR mượt hơn hẳn webpack.

## Cấu trúc files

```
5_vite-and-esbuild-the-default-for-new-projects/
├── README.md     # Documentation và screenshots
├── image.png     # Screenshot so sánh performance
└── image-1.png   # Screenshot build output
```

> Folder này là documentation-only, không chứa source code. Demo được thể hiện qua screenshots và config comparison.

## Cải thiện Performance

### Build Time (`ng build`)

> Số liệu từ blog v17 — theo ngữ cảnh, không phải mọi build:
- **Hybrid SSR/SSG demo app của team**: lên đến **87% nhanh hơn** so với Cũ webpack builder
- **Enterprise partners**: báo cáo **67% build time improvement** trong production apps

### Dev Server (`ng serve`)

- **Edit-refresh loop**: nhanh hơn đáng kể so với Cũ builder
- **HMR (Hot Module Replacement)**: Gần như instant

## So sánh Builder

| Feature | Cũ Builder (webpack) | New Builder (Vite + esBuild) |
|---------|---------------------|------------------------------|
| Build time | Baseline | Nhanh hơn (87% hybrid SSR/SSG demo, 67% enterprise reports — theo blog v17) |
| Dev server | HMR chậm hơn | HMR gần như instant |
| SSR | Phức tạp | Built-in support |
| Bundle | Không tối ưu | Tree-shaking tốt hơn |
| ESM | CommonJS | Native ESM |

> **Cách đọc bảng này:** so từng dòng giữa builder webpack cũ (cột giữa) và Vite + esBuild mới (cột phải) — từ tốc độ build, dev server, SSR đến chất lượng bundle.

> **Tóm gọn 1 câu:** Bảng cho thấy builder mới nhỉnh webpack ở mọi mặt: build nhanh, HMR instant, SSR built-in, bundle gọn.

## Cách kiểm tra Builder

Mục này nói về cách xem project của bạn đang chạy builder nào.

> 📄 **Code ví dụ:** [`examples/01-cach-kiem-tra-builder.sh`](examples/01-cach-kiem-tra-builder.sh)

## Angular.json Configuration

### New Builder (Vite + esBuild) — Mặc định

> 📄 **Code ví dụ:** [`examples/02-new-builder-vite-esbuild-mac-inh.json`](examples/02-new-builder-vite-esbuild-mac-inh.json)

### Cũ Builder (webpack) — Deprecated

> 📄 **Code ví dụ:** [`examples/03-cu-builder-webpack-deprecated.json`](examples/03-cu-builder-webpack-deprecated.json)

## Migration

Mục này nói về cách chuyển project cũ sang builder mới. Đọc để chọn đường migrate thủ công hay tự động.

> Schematic `ng g @angular/core:build-system-migration` có từ v18 để migrate tự động. Có thể migrate thủ công:

> 📄 **Code ví dụ:** [`examples/04-migration.sh`](examples/04-migration.sh)

## Lưu ý khi Migration

Mục này nói về các điểm ma sát có thể gặp khi đổi builder. Đọc trước để không bị bất ngờ giữa chừng.

1. **esBuild không hỗ trợ some metadata decorators** — Kiểm tra third-party libraries
2. **CommonJS modules** — esBuild ưu tiên ESM, một số packages cần update
3. **Sass/SCSS** — Hỗ trợ đầy đủ nhưng có thể có subtle differences
4. **Source maps** — Format source maps có thể khác webpack

> **Tóm gọn 1 câu:** Migrate thì soát libraries cũ: decorator metadata, CommonJS, Sass và source maps là bốn chỗ dễ trục trặc.

> Phân biệt builder: `browser-esbuild` (v16 developer preview, output browser-only) vs `application` (v17 default, browser + server/SSR).

## Lợi ích tổng thể

Mục này chốt lại những gì bạn nhận được khi ở lại với builder mới.

1. **Speed** — Build nhanh hơn (87% hybrid SSR/SSG demo, 67% enterprise reports — theo blog v17), HMR instant
2. **SSR** — Built-in SSR support, không cần config phức tạp
3. **Tree-shaking** — Better bundle optimization
4. **DX** — Dev experience mượt mà hơn
5. **Modern** — Native ESM, hiện đại hơn CommonJS

> **Tóm gọn 1 câu:** Năm lợi ích xoay quanh một ý: nhanh hơn, hiện đại hơn, và ít config hơn.

## Cách sử dụng

> 📄 **Code ví dụ:** [`examples/05-cach-su-dung.sh`](examples/05-cach-su-dung.sh)

## Tài liệu tham khảo

- [Introducing Angular v17](https://blog.angular.dev/introducing-angular-v17-4d7033312e4b)
- [Angular CLI Builders](https://angular.dev/tools/cli/builders)
- [Vite + esBuild in Angular](https://angular.dev/reference/configurations/angular-json#builders)