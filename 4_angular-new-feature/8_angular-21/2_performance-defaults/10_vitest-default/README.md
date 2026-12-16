# 10. Vitest là Default Test Runner (Angular 21)

## Mục này về cái gì?

Mục này chốt: từ v21, `ng new` sinh project **dùng Vitest** thay cặp Jasmine+Karma — và Vitest được tuyên bố **stable, production-ready**. Ví von: Jasmine/Karma như dàn máy chiếu phim — phải có phòng (browser) mới chạy được; Vitest như màn hình gắn sẵn trong máy — test chạy thẳng trên Node.js, muốn browser thì cắm thêm tùy chọn.

Bằng chứng đã kiểm trong changelog `angular-cli` v21.0.0:

- feat **"configure Vitest for new projects and allow runner choice"** (2ffc527b1) — app mới mặc định Vitest, vẫn chọn được runner khác khi `ng new`
- builder chính thức **`@angular/build:unit-test`** (có trong workspace-schema v21) — builder hợp nhất cho unit test
- schematic migrate chính thức tên **`refactor-jasmine-vitest`** trong `@schematics/angular` (collection.json 21.0.0)

> **Tóm gọn 1 câu:** V21 đổi mặc định test stack sang Vitest (stable) — Jasmine/Karma không bị gỡ, chỉ nhường ghế "default"; project cũ có schematic `refactor-jasmine-vitest` để chuyển.

## Vấn đề giải quyết

Mục này nói vì sao Angular rời Jasmine/Karma — và file demo mở đầu đã tóm đúng tinh thần.

- ≤ v20: `ng new my-app` sinh ra Jasmine + Karma — chậm khi project lớn, kèm Karma browser dependency.

> 📄 **Code ví dụ:** [`examples/01-jasmine-karma-truoc.sh`](examples/01-jasmine-karma-truoc.sh)

Bài toán của Karma/Jasmine trong 2025:

| Điểm đau | Chi tiết |
|---|---|
| Browser dependency | Karma luôn cần browser thật (ChromeHeadless) — CI phải cài browser, khởi động chậm |
| Tốc độ | Project lớn: hàng nghìn spec → hàng chục giây tới phút cho vòng feedback |
| Karma đã bị chính project của nó deprecated (2023) | Angular từng cân nhắc Jest, Web Test Runner trước khi chốt Vitest |
| ESM | Karma/Karma-webpack-style pipeline vật lộn với ESM-native; Vitest sinh ra đã ESM |

Vitest giải cả bốn:

- v21: `ng new my-app` sinh ra Vitest — blazing fast, không cần browser dependency, ESM-native, hoạt động tốt với Node.js.

> 📄 **Code ví dụ:** [`examples/02-vitest-sau.sh`](examples/02-vitest-sau.sh)

Kèm điểm cộng "một nhà với Vite": watch mode, UI dashboard, coverage (v8), snapshot test, và browser mode khi thật sự cần test rendering thật.

> **Tóm gọn 1 câu:** Angular đổi runner vì Karma đã hết được bảo trì và nặng nề; Vitest nhanh hơn, nhẹ hơn (không bắt buộc browser), hợp thời ESM — và API tương thích gần như nguyên xi thói quen Jasmine.

## Cú pháp

Mục này trình bày đúng cấu hình demo folder: project mới, config builder, file spec.

### Project mới — mặc định sẵn, không thêm gì

- Chỉ `ng new my-app` là đủ — Vitest đã là default; `ng test` chạy Vitest với jsdom mặc định, không thêm cấu hình gì.

> 📄 **Code ví dụ:** [`examples/03-project-moi-angular-21.sh`](examples/03-project-moi-angular-21.sh)

### angular.json — target test dùng builder hợp nhất

- Target `test` gọi builder hợp nhất `@angular/build:unit-test` với `runner: "vitest"`, `runnerConfig` trỏ `vitest.config.ts`, `tsConfig` trỏ `tsconfig.spec.json`.

> 📄 **Code ví dụ:** [`examples/06-vitest-config-angular-builder-chinh-thuc.json`](examples/06-vitest-config-angular-builder-chinh-thuc.json) (minh họa)
> 📄 **Code ví dụ:** [`examples/11-angular-json-target-test-hoan-chinh.json`](examples/11-angular-json-target-test-hoan-chinh.json) (bản target `test` đúng như app thật)

### vitest.config.ts — tối giản

- `runnerConfig` tối giản ba khóa: `globals: true` (describe/it/expect toàn cục — đỡ import), `environment: 'jsdom'` (DOM cho TestBed), `include: ['src/**/*.spec.ts']`.

> 📄 **Code ví dụ:** [`examples/07-vitest-config-angular-builder-chinh-thuc.ts`](examples/07-vitest-config-angular-builder-chinh-thuc.ts)

### File spec — không đổi thói quen

