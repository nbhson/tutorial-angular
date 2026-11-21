# Day 20: Testing — Unit test (Vitest) + E2E (Playwright)

## Muc tieu

- Hieu 2 loai test trong Angular: unit test (TestBed + Vitest) va E2E (Playwright).
- Viet unit test cho component, service, pipe voi `TestBed`.
- Test HttpClient voi `HttpTestingController`.
- Chuyen tu Jasmine/Karma sang Vitest (v21+ mac dinh).
- Viet E2E test voi Playwright: navigate, click, assert.
- So sanh voi React (Vitest + RTL + Playwright).

## Khoi niem coi loi

Mục này nói về bản đồ công cụ test trong Angular: test gì dùng tool gì. Đọc để định vị được mình đang ở tầng nào của "hộp test".

### Testing pyramid trong Angular

Ví von: testing pyramid giống như hệ thống kiểm tra sức khỏe — unit test là đo mạch (nhanh, rẻ, chạy hàng ngày), integration test là chụp X-quang (kiểm tra bộ phận ghép với nhau), E2E là khám tổng quát toàn diện (chậm, tốn, chỉ làm định kỳ).

| Loai | Tool | Chay | Muc dich |
|---|---|---|---|
| Unit | Vitest (v21+ default), Jasmine/Karma (cu) | `ng test` | Test 1 component/service/pipe rieng le |
| Integration | TestBed + HttpClientTestingModule | `ng test` | Test component + HTTP + DI |
| E2E | Playwright | `npx playwright test` | Test luong nguoi dung tren browser that |

> **Cách đọc bảng này:** đọc từ trên xuống theo tầng pyramid — càng lên đầu càng nhanh và rẻ, càng xuống cuối càng sát trải nghiệm thật; cột Chay là lệnh để chạy từng loại.

### Vitest la default tu v21

Tu Angular v21, `ng new` tao project voi Vitest thay cho Karma/Jasmine (Karma da bi deprecate). Cau hinh:

> 📄 **Code ví dụ:** [`examples/01-vitest-la-default-tu-v21.sh`](examples/01-vitest-la-default-tu-v21.sh)

> 📄 **Code ví dụ:** [`examples/02-vitest-la-default-tu-v21.json`](examples/02-vitest-la-default-tu-v21.json)

> **Tóm gọn 1 câu:** Angular chia test thành 3 tầng (unit → integration → E2E) và từ v21 mặc định dùng Vitest thay Karma đã bị deprecate.

## Vi du chi tiet

Mục này là 5 ví dụ theo tầng pyramid: unit test component, test service với HTTP giả lập, test input/output, E2E với Playwright, và test pipe.

### 1. Unit test component co signal

> 📄 **Code ví dụ:** [`examples/03-1-unit-test-component-co-signal.ts`](examples/03-1-unit-test-component-co-signal.ts)

> 📄 **Code ví dụ:** [`examples/04-1-unit-test-component-co-signal.ts`](examples/04-1-unit-test-component-co-signal.ts)

**Zoneless (v20+)**: thay `fixture.detectChanges()` bang `TestBed.tick()` — dong bo hon, khong can `fakeAsync`/`tick` nua.

### 2. Test service voi HttpTestingController

> 📄 **Code ví dụ:** [`examples/05-2-test-service-voi-httptestingcontroller.ts`](examples/05-2-test-service-voi-httptestingcontroller.ts)

### 3. Test component co input + output

Voi component `GreeterComponent` co `name = input.required<string>()` va `greeted = output<string>()`, test nhu sau:

> 📄 **Code ví dụ:** [`examples/06-3-test-component-co-input-output.ts`](examples/06-3-test-component-co-input-output.ts)

### 4. Playwright E2E — test luong nguoi dung

> 📄 **Code ví dụ:** [`examples/07-4-playwright-e2e-test-luong-nguoi-dung.sh`](examples/07-4-playwright-e2e-test-luong-nguoi-dung.sh)

> 📄 **Code ví dụ:** [`examples/08-4-playwright-e2e-test-luong-nguoi-dung.ts`](examples/08-4-playwright-e2e-test-luong-nguoi-dung.ts)

> 📄 **Code ví dụ:** [`examples/09-4-playwright-e2e-test-luong-nguoi-dung.json`](examples/09-4-playwright-e2e-test-luong-nguoi-dung.json)

### 5. Test pipe — khong can TestBed

Pipe la class thuan nen test truc tiep: `new TruncatePipe().transform('hello world', 5)` va assert ket qua, khong can `TestBed`.

## So sanh Angular vs React

