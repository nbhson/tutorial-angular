# Native Federation — Cách tiếp cận hiện tại cho Angular 22

> Nguồn: https://native-federation.com — https://angular.dev/tools/cli/build-system-migration — blog.angular.dev "Micro Frontends with Angular and Native Federation"

## Tại sao cần Native Federation?

Mục này nói về lý do Module Federation "hết đường đi" trên Angular hiện đại và ai đến thay. Đọc để hiểu bức tranh trước khi bắt tay cài đặt.

Từ Angular 17, CLI dùng **esbuild-based ApplicationBuilder** thay webpack — build nhanh hơn nhiều, nhưng cũng đồng nghĩa **Module Federation (webpack) không còn cách chạy trực tiếp**. Native Federation của Manfred Steyer (@angular-architects) giải quyết vấn đề này — ví von: webpack bỏ đi như tàu hỏa giàn hoá bị dừng, Native Federation là chuyến xe chạy đúng đường ray mới (esbuild) nhưng giữ nguyên toa và lịch trình cũ.

> **Cùng mental model của Module Federation (host, remote, shared dependencies) nhưng cài đặt bằng chuẩn web: ES Modules + Import Maps** — không phụ thuộc bundler nào.

Ưu điểm cốt lõi:

- **Tách khỏi bundler**: không dính webpack, theo kịp mọi cải tiến của Angular CLI (esbuild, SSR, hydration).
- **Web standards**: import maps + dynamic import — browser runtime hiểu bản chất, không cần "runtime giấu kỹ thuật".
- **SSR & Incremental Hydration** được hỗ trợ chính thức (từ v18 của adapter), i18n từ v19.
- **API tương đồng**: schematics gần như giống Module Federation plugin — chuyển đổi chủ yếu là đổi import path.

Phiên bản tương ứng (đã xác minh trên npm, 10/2026):

| Angular | Adapter |
|---|---|
| 22.x | `@angular-architects/native-federation` (v4, package gốc quay lại) |
| 20–21 | `@angular-architects/native-federation-v4` (bridge package) |
| ≤ 19 | `@angular-architects/module-federation` (v3, webpack) |

> **Cách đọc bảng này:** tra theo phiên bản Angular bạn đang dùng ở cột trái, cột phải là tên adapter cần cài — lưu ý Angular 22 dùng lại package gốc (không có đuôi `-v4`).

> Từ Angular 22, adapter v4 quay lại tên gốc — **bỏ `-v4`** khi nâng cấp: `ng update @angular-architects/native-federation`.

> **Tóm gọn 1 câu:** Native Federation giữ nguyên mental model của Module Federation nhưng cài bằng chuẩn web (ESM + import maps), theo kịp mọi thứ Angular CLI làm với esbuild.

## Cài đặt và scaffold

Mục này nói về các bước dựng một workspace Native Federation. Đọc để biết schematic `init` tự làm giúp bạn những gì — biết rồi mới kiểm soát được nó.

> 📄 **Code ví dụ:** [`examples/01-cai-at-va-scaffold.sh`](examples/01-cai-at-va-scaffold.sh)

Schematic `init` tự động:

- Thêm `es-module-shims` vào polyfills (hỗ trợ import maps cho browser cũ).
- Sinh `federation.config.mjs` và `tsconfig.federation.json`.
- Đổi `build`/`serve` trong `angular.json` sang builder `@angular-architects/native-federation:build` — builder này **ủy quyền cho** `@angular/build:application`, bạn giữ nguyên mọi tối ưu của CLI.
- Tách `main.ts` thành bootstrap federation + `bootstrap.ts` (Angular app thật).

> 📄 **Code ví dụ:** [`examples/02-cai-at-va-scaffold.js`](examples/02-cai-at-va-scaffold.js)

> 📄 **Code ví dụ:** [`examples/03-cai-at-va-scaffold.js`](examples/03-cai-at-va-scaffold.js)

> 📄 **Code ví dụ:** [`examples/04-cai-at-va-scaffold.ts`](examples/04-cai-at-va-scaffold.ts)

> **Tóm gọn 1 câu:** Một lệnh `init` là schematic lo từ polyfill, config federation đến tách bootstrap — bạn gần như chỉ việc gõ và chạy.

## Load remote component/route vào host

Mục này nói về cách host "mời" remote vào. Đọc để hiểu cơ chế bên dưới — khác biệt chính so với webpack MF nằm ở đây.

> 📄 **Code ví dụ:** [`examples/05-load-remote-component-route-vao-host.ts`](examples/05-load-remote-component-route-vao-host.ts)

> Khác webpack MF (`remoteEntry.js`), Native Federation expose **`remoteEntry.json`** — một manifest mô tả ES modules và import maps. Orchestrator đọc manifest, negotiate phiên bản shared dependency, rồi **chèn import map vào trang** và load remote bằng native `import()`.

## Orchestrator runtime (v4, hiện tại)

Mục này nói về "người điều phối" phía runtime của adapter v4. Đọc để hiểu nó negotiation phiên bản và tối ưu build thế nào — đây là điểm mới lớn nhất của v4.

