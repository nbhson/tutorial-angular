# Day 15: Service — DI + state management voi Signals

## Muc tieu

- Hieu service trong Angular va Dependency Injection (`@Injectable`, `inject()`).
- Phan biet scope: root (singleton toan app) vs component provider.
- Quan ly state chung voi Signals trong service.
- Viet service goi API (ket hop voi `HttpClient` tu Day 11).
- So sanh voi React (Context, Zustand, Redux Toolkit).

## Khoi niem coi loi

Mục này nói về "nơi tập kết" logic dùng chung của app: service và Dependency Injection. Đọc để hiểu vì sao nhiều component có thể chia sẻ cùng một dữ liệu mà không cần truyền qua truyền lại.

### Service la gi?

Service la mot class chua logic dung chung (API call, state, calculation...). Angular quan ly va inject service vao component qua Dependency Injection (DI) thay vi ban phai tu tao instance. Ví von: service giống như "nhà bếp chung" của một tòa chung cư — bạn không cần tự xây bếp trong từng căn, chỉ cần đặt món và bếp phục vụ; Angular là ban quản lý lo việc tạo và chia sẻ cái bếp đó.

> 📄 **Code ví dụ:** [`examples/01-service-la-gi.ts`](examples/01-service-la-gi.ts)

### Cach inject

> 📄 **Code ví dụ:** [`examples/02-cach-inject.ts`](examples/02-cach-inject.ts)

`inject()` uu diem: dung duoc trong service factory, guard, interceptor, field initializer — khong chi trong constructor.

> **Tóm gọn 1 câu:** Service là bếp chung chứa logic dùng chung, DI là ban quản lý tự trao bếp cho bạn — và `inject()` là cách "nhận bếp" linh hoạt nhất hiện nay.

## Vi du chi tiet

Mục này gồm 5 ví dụ: service quản lý state bằng signals, service gọi API, provider scope cho một subtree, `resource()` cho server state, và facade pattern.

### 1. Service quan ly state voi Signals

> 📄 **Code ví dụ:** [`examples/03-1-service-quan-ly-state-voi-signals.ts`](examples/03-1-service-quan-ly-state-voi-signals.ts)

> 📄 **Code ví dụ:** [`examples/04-1-service-quan-ly-state-voi-signals.ts`](examples/04-1-service-quan-ly-state-voi-signals.ts)

### 2. Service goi API + state (mau thuong dung)

> 📄 **Code ví dụ:** [`examples/05-2-service-goi-api-state-mau-thuong-dung.ts`](examples/05-2-service-goi-api-state-mau-thuong-dung.ts)

### 3. Provider scope — service rieng cho mot subtree

> 📄 **Code ví dụ:** [`examples/06-3-provider-scope-service-rieng-cho-mot-subtree.ts`](examples/06-3-provider-scope-service-rieng-cho-mot-subtree.ts)

Nguoc lai, `providedIn: 'root'` nghia la mot instance duy nhat trong toan bo app (injector root). Neu ban inject service root o nhieu component, chung chia se cung mot state.

### 4. Service voi resource() (v19+) — server state

> 📄 **Code ví dụ:** [`examples/07-4-service-voi-resource-v19-server-state.ts`](examples/07-4-service-voi-resource-v19-server-state.ts)

### 5. Facade pattern — service goi service

Thay vi component goi nhieu service, goi 1 facade:

> 📄 **Code ví dụ:** [`examples/08-5-facade-pattern-service-goi-service.ts`](examples/08-5-facade-pattern-service-goi-service.ts)

## So sanh Angular vs React

| Khai niem | Angular | React |
|---|---|---|
| Service/DI | `@Injectable` + `inject()` | Khong co DI — tu import/tao instance |
| Singleton state | `providedIn: 'root'` service | Module-level variable / Zustand store |
| Scoped state | `providers: [Service]` trong component | Context.Provider + value |
| Derived state | `computed()` | `useMemo` |
| Server state | `resource()` / HttpClient + service | TanStack Query |
| Side effect | `effect()` | `useEffect` |

> **Cách đọc bảng này:** mỗi dòng là một nhu cầu về state/logic (singleton, derived state, server state...); so ngang để thấy Angular có DI framework lo sẵn còn React ghép từ Context/store library.