| Khai niem | Angular | React |
|---|---|---|
| Unit test runner | Vitest (v21+), Jasmine/Karma (cu) | Vitest / Jest |
| Render trong test | `TestBed.createComponent()` | `render()` (React Testing Library) |
| Query DOM | `nativeElement.querySelector` / `By.css` | `getByRole`, `getByText` (RTL) |
| Mock HTTP | `HttpTestingController` | `msw` (Mock Service Worker) |
| Fake timer | Vitest `vi.useFakeTimers` (hoac `fakeAsync` cu) | Vitest `vi.useFakeTimers` |
| E2E | Playwright | Playwright |
| Zoneless test | `TestBed.tick()` | (khong lien quan) |

> **Cách đọc bảng này:** mỗi dòng là một việc khi viết test (render, query DOM, mock HTTP, fake timer...); so ngang để thấy hầu hết tooling giờ đã giống nhau giữa Angular và React.

> 📄 **Code ví dụ:** [`examples/10-so-sanh-angular-vs-react.tsx`](examples/10-so-sanh-angular-vs-react.tsx)

Giong nhau: ca 2 deu khuyen test theo **hanh vi nguoi dung** (query by role/text) thay vi implementation detail. Khac nhau: Angular TestBed tao full DI context, React test chi render component thuần.

> **Tóm gọn 1 câu:** Test Angular và React giờ giống nhau về triết lý (test hành vi người dùng) — khác ở chỗ TestBed của Angular kèm sẵn cả hệ DI.

## Loi thuong gap

### 1. Test khong phat hien thay doi template

Khi component su dung `OnPush` hoac zoneless, sau khi cap nhat state phai goi `TestBed.tick()` (hoac `fixture.detectChanges()` voi zone) de re-render. Khong goi -> DOM cu va assert sai.

### 2. Quen `provideHttpClientTesting()`

Test component/service goi HttpClient ma chi `provideHttpClient()` thi request that se di ra (khoi fail). Luon them `provideHttpClientTesting()` va `HttpTestingController`.

### 3. `httpMock.verify()` khong goi

Neu test con request pending chua flush, test sau co the bi loi kieu la. Luon `afterEach(() => httpMock.verify())`.

### 4. E2E test phu thuoc thoi gian

Dung `await expect(...)` (Playwright auto-wait) thay vi `page.waitForTimeout(3000)` — test nhanh hon va on dinh hon.

### 5. Quen chay E2E voi server that

Playwright config nen khai bao `webServer` de tu khoi dong dev server. Neu khong, test bi loi `ECONNREFUSED`.

> **Tóm gọn 1 câu:** Đa số test hỏng oan uổng đều do "đồng bộ": quên tick lại change detection, quên mock HTTP, hay để test phụ thuộc thời gian thật.

## Best practices

1. **Unit test la nen tang**: moi component/service/pipe nen co unit test, chay nhanh.
2. **Test theo behavior**: assert tren role/text nguoi dung thay vi implementation chi tiet.
3. **Zoneless**: dung `TestBed.tick()` thay `fixture.detectChanges()` trong project v20+.
4. **E2E chi giu cac luong chinh** (login, checkout, CRUD chinh) — khong viet E2E cho moi chi tiet, vi cham va de vo.
5. **CI**: chay `ng test` + `npx playwright test` trong CI cho moi PR; chay Chromium + 1 mobile viewport la du cho da truong hop.

> **Tóm gọn 1 câu:** Nền tảng là unit test chạy nhanh theo hành vi người dùng, E2E chỉ giữ vài luồng chính, và cả hai phải chạy trong CI cho mỗi PR.

## Bai tap

1. **Bai 1**: Viet unit test cho `CounterComponent` (Day 14): kiem tra init, increment, double computed.

2. **Bai 2**: Viet unit test cho `UserService` (Day 11) voi `HttpTestingController`: GET list, GET detail, POST, DELETE, va error 500.

3. **Bai 3**: Viet E2E Playwright cho todo app: them todo, danh dau done, xoa todo. Veri flow giua 2 page.

4. **Bai 4**: Migrate 1 Jasmine spec cu (neu co) sang Vitest: doi `describe/it/expect` (tu `@angular/core/testing` sang import tu `vitest`), doi `fakeAsync/tick` thanh `TestBed.tick()`.

## Reference

- [Testing — Angular.dev](https://angular.dev/guide/testing)
- [Unit test components](https://angular.dev/guide/testing/components)
- [Testing HTTP](https://angular.dev/guide/http/testing)
- [Vitest default (blog v21)](https://blog.angular.dev)
- [Playwright docs](https://playwright.dev)
- [Zoneless testing](https://angular.dev/guide/experimental/zoneless)