> 📄 **Code ví dụ:** [`examples/05-test-file-voi-vitest.ts`](examples/05-test-file-voi-vitest.ts)

- Spec `user.service.spec.ts` test service gọi HTTP: `TestBed.configureTestingModule` với `provideHttpClient()` + `provideHttpClientTesting()`, `httpMock.expectOne('/api/users')` rồi `req.flush(mockUsers)`; `afterEach(() => httpMock.verify())`. File example còn dài hơn README cũ: kèm cả case `should create user` (POST `/api/users`).

`describe/it/expect/beforeEach` + `TestBed` giữ nguyên — đó là lý do migration chạy được bằng codemod.

> **Tóm gọn 1 câu:** Ba mảnh: builder `@angular/build:unit-test` trong angular.json, `vitest.config.ts` khai jsdom+globals, và spec file viết y hestyle Jasmine bạn quen.

## Cách hoạt động chi tiết

Mục này mô tả đường chạy của `ng test` và quy trình migrate project cũ từng bước.

### Luồng `ng test` trên app v21

- Năm bước: CLI đọc angular.json → builder `@angular/build:unit-test`; Vitest khởi động trên Node.js (không spawn browser với jsdom); mỗi spec được chuẩn bị jsdom + TestBed tự wire; các file chạy song song, incremental theo watch cache của Vite; kết quả/coverage về terminal (`--ui` mở dashboard, coverage v8).

> 📄 **Sơ đồ:** [`examples/12-luong-ng-test-tren-app-v21.txt`](examples/12-luong-ng-test-tren-app-v21.txt)

### Quy trình migrate Jasmine/Karma → Vitest (schematic chính thức)

**Bước 1 — chạy schematic:**

- Lệnh duy nhất cần gõ: `ng generate @schematics/angular:refactor-jasmine-vitest`.

> 📄 **Code ví dụ:** [`examples/08-buoc-1-chay-schematic-chinh-thuc.sh`](examples/08-buoc-1-chay-schematic-chinh-thuc.sh)
> 📄 **Code ví dụ:** [`examples/04-migration-tu-jasmine-karma.sh`](examples/04-migration-tu-jasmine-karma.sh)

Tên này ĐÃ được xác minh trực tiếp trong `collection.json` của `@schematics/angular@21.0.0`. Đính chính nhỏ cho comment trong file demo: "alias `karma-to-vitest`" **không tồn tại** trong collection 21.0.0 (tên cũ trong changelog là mô tả "jasmine-to-vitest schematic", còn key thật là `refactor-jasmine-vitest`) — đừng gõ theo comment demo.

**Bước 2 — schematic rewrite spec files:** hàng loạt transform có sẵn trong 21.0.0: matcher (`.toBe` giữ, các alias Jasmine → Vitest), **spy API** (`jasmine.createSpy` → `vi.spyOn`...), type annotations Jasmine, thêm imports, giữ comment/blank line.

**Bước 3 — cập nhật scripts:**

- `package.json`: script `test` → `vitest`, thêm `test:coverage` → `vitest run --coverage`.

> 📄 **Code ví dụ:** [`examples/09-buoc-3-cap-nhat-package-json-scripts.json`](examples/09-buoc-3-cap-nhat-package-json-scripts.json)

(trong app Angular thì `ng test` qua builder mới là đường chính; script trực tiếp tiện cho CI tùy chọn)

**Bước 4 — dọn Karma:**

- Việc tay: xóa `karma.conf.js`.

> 📄 **Code ví dụ:** [`examples/10-buoc-4-xoa-karma-config.sh`](examples/10-buoc-4-xoa-karma-config.sh)

`ng update @angular/core@21 @angular/cli@21` còn có migration **`remove-default-karma-config`** tự dọn config Karma mặc định — nhiều project không phải tới bước rm tay này.

### Bẫy zoneless trong spec (giao điểm folder 2)

