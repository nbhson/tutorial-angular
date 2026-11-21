# Module Federation (Webpack/Rspack) cho Micro Frontends

> Nguồn: https://webpack.js.org/concepts/module-federation/ — https://module-federation.io — https://www.angulararchitects.io

## Module Federation là gì?

Mục này nói về "trái tim" kỹ thuật của micro frontend thời webpack. Đọc để nắm bộ từ vựng chung (host, remote, shared...) dùng xuyên suốt phần sau.

Module Federation (MF) là tính năng của **Webpack 5** (2020), cho phép một JavaScript app **tải code động từ một app khác lúc runtime** — dù hai app được build và deploy độc lập. Ví von: như các cửa hàng trong cùng một trung tâm thương mại — mỗi shop tự dọn và mở cửa riêng (deploy độc lập), nhưng dùng chung thang máy, bãi xe và điện nước (shared dependencies). Đây là nền tảng kỹ thuật cho micro frontend.

Khái niệm trung tâm:

| Khái niệm | Vai trò |
|---|---|
| **Host (shell)** | App chính, tiêu thụ module từ xa |
| **Remote** | App cung cấp module (component, service...) cho host |
| **Exposes** | Danh sách module remote công khai |
| **Shared** | Thư viện dùng chung (Angular, RxJS...) — load một lần, negotiate phiên bản |
| **Container** | Manifest mô tả remote, được runtime đọc khi load |

> **Cách đọc bảng này:** năm khái niệm là năm vai trong một vở kịch — đọc theo cột "Vai trò" để biết ai làm gì; nhớ cặp **Host–Remote** (người mời – người đến) và **Shared** (đồ dùng chung) là đủ hiểu phần còn lại của bài.

> 📄 **Code ví dụ:** [`examples/01-module-federation-la-gi.js`](examples/01-module-federation-la-gi.js)

> 📄 **Code ví dụ:** [`examples/02-module-federation-la-gi.js`](examples/02-module-federation-la-gi.js)

> 📄 **Code ví dụ:** [`examples/03-module-federation-la-gi.ts`](examples/03-module-federation-la-gi.ts)

> **Tóm gọn 1 câu:** Module Federation cho phép app A "mượn" module của app B ngay lúc chạy, dù hai app build và deploy độc lập — host mời, remote đến, shared dùng chung.

## Các quy tắc quan trọng

Mục này là bộ luật an toàn khi chơi với Module Federation. Đọc để tránh những lỗi runtime khó hiểu mà ai cũng từng dính ít nhất một lần.

- **`singleton: true`** cho mọi package Angular: bắt buộc, vì Angular không cho chạy nhiều phiên bản framework song song trong cùng trang — giống một căn phòng chỉ lắp được một ổ điện theo một chuẩn, cắm hai ổ khác chuẩn là cháy.
- **`strictVersion: true`**: cảnh báo/ném lỗi khi hai app build với phiên bản Angular khác nhau — tốt hơn là để lỗi runtime khó hiểu nổ ra sau này.
- **Không share trạng thái qua shared module**: mỗi remote giữ state riêng; giao tiếp qua API/service với hợp đồng rõ ràng.

> **Tóm gọn 1 câu:** Ba luật vàng: Angular package luôn `singleton`, bật `strictVersion` để lỗi bộc lộ sớm, và mỗi remote tự giữ state — không ôm chung.

## Trạng thái hiện tại (2026) — bạn nên dùng gì?

Mục này trả lời câu hỏi thực tế nhất: "Năm 2026 thì có nên dùng Module Federation không?". Đọc để biết khi nào nó còn hợp lệ, khi nào nên chuyển sang Native Federation.

> **Quan trọng:** Angular đã chuyển hoàn toàn sang esbuild từ v17 (ApplicationBuilder) và không còn bundle bằng webpack. Với app Angular hiện đại (v20+), **Native Federation** là cách tiếp cận chuẩn — xem bài [21-native-federation](../21-native-federation/README.md). Module Federation "thuần" vẫn phù hợp trong các trường hợp sau:

1. **Workspace cũ còn dùng webpack builder** (`@angular-devkit/build-angular:browser` cho Angular ≤ 16).
2. **Trộn frontend đa framework**: Next.js (webpack), React app webpack, Angular cũ — dùng `@module-federation/enhanced` (MF 2.0) làm runtime chung.
3. **Backend-for-frontend style**: shell render trên Node bằng rspack/webpack federation.

Ví dụ cấu hình hiện đại với MF 2.0 (hỗ trợ rsbuild/rspack, build nhanh hơn webpack thuần):

