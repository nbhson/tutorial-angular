# Day 12: Module — NgModule vs Standalone

## Muc tieu

- Hieu NgModule la gi va tai sao Angular chuyen sang standalone components.
- Doc hieu `@NgModule` co dien: `declarations`, `imports`, `providers`, `exports`, `bootstrap`.
- Xay dung app voi standalone components (v17+ mac dinh, khong can NgModule).
- Cau hinh `app.config.ts` voi `provideRouter`, `provideHttpClient`.
- Biet cach migrate NgModule -> standalone.
- So sanh voi React (khong co khai niem module tuyet doi, chi import/export JS).

## Khoi niem coi loi

Mục này nói về hai "thế giới" tổ chức code trong Angular: thế giới NgModule cũ và thế giới standalone hiện tại. Đọc để hiểu vì sao app mới không còn `app.module.ts`.

### NgModule la gi?

`NgModule` (`@NgModule`) la co che to chuc code tu Angular 2 den v14. Moi NgModule la mot "container" khai bao. Ví von: NgModule giống như một "hộp khai báo hải quan" — bên trong có gì (declarations), cho phép gì vào (imports), khai gì riêng tư (providers), cho ai mượn gì (exports), và cửa chính mở từ đâu (bootstrap).

- `declarations`: cac component/directive/pipe thuoc module nay.
- `imports`: cac module khac (hoac standalone components tu v14) ma template can dung.
- `providers`: cac service chi scope cho module nay.
- `exports`: nhung gi trong `declarations` duoc cho phep module khac dung.
- `bootstrap`: component root (chi co o AppModule).

> 📄 **Code ví dụ:** [`examples/01-ngmodule-la-gi.ts`](examples/01-ngmodule-la-gi.ts)

> **Tóm gọn 1 câu:** NgModule là "hộp khai báo" gom component, import, provider lại một chỗ — cách tổ chức chuẩn của Angular từ 2 đến v14.

### Standalone components — cach hien dai

Tu v14 (preview) va v17 (mac dinh), moi component tao boi CLI la standalone. Standalone component tu khai bao dependencies cua minh trong `imports`, khong can NgModule trung gian. Ví von: nếu NgModule là chung cư có ban quản lý đứng ra khai báo hộ, thì standalone component là nhà riêng — mỗi nhà tự lo giấy tờ của mình, khỏi cần trung gian.

> 📄 **Code ví dụ:** [`examples/02-standalone-components-cach-hien-dai.ts`](examples/02-standalone-components-cach-hien-dai.ts)

> 📄 **Code ví dụ:** [`examples/03-standalone-components-cach-hien-dai.ts`](examples/03-standalone-components-cach-hien-dai.ts)

> **Tóm gọn 1 câu:** Từ v17 mọi component mới đều standalone — tự khai báo `imports` của mình, không cần ban quản lý NgModule nữa.

## Vi du chi tiet

Mục này đi qua 5 ví dụ: đối chiếu NgModule ↔ standalone, lazy loading hai thế giới, provider scope, quy trình migrate bằng schematic, và những trường hợp vẫn còn cần NgModule.

### 1. Doi chieu NgModule <-> standalone

Giao dien NgModule kinh dien:

> 📄 **Code ví dụ:** [`examples/04-1-doi-chieu-ngmodule-standalone.ts`](examples/04-1-doi-chieu-ngmodule-standalone.ts)

Tuong duong standalone: moi item tu import nhung gi no can.

> 📄 **Code ví dụ:** [`examples/05-1-doi-chieu-ngmodule-standalone.ts`](examples/05-1-doi-chieu-ngmodule-standalone.ts)

Nhu vay, thay vi mot "SharedModule" lon, ban co tap cac standalone piece va import chinh xac cai nao can.

### 2. Lazy loading trong 2 the gioi

> 📄 **Code ví dụ:** [`examples/06-2-lazy-loading-trong-2-the-gioi.ts`](examples/06-2-lazy-loading-trong-2-the-gioi.ts)

> 📄 **Code ví dụ:** [`examples/07-2-lazy-loading-trong-2-the-gioi.ts`](examples/07-2-lazy-loading-trong-2-the-gioi.ts)

### 3. Providers va InjectionScope

Trong the gioi NgModule, `providers` tren module tao instance rieng cho lazy module. Trong the gioi standalone, cung co che voi `provideRouter(...)` trong `loadChildren` route:

> 📄 **Code ví dụ:** [`examples/08-3-providers-va-injectionscope.ts`](examples/08-3-providers-va-injectionscope.ts)

### 4. Migrate NgModule -> standalone

Angular CLI co schematic ho tro:

> 📄 **Code ví dụ:** [`examples/09-4-migrate-ngmodule-standalone.sh`](examples/09-4-migrate-ngmodule-standalone.sh)

Quy trinh dien hinh:

1. Chay schematic lan 1 -> components thanh `standalone: true`, NgModule imports duoc chuyen vao tung component.
2. Chay lan 2 -> xoa NgModule khong con dung.
3. Chay lan 3 -> `main.ts` dung `bootstrapApplication(AppComponent, appConfig)`.
4. Chay test + build de verify.

> 📄 **Code ví dụ:** [`examples/10-4-migrate-ngmodule-standalone.ts`](examples/10-4-migrate-ngmodule-standalone.ts)

### 5. Khi nao van con can NgModule?

- Project cu chua migrate (rat nhieu codebase san co).
- Mot so API legacy nhu `entryComponents` (da loai bo) hoac thu vien chi phat hanh dang NgModule.
- `pipe`/`directive` legacy trong thu vien ben thu ba.