Từ v4, runtime được tách thành `@softarc/native-federation-orchestrator` (4.8.x):

- **Một build mỗi package** — Orchestrator 4.8 bỏ "stitching", mỗi shared lib build một lần rồi tái sử dụng, giảm thời gian build đáng kể.
- **Version negotiation semver-aware**: nếu host và remote cần hai major khác nhau, runtime tải **cả hai phiên bản** thay vì nổ — bạn chọn chấp nhận hai bản hoặc ép chuẩn hóa.
- Endpoint điều khiển: host gọi `initFederation(manifest)`, remote được mount như ES module thường.

> **Tóm gọn 1 câu:** Orchestrator v4 đọc manifest, thương lượng phiên bản shared dependency (chịu được cả hai major) và load remote như ES module thường — mỗi lib chỉ build một lần.

## Angular 22 specifics

Mục này nói về phần "khớp nối" giữa Native Federation và Angular 22. Đọc để biết những gì mới của v22 (zoneless, SSR, i18n) chơi ngon với federation.

- App mới (`ng new`) từ v22 là **standalone + zoneless mặc định** — Native Federation hỗ trợ cả hai; remotes zoneless chạy tốt trong host zoneless.
- **SSR**: hỗ trợ đầy đủ; thiết lập SSR cho host và từng remote, adapter xử lý hydration xuyên federation.
- **I18N**: `shareAngularLocales` trong config để share locale packs.

> 📄 **Code ví dụ:** [`examples/06-angular-22-specifics.ts`](examples/06-angular-22-specifics.ts)

## Ví dụ chạy thử (2 terminal)

> 📄 **Code ví dụ:** [`examples/07-vi-du-chay-thu-2-terminal.sh`](examples/07-vi-du-chay-thu-2-terminal.sh)

## Deploy trong production

- Mỗi app deploy riêng (CDN, container, Netlify...); chỉ cần host biết **URL của `remoteEntry.json`** — có thể đưa vào file manifest riêng để đổi không cần build lại shell:

> 📄 **Code ví dụ:** [`examples/08-deploy-trong-production.ts`](examples/08-deploy-trong-production.ts)

- Shared dependency: chỉ bundle một lần (host giữ), remote không đóng gói Angular → bundle remote nhẹ đi đáng kể so với mỗi app tự bundle.
- CDN cache: cache dài hạn cho chunk có hash; `remoteEntry.json` + manifest đặt `no-cache`.

> **Tóm gọn 1 câu:** Deploy mỗi app một nơi, host chỉ cần biết URL `remoteEntry.json` — đổi URL không phải build lại, nhờ remote không đóng gói Angular nên bundle nhẹ hẳn.

## So sánh nhanh với Module Federation (webpack)

| Tiêu chí | Native Federation v4 | Module Federation (webpack) |
|---|---|---|
| Build tool | esbuild (chuẩn Angular 22) | webpack/rspack |
| Chuẩn runtime | ES Modules + Import Maps | Custom JS runtime |
| SSR / hydration | ✅ | ❌ (cần cách khác) |
| Package ngang Angular | 22.x | n/a |
| Tương thích Angular 22 | ✅ | Chỉ qua rspack/MF 2.0 |

> **Cách đọc bảng này:** cột Tiêu chí là các mặt so sánh; đọc ngang từng dòng để thấy Native Federation thắng ở mọi tiêu chí liên quan Angular 22, riêng cột Build tool là lý do MF (webpack) còn tồn tại.

## Lỗi thường gặp

Mục này liệt kê những vấp váp lúc mới làm Native Federation. Đọc để đỡ mất một buổi chiều debug lỗi tương tự.

- **Dùng `-v4` trên Angular 22** → vẫn chạy được nhưng đây là package bridge; chuẩn là package gốc `@angular-architects/native-federation` 22.x.
- **Quên khởi động remote trước host** trong dev → host không load được manifest (tinh chỉnh `ng serve` port khớp manifest).
- **Share quá tay**: chỉ `shareAll` khi demo; production nên `share` theo từng package để tránh bundle phình.
- **Thư viện CommonJS cũ** không tương thích chia sẻ — cần polyfill/adapter hoặc không share.

> **Tóm gọn 1 câu:** Những vấp thường gặp đều quanh "đúng package, đúng thứ tự": dùng adapter khớp Angular 22, bật remote trước host, và share có chọn lọc thay vì `shareAll` tràn lan.

## Checklist

- [ ] Adapter cùng major với Angular CLI (22.x cho Angular 22).
- [ ] `remoteEntry.json` + federation manifest được deploy và không cache.
- [ ] Version registry để nâng cấp remote độc lập.
- [ ] SSR được kiểm thử nếu host bật SSR.

## Tham khảo

- [Native Federation — docs chính thức](https://native-federation.com)
- [Angular Adapter v4](https://native-federation.com/docs/v4/angular-adapter/)
- [Tutorial — Angular 22 + Native Federation](https://native-federation.com/docs/v4/tutorial/)
- [blog.angular.dev — Micro Frontends with Angular](https://blog.angular.dev/micro-frontends-with-angular-and-native-federation-7623cfc5f413)
