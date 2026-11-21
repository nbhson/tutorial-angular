# Unit Test với Vitest (thay thế Jest/Karma)

> Nguồn: https://angular.dev/guide/testing — https://angular.dev/cli/test — blog.angular.dev "Angular v21: Vitest by default"

## Vitest là runner mặc định

Mục này nói về "cỗ máy chạy test" mới của Angular. Đọc để hiểu vì sao cả hệ sinh thái chuyển sang Vitest — và bạn cũng nên vậy.

Từ **Angular v21**, **Vitest** là test runner **mặc định** cho project mới (`ng new`) — thay thế Karma/Jasmine (deprecated từ v20, xoá hoàn toàn ở v21+). Ví von: Karma thời chạy test bằng browser thật giống khởi động cả xe buýt để đi mua báo; Vitest chạy trên Node, nhẹ như xe đạp — phóng đi ngay lập tức. Lý do:

- Chạy trên **Node + Vite**, không cần browser thật (Chromedriver, headless Chrome) → khởi động gần như tức thì.
- Watch mode và HMR nhanh hơn nhiều lần so với Karma.
- API tương tự Jest (`describe`, `it`, `expect`) — code test cũ chuyển sang gần như không đổi.
- Hỗ trợ **zoneless testing** (bắt buộc với app zoneless từ v21+).

> Thứ tự sử dụng: **Vitest (mặc định v21+)** → Jest (tùy chọn v21) → Karma (đã xoá khỏi v21).

> **Tóm gọn 1 câu:** Vitest là runner mặc định từ v21: chạy trên Node nên nhanh tức thì, API giống Jest nên test cũ chuyển gần như không đổi.

## Project mới (Angular v22)

Mục này nói về bộ test có sẵn khi khởi tạo project mới. Đọc để biết Angular 22 đã cấu hình sẵn gì cho bạn.

> 📄 **Code ví dụ:** [`examples/01-project-moi-angular-v22.sh`](examples/01-project-moi-angular-v22.sh)

> 📄 **Code ví dụ:** [`examples/02-project-moi-angular-v22.json`](examples/02-project-moi-angular-v22.json)

## Ví dụ test cơ bản

> 📄 **Code ví dụ:** [`examples/03-vi-du-test-co-ban.ts`](examples/03-vi-du-test-co-ban.ts)

## Matchers (giữ nguyên từ Jest/Jasmine)

> 📄 **Code ví dụ:** [`examples/04-matchers-giu-nguyen-tu-jest-jasmine.ts`](examples/04-matchers-giu-nguyen-tu-jest-jasmine.ts)

## Async testing

> 📄 **Code ví dụ:** [`examples/05-async-testing.ts`](examples/05-async-testing.ts)

## Test component với signals (Angular 22)

> 📄 **Code ví dụ:** [`examples/06-test-component-voi-signals-angular-22.ts`](examples/06-test-component-voi-signals-angular-22.ts)

> Với zoneless testing, `fixture.detectChanges()` trở thành không bắt buộc — Angular tự kích hoạt CD qua signal. `await fixture.whenStable()` là cách đợi async renderer hoàn tất.

## TestBed — DI và mock

> 📄 **Code ví dụ:** [`examples/07-testbed-di-va-mock.ts`](examples/07-testbed-di-va-mock.ts)

## So sánh Karma / Jest / Vitest

| | Karma (≤ v20) | Jest (tùy chọn) | **Vitest (mặc định v21+)** |
|---|---|---|---|
| Environment | Browser thật | jsdom (Node) | Node hoặc browser |
| Tốc độ khởi động | Chậm (10–30s) | Trung bình | Rất nhanh (<1s) |
| HMR cho test | ❌ | ❌ | ✅ |
| Cấu hình | karma.conf.js + test.ts | jest.config.ts | Tích hợp sẵn CLI |
| Coverage | Phải cấu hình | `--coverage` | `ng test --coverage` |
| Snapshot | Không | ✅ | ✅ |

> **Cách đọc bảng này:** so ngang từng dòng giữa ba runner; cột **Vitest** là đích đến — lưu ý hai dòng "Tốc độ khởi động" và "HMR cho test" là lý do chính khiến Karma bị loại khỏi Angular v21.

## Di chuyển từ Jest sang Vitest

> 📄 **Code ví dụ:** [`examples/08-di-chuyen-tu-jest-sang-vitest.sh`](examples/08-di-chuyen-tu-jest-sang-vitest.sh)

Xoá config Jest cũ (`jest.config.ts`, `setup-jest.ts`), Vitest dùng `vite.config`/`angular.json` — không cần file config riêng cho case chuẩn.

> 📄 **Code ví dụ:** [`examples/09-di-chuyen-tu-jest-sang-vitest.sh`](examples/09-di-chuyen-tu-jest-sang-vitest.sh)

> **Tóm gọn 1 câu:** Chuyển từ Jest sang Vitest gần như chỉ là đổi import và xoá config cũ — API test giữ nguyên.

## Debug một test cụ thể

Mục này nói về cách soi một test đang đỏ. Đọc để có vài "kính lúp" hữu dụng khi test failure không rõ nguyên nhân.

> 📄 **Code ví dụ:** [`examples/10-debug-mot-test-cu-the.sh`](examples/10-debug-mot-test-cu-the.sh)

## Lỗi thường gặp

- **`Zone is required`** — app bật zoneless nhưng test file thiếu `provideZonelessChangeDetection()`.
- **"document is not defined"** — cần bật môi trường jsdom/happy-dom trong Vitest config (schematic đã cấu hình, chỉ cần biết khi tự viết).
- **Test service qua HttpClient không chạy** — thiếu `provideHttpClientTesting()` trong providers.
- **Timeout khi test async** — dùng `await fixture.whenStable()` thay vì chỉ `fixture.detectChanges()`.

> **Tóm gọn 1 câu:** Lỗi test mới thường xoay quanh zoneless và thiếu provider — rà `provideZonelessChangeDetection()`, `provideHttpClientTesting()` và `whenStable()` trước khi lo lắng.

## Checklist

- [ ] Đang dùng Vitest (không còn Karma/Jasmine).
- [ ] File test đặt cạnh source (`*.spec.ts`).
- [ ] Đã bật `provideZonelessChangeDetection()` trong TestBed cho app zoneless.
- [ ] Coverage bật với `ng test --coverage`.

## Tham khảo

- [angular.dev — Testing](https://angular.dev/guide/testing)
- [Vitest — vitest.dev](https://vitest.dev)
- [Bài 10 — Vitest mặc định từ Angular 21](../../4_angular-new-feature/8_angular-21/10_vitest-default/README.md)
