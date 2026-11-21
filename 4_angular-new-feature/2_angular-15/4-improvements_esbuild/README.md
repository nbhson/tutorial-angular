# esBuild Improvements (Angular 15)

> Angular 15 cải thiện support cho esBuild - faster builds, simplified pipeline.

Ví von cho dễ hình dung: nếu Webpack là một nhà máy lớn với nhiều công đoạn chuyền, esBuild là một thợ máy bận rộn nhưng siêu tốc — cùng ra sản phẩm mà thời gian ngắn hơn hẳn.

## Tổng quan

Mục này nói về mức độ "chín" của esBuild ở v15: từ experimental thuần (v14) đã tiến tới hỗ trợ các nhu cầu thực tế.

Trong v14, esBuild chỉ là experimental. V15 mở rộng support: Sass, SVG templates, file replacement, và `--watch`.

## Cài đặt

Mục này chỉ chỗ bật esBuild: chỉ cần đổi builder trong `angular.json`.

Thay đổi `angular.json`:

> 📄 **Code ví dụ:** [`examples/01-cai-at.json`](examples/01-cai-at.json)

## So sánh Build Time

Mục này định lượng lợi ích tốc độ giữa hai "động cơ". Lưu ý bảng dưới là minh họa, không phải benchmark official.

> Bảng dưới là minh họa, không phải benchmark official (official không đưa số).

| Feature | Webpack (minh họa) | esBuild (minh họa) |
|---------|---------|---------|
| Dev server start | 35s | 12s |
| Production build | 180s | 45s |
| Watch rebuild | 5s | 1.5s |

> **Cách đọc bảng này:** so ngang từng dòng giữa cột Webpack và cột esBuild — dòng nào chênh lệch càng lớn thì lợi ích càng rõ (đặc biệt production build: 180s vs 45s). Số liệu là minh họa local.

> **Tóm gọn 1 câu:** esBuild như "động cơ xe số tự động" thay Webpack: build production nhanh 3–4 lần, rebuild khi watch gần như tức thì (số liệu minh họa).

## Hỗ trợ mới trong v15

Mục này liệt kê bốn khả năng esBuild mới có được ở v15 — mỗi mục là một "mảnh ghép" giúp esBuild đủ sức thay Webpack cho nhiều project.

### Sass Support

> 📄 **Code ví dụ:** [`examples/02-sass-support.scss`](examples/02-sass-support.scss)

### SVG Template

> 📄 **Code ví dụ:** [`examples/03-svg-template.html`](examples/03-svg-template.html)

### File Replacement

> 📄 **Code ví dụ:** [`examples/04-file-replacement.json`](examples/04-file-replacement.json)

### Watch Mode

> 📄 **Code ví dụ:** [`examples/05-watch-mode.sh`](examples/05-watch-mode.sh)

## Flow Diagram

Sơ đồ dưới đây so sánh đường đi của code qua hai pipeline — tương tự nhau về mặt hình thức, khác nhau ở "tốc độ chạy".

```
Traditional Webpack:
  Source → Webpack → Bundle → Output

esBuild (experimental trong v15 – hãy thử cho dev, check plugins):
  Source → esBuild → Bundle → Output
```

## Best Practices

Mục này là "quy tắc an toàn" khi thử esBuild ở giai đoạn v15 nó còn experimental.

1. **Thử cho dev workflow** – Faster iteration
2. **Kiểm tra compatibility** – Một số plugins/i18n/workers có thể chưa hỗ trợ (v15 vẫn experimental)
3. **Chưa production-default trong v15** – Đừng coi là stable; check kỹ trước khi migrate
4. **So sánh bundle size** – Kiểm tra trước khi migrate

> **Tóm gọn 1 câu:** esBuild ở v15 nhanh hơn hẳn Webpack nhưng còn experimental — hãy dùng cho dev workflow, còn production thì kiểm tra kỹ compatibility trước khi chuyển.

---

**Summary**: esBuild trong Angular 15 hỗ trợ Sass, SVG templates, file replacement và watch mode. Build time giảm đáng kể so với Webpack.