- Kịch bản: app zoneless cần `await fixture.whenStable()` trước assert; CLI tự thêm khi scaffold spec cho app zoneless (fix #9dab5780a), nhưng khi migrate project cũ sang Vitest phải thêm tay chỗ còn thiếu.

> 📄 **Sơ đồ:** [`examples/13-bay-zoneless-trong-spec.txt`](examples/13-bay-zoneless-trong-spec.txt)

> **Tóm gọn 1 câu:** Migration là 4 nhịp — schematic rewrite mã, script/`ng test` trỏ Vitest, xóa Karma (hoặc để migration dọn), rồi test lại với `whenStable` nếu app zoneless.

## So sánh Jasmine+Karma vs Vitest

| Tiêu chí | Jasmine + Karma (≤v20 default) | Vitest (v21 default) |
|---|---|---|
| Chạy ở đâu | Browser thật (ChromeHeadless...) | Node.js + jsdom (browser mode tùy chọn) |
| CI cần cài browser | Có | Không (default) |
| Tốc độ vòng feedback | Chậm hơn rõ ở repo lớn | Nhanh — Vite transform + multi-thread |
| Cú pháp test | `describe/it/expect` | Gần như y nguyên + `expect` chain của Vitest |
| Spies | `jasmine.createSpy`, `spyOn` | `vi.fn()`, `vi.spyOn` (schematic đổi giúp) |
| Fake timers | `fakeAsync/tick` (Angular) | `vi.useFakeTimers` + vẫn dùng được `fakeAsync` |
| Coverage | karma-coverage | builtin v8/istanbul |
| Trạng thái dự án nguồn | **Karma deprecated (2023)** | Active, cùng hệ Vite |
| angular.dev docs link | — | Guide "Migrating from Karma to Vitest" |

> **Cách đọc bảng này:** hàng cuối của mỗi cột giải thích tính tất yếu — một bên dự án gốc đã khai tử, một bên đang lớn; Angular chọn tương lai, nhưng giữ quá khứ chạy được.

> **Tóm gọn 1 câu:** Vitest thắng ở CI nhẹ + nhanh; được cái Jasmine-like nên codemod migrate một phát ăn ngay — đổi lớn nhất nằm ở spies và timers, đúng phần schematic lo.

## Khi nào dùng gì?

**App mới:** mặc định Vitest, khỏi nghĩ. Muốn giữ Jasmine/Karma khi `ng new` thì chọn runner lúc scaffold (CLI cho phép — feat "allow runner choice"), nhưng hãy biết Karma là đường cụt.

**App cũ cân nhắc migrate khi:**

- CI nghẹn vì ChromeHeadless / test suite > vài nghìn spec
- Team đã dùng Vitest/Vite ở repo khác
- Bạn cần watch mode nhanh khi dev

**Giữ Jasmine/Karma khi:**

- Plugin/report custom chỉ chạy trên Karma
- Custom matcher Jasmine nặng chưa muốn chuyển (schematic không dịch hết mọi thứ)
- Project sắp đóng băng — runner cũ vẫn được Angular **hỗ trợ đầy đủ**, không có deadline gỡ

> **Tóm gọn 1 câu:** Runner mặc định mới là "gợi ý mạnh có kèm dao migrate", không phải tối hậu thư — di cư khi đau, ở lại khi chưa vội.

## Lưu ý khi dùng (pitfalls + version note)

1. **Version note:** Vitest-support-stable + default vào CLI v21.0.0 (release Angular 19/11/2025); builder `@angular/build:unit-test` cũng stable ở mốc này (workspace-schema 21.0.0 chứa cả hai builder unit-test lẫn karma cũ).
2. **Link docs từng sai trong folder này:** địa chỉ `angular.dev/reference/migrations/vitest-migration` **không tồn tại** (SPA trả về trang chủ) — guide chính thức là [Migrating from Karma to Vitest](https://angular.dev/guide/testing/migrating-to-vitest).
3. **Schematic không thần thánh:** matcher/spy transform bao phủ phần lớn, nhưng custom `jasmine.*` API lạ sẽ sót — bắt buộc chạy `ng test` full + review diff.
4. **jsdom ≠ browser thật:** rendering/scroll/layout edge cases có thể khác; cần thì bật Vitest browser mode (CLI có option `browserViewport` cho vitest browser tests — đã kiểm trong changelog).
5. **`provideHttpClientTesting()` trong spec vẫn bắt buộc** khi test service gọi HTTP (xem examples/05) — việc HttpClient provide mặc định ở app (folder 5) KHÔNG lan sang TestBed.
6. **Zoneless apps nhớ `whenStable`:** spec cũ viết theo quán lệ zone có thể flaky — CLI tự chèn khi scaffold, khi migrate tay thì tự thêm.

> **Tóm gọn 1 câu:** Migrate xong phải: chạy full suite, lint diff spy/timers, cân nhắc browser mode cho UI khó, và kiểm spec HTTP còn `provideHttpClientTesting()` — rồi mới merge.

## Reference

- [Migrating from Karma to Vitest — angular.dev](https://angular.dev/guide/testing/migrating-to-vitest)
- [CLI changelog 21.0.0 — angular/angular-cli](https://github.com/angular/angular-cli/releases/tag/21.0.0)
- [Schematic `refactor-jasmine-vitest` — collection.json 21.0.0](https://github.com/angular/angular-cli/blob/21.0.0/packages/schematics/angular/collection.json)
- [Announcing Angular v21 — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Release notes 21.0.0 — GitHub](https://github.com/angular/angular/releases/tag/21.0.0)
- [Angular 21 – what's new — angular.love](https://angular.love/angular-21-whats-new)
- [Unit test builder — @angular/build](https://angular.dev/tools/cli/build)