Trong truong hop do, standalone component van co the import NgModule:

> 📄 **Code ví dụ:** [`examples/11-5-khi-nao-van-con-can-ngmodule.ts`](examples/11-5-khi-nao-van-con-can-ngmodule.ts)

## So sanh Angular vs React

| Khai niem | Angular | React |
|---|---|---|
| Module | NgModule (da lui) / standalone | Khong co module framework — chi ES modules |
| Khai bao dependencies | `imports: [...]` trong `@Component` | Import truc tiep trong JSX file |
| Global config | `app.config.ts` providers | Provider component (`<QueryClientProvider>`) |
| Lazy loading | `loadChildren` / `loadComponent` | `React.lazy` + `Suspense` |
| Scope service | DI injector + `providers` | Context API / store library |
| Entry point | `main.ts` + `bootstrapApplication` | `main.tsx` + `createRoot` |

> **Cách đọc bảng này:** mỗi dòng là một khía cạnh tổ chức app (khai báo dependency, config global, lazy loading...); so ngang để thấy React không có bước "khai báo" mà Angular standalone đang tiến về gần đó.

**React equivalent cho "module"**:

> 📄 **Code ví dụ:** [`examples/12-so-sanh-angular-vs-react.tsx`](examples/12-so-sanh-angular-vs-react.tsx)

Diem khac biet lon nhat: React khong co buoc "khai bao" (declare) — mot component duoc dung vi no duoc import. Angular standalone da tien gan ve huong nay: `imports: [RouterOutlet]` gan nhu "import de dung", nhung van co type-check ngay trong decorator.

> **Tóm gọn 1 câu:** React dùng code được vì nó được import — standalone của Angular giờ cũng gần như thế, chỉ còn khác ở bước khai báo có type-check trong decorator.

## Loi thuong gap

### 1. Truon standalon va NgModule cung luc

Loi "Component X is standalone, and cannot be declared in any NgModule". Fix: xoa component khoi `declarations` cua NgModule, thay vao do `import` no vao nhung noi can dung.

### 2. Quen import CommonModule hoac dung sai

Tu v17, `@Component.imports` thay the `CommonModule`:

> 📄 **Code ví dụ:** [`examples/13-2-quen-import-commonmodule-hoac-dung-sai.ts`](examples/13-2-quen-import-commonmodule-hoac-dung-sai.ts)

### 3. bootstrapApplication va AppModule ton tai cung luc

Neu `main.ts` van goi `bootstrapModule(AppModule)` thi `app.config.ts` bi bo qua. Chi chon 1 entry point. Khi migrate, gan `app.config.ts` vao `bootstrapApplication`.

### 4. Router khong hoat dong sau khi migrate

Nguyen nhan pho bien: `provideRouter(routes)` chua duoc them vao `app.config.ts`, hoac template thieu `<router-outlet />`.

### 5. `standalone: true` khong can viet tu v19

Tu Angular 19, moi component moi la standalone mac dinh (khong viet `standalone: true` cung duoc). Neu ban viet `standalone: false` thi do la legacy NgModule-based component. Luu y khi doc code tu version cu.

> **Tóm gọn 1 câu:** Các lỗi module thường gặp đều do "hai thế giới lẫn vào nhau": khai standalone trong NgModule, hai entry point cùng tồn tại, hoặc quên provider/outlet sau migrate.

## Best practices

1. **App moi: dung standalone ngay tu dau** — `ng new` tu v17 da tao standalone app, khong co AppModule.
2. **Khong tao "SharedModule" gia** trong the gioi standalone — chi import dung thu can vao tung component.
3. **App cu: migrate dan** — dung schematic `@angular/core:standalone`, chay tung buoc va test moi buoc.
4. **Global providers chi de o `app.config.ts`** — interceptor, router, http. Provider cuc bo de o route/component khi can scope rieng.
5. **`loadComponent` cho 1 component, `loadChildren` cho 1 nhom route**:

> 📄 **Code ví dụ:** [`examples/14-best-practices.ts`](examples/14-best-practices.ts)

> **Tóm gọn 1 câu:** App mới thì standalone ngay từ đầu, app cũ thì migrate dần bằng schematic, provider global để ở `app.config.ts` còn scope riêng mới khai tại chỗ dùng.

## Bai tap

1. **Bai 1**: Tao mot app moi voi `ng new`, xac nhan khong co `app.module.ts`. Tim `app.config.ts` va doc tung provider.

2. **Bai 2**: Tao component `ProductCard` standalone voi imports chi dung nhung thu can (vi du: `DatePipe`). Dung no trong `App` va trong 1 lazy route.

3. **Bai 3**: Tao lazy route `admin` voi `loadChildren` va 1 provider rieng (`AdminCacheService`) trong route config. Log ra `inject(Injector)` de thay injector khac voi root.

4. **Bai 4 (nang cao)**: Clone mot nhanh codebase NgModule (vi du tu repo cu), chay schematic standalone theo 3 buoc, commit tung buoc.

## Reference

- [Standalone components — Angular.dev](https://angular.dev/guide/components/importing)
- [Standalone migration](https://angular.dev/reference/migrations/standalone)
- [NgModule API (legacy)](https://angular.dev/api/core/NgModule)
- [AppConfig](https://angular.dev/api/core/ApplicationConfig)
- [Angular Style Guide](https://angular.dev/style-guide)