> 📄 **Code ví dụ:** [`examples/04-trang-thai-hien-tai-2026-ban-nen-dung.js`](examples/04-trang-thai-hien-tai-2026-ban-nen-dung.js)

> **Tóm gọn 1 câu:** Angular 22 chuẩn là Native Federation; Module Federation chỉ còn giữ chỗ ở workspace webpack cũ, mix đa framework, hoặc shell render phía Node.

## Cấu trúc monorepo tham khảo

```
mf-workspace/
├── apps/
│   ├── shell/            # host — chứa layout, điều hướng, đăng nhập
│   ├── mfe1-flights/     # remote — team A
│   └── mfe2-bookings/    # remote — team B
├── libs/
│   ├── shared-ui/        # thư viện dùng chung (npm package)
│   └── api-types/        # hợp đồng dữ liệu dùng chung
└── nginx/                # reverse proxy: / → shell, /flights → mfe1...
```

## Chiến lược tích hợp host–remote

Mục này nói về mức độ "dính nhau" giữa host và remote. Đọc để chọn ranh giới tích hợp phù hợp với team của bạn — càng chặt thì càng đẹp nhưng càng khó thay đổi.

- **Route-level**: remote lộ một lazy route (`loadChildren`/`loadComponent` qua `loadRemoteModule`) — ranh giới rõ nhất, dễ nhất.
- **Component-level**: remote render một component chèn giữa layout của host — cần hợp đồng chặt hơn (input/output).
- **Shared authentication**: cookie/token chung domain; shell lo đăng nhập, remote đọc user qua API.

> 📄 **Code ví dụ:** [`examples/05-chien-luoc-tich-hop-host-remote.ts`](examples/05-chien-luoc-tich-hop-host-remote.ts)

> **Tóm gọn 1 câu:** Bắt đầu từ route-level (ranh giới rõ, dễ nhất), nâng lên component-level khi cần ghép khít, còn đăng nhập thì để shell lo một lần cho cả nhà.

## So sánh Module Federation với các cách khác

| Phương pháp | Build tool | Điểm mạnh | Điểm yếu |
|---|---|---|---|
| Module Federation | webpack/rspack | Share dependency runtime, mature | Bị khóa vào webpack-ecosystem |
| Native Federation | esbuild (Angular chuẩn hiện nay) | Web standards (ESM + import maps), SSR, tách khỏi bundler | Cần esbuild-compatible |
| Web Components | Bất kỳ | Framework agnostic | Mất nhiều API Angular, bundle lớn hơn |
| iframe | Bất kỳ | Cách ly tuyệt đối | Navigation/UX khó, params khó truyền |

> **Cách đọc bảng này:** so từng dòng phương pháp với nhu cầu của bạn — quan tâm nhất hai cột cuối: "Điểm mạnh" là lý do chọn, "Điểm yếu" là giá phải trả; dòng Module Federation và Native Federation là hai ứng viên chính cho Angular.

## Lỗi thường gặp

- **Quên `singleton` cho `@angular/core`** → hai bản Angular trong bundle, lỗi injector lạ.
- **Version drift không kiểm soát**: shell ở Angular 22, remote ở Angular 19 — negotiate thất bại. Chuẩn hóa phiên bản qua `package.json` chung hoặc version check lúc deploy.
- **remoteEntry.js bị cache** → shell load code cũ. Đặt header `Cache-Control: no-cache` cho file manifest, cache dài hạn cho chunk có hash.
- **Sự kiện điều hướng không đồng bộ**: mỗi remote một Router riêng → cần chiến lược URL/console log chung, tránh double navigation.

> **Tóm gọn 1 câu:** Đa số tai nạn MF đến từ cấu hình share: quên `singleton`, để version drift, hoặc cache cũ — rà bốn lỗi này trước khi nghi ngờ code của mình.

## Checklist

- [ ] Đã cân nhắc Native Federation trước (Angular 22 chuẩn là Native Federation).
- [ ] Mọi package Angular/RxJS đều `singleton: true, strictVersion: true`.
- [ ] Hợp đồng giữa shell và remote được version hóa (npm package hoặc runtime type check).
- [ ] Có orchestrator/version manifest để deploy remote không phá shell.

## Tham khảo

- [Webpack — Module Federation](https://webpack.js.org/concepts/module-federation/)
- [Module Federation 2.0 (@module-federation/enhanced)](https://module-federation.io)
- [angular-architects.io — Module Federation với Angular](https://www.angulararchitects.io)
- [Micro Frontends —martinfowler.com](https://martinfowler.com/articles/micro-frontends.html)