> 📄 **Code ví dụ:** [`examples/09-so-sanh-angular-vs-react.tsx`](examples/09-so-sanh-angular-vs-react.tsx)

Giong nhau: deu khuyen ghi immutable update. Khac nhau: Angular DI la framework-managed (auto inject, de mock trong test); React la thu vien ben ngoai (Zustand/Redux/Context).

> **Tóm gọn 1 câu:** Angular sinh ra đã có DI để chia sẻ state, React phải mượn tay thư viện ngoài — điểm chung duy nhất là đều nên update immutable.

## Loi thuong gap

### 1. Nham scope — state khong dung chung

Component A va B inject cung service nhung thay 2 state khac nhau -> service khac instance. Nguyen nhan: service bi khai bao trong `providers` cua component (tao instance moi cho moi component). Kiem tra: neu muon chia se, xoa khoi `providers` component va de `providedIn: 'root'`.

### 2. Service khong duoc provide

Loi: `NullInjectorError: No provider for XService!`. Nguyen nhan: thu vien legacy dang NgModule; hoac ban de service trong `providers` cua lazy route ma inject o root. Fix: them `providedIn: 'root'`.

### 3. Signal trong service bi mutate truc tiep

> 📄 **Code ví dụ:** [`examples/10-3-signal-trong-service-bi-mutate-truc-tiep.ts`](examples/10-3-signal-trong-service-bi-mutate-truc-tiep.ts)

Vi vay hay tra ve `.asReadonly()` va cung cap method de thay doi state.

### 4. inject() dung sai noi

`inject()` chi dung trong injection context: constructor, field initializer, factory, guard, interceptor. Dung trong callback (vi du trong `setTimeout`, trong `subscribe`) se bao loi. Neu can, truyen `DestroyRef` / service vao callback truoc.

### 5. Service giu logic DOM

Service nen la logic + state. DOM thao tac (querySelector, addEventListener) nam trong component hoac directive. Ngoai le: service quan ly `Overlay` cua CDK, nhung cung phai inject qua API.

### 6. Testable — service phai lam kho mock

Service khong inject interface/abstract class thi kho override trong unit test. Dung `InjectionToken` cho interface khi can replace implementation:

> 📄 **Code ví dụ:** [`examples/11-6-testable-service-phai-lam-kho-mock.ts`](examples/11-6-testable-service-phai-lam-kho-mock.ts)

> **Tóm gọn 1 câu:** Đa số rắc rối với service là chuyện "ai được dùng instance nào": sai scope, mutate signal trực tiếp, hay gọi `inject()` ngoài injection context.

## Best practices

1. **`providedIn: 'root'` la mac dich** — chi dung component/route provider khi thuc su can scope rieng.
2. **Service la single source of truth** — component doc signal, goi action; khong tu copy state vao component.
3. **Immutable update** voi `update()` / spread — tranh mutate.
4. **Tach service theo domain** (`CartService`, `AuthService`, `UserService`), khong viet 1 "AppService" lon.
5. **Dung `inject()` thay constructor injection** cho code moi — ngan gon va linh hoat.
6. **Server state dung `resource()` (v19+)** — co san status, reload, request reactive.

> **Tóm gọn 1 câu:** `providedIn: 'root'` là mặc định, service là nguồn sự thật duy nhất, tách theo domain, và luôn update signal bất biến.

## Bai tap

1. **Bai 1**: Xay dung `TodoService` voi signals: list todos, filter (all/active/done), computed cho so con lai. Component chi goi service.

2. **Bai 2**: Nang cap TodoService them `loadFromApi()` voi HttpClient + jsonplaceholder `/todos`. Xu ly loading va error.

3. **Bai 3**: Tao 2 component anh em (header + list) chia se cung 1 service. Sau do tao them 1 instance co provider rieng trong 1 component khac de thay su khac biet.

4. **Bai 4**: Viet unit test cho CartService: mock HttpClient, kiem tra addItem/removeItem/total.

## Reference

- [Dependency Injection — Angular.dev](https://angular.dev/guide/di)
- [Creating services](https://angular.dev/guide/di/creating-injectable-service)
- [Signals — state management](https://angular.dev/guide/signals)
- [resource() API](https://angular.dev/guide/signals/resource)
- [Testing services](https://angular.dev/guide/testing/services)
