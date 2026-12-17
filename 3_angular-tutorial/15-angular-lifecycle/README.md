# Day 14: Lifecycle — Component lifecycle hooks

## Muc tieu

- Hieu vong doi cua component Angular: tao -> change detection -> destroy.
- Dung dung cac hooks: `ngOnInit`, `ngOnChanges`, `ngAfterViewInit`, `ngOnDestroy`.
- Biet hooks nao da khuyen nghi ho tro bang signal / constructor injection.
- Quan ly subscription, timer, event listener trong `ngOnDestroy`.
- So sanh voi React (`useEffect`, `useLayoutEffect`, cleanup).

## Khoi niem coi loi

Mục này nói về vòng đời của một component — từ lúc sinh ra đến lúc bị dọn đi. Đọc để biết nên đặt code ở giai đoạn nào, vì nhiều bug khó hiểu xuất phát từ việc đặt code sai thời điểm.

### So do vong doi

Ví von: vòng đời component giống vòng đời con người — constructor là "lọt lòng" (chưa nhìn thấy thế giới bên ngoài), các hook `ngAfter*` là "trưởng thành, ra đời" (đã có DOM để tương tác), và `ngOnDestroy` là "dọn dẹp trước khi ra đi".

```
constructor()              -> khoi tao class (khong co input binding)
ngOnChanges()              -> khi @Input thay doi (truoc ngOnInit)
ngOnInit()                 -> sau input binding dau tien (1 lan)
ngDoCheck()                -> moi chu ky change detection (hieu suat thap, can than)
ngAfterContentInit()       -> sau khi projected content (ng-content) duoc render
ngAfterContentChecked()    -> sau moi kiem tra projected content
ngAfterViewInit()          -> sau khi view cua component (va children) duoc render
ngAfterViewChecked()       -> sau moi kiem tra view
ngOnDestroy()              -> truoc khi component bi xoa bo (cleanup o day)
```

Luu y quan trong:

- `ngOnChanges` chay TRUOC `ngOnInit` o lan dau.
- `ngOnChanges` KHONG chay khi input la object bi mutate (chi khi reference doi).
- Sau v19, khi mo rong hoat dong OnPush/signal, khuyen nghi dung `input()` signal thay vi `@Input()` + `ngOnChanges`.

> **Tóm gọn 1 câu:** Vòng đời component là một chuỗi hook theo thứ tự cố định — nhớ 3 cột mốc chính: `ngOnInit` (khởi tạo), các `ngAfter*` (DOM sẵn sàng), `ngOnDestroy` (dọn dẹp).

## Vi du chi tiet

Mục này gồm 6 ví dụ bám sát thực chiến: log toàn bộ hooks, cleanup subscription, chuyển sang `input()` signal, `afterNextRender` an toàn SSR, event listener tự dọn với `DestroyRef`, và thời điểm chạm DOM.

### 1. Toan bo hooks trong mot component

> 📄 **Code ví dụ:** [`examples/01-1-toan-bo-hooks-trong-mot-component.ts`](examples/01-1-toan-bo-hooks-trong-mot-component.ts)

### 2. ngOnDestroy + takeUntilDestroyed — cleanup subscription

> 📄 **Code ví dụ:** [`examples/02-2-ngondestroy-takeuntildestroyed-cleanup-subscription.ts`](examples/02-2-ngondestroy-takeuntildestroyed-cleanup-subscription.ts)

### 3. Chuyen tu ngOnChanges sang input() signal (v17+)

> 📄 **Code ví dụ:** [`examples/03-3-chuyen-tu-ngonchanges-sang-input-signal-v17.ts`](examples/03-3-chuyen-tu-ngonchanges-sang-input-signal-v17.ts)

Cach moi bo di boilerplate `changes['x']` va tranh bug "quen firstChange".

### 4. afterNextRender — code chay sau khi DOM render (SSR-safe)

> 📄 **Code ví dụ:** [`examples/04-4-afternextrender-code-chay-sau-khi-dom-render.ts`](examples/04-4-afternextrender-code-chay-sau-khi-dom-render.ts)

### 5. Event listener tu cleanup voi DestroyRef

> 📄 **Code ví dụ:** [`examples/05-5-event-listener-tu-cleanup-voi-destroyref.ts`](examples/05-5-event-listener-tu-cleanup-voi-destroyref.ts)

### 6. Thoi diem DOM: viewChild + ngAfterViewInit

> 📄 **Code ví dụ:** [`examples/06-6-thoi-diem-dom-viewchild-ngafterviewinit.ts`](examples/06-6-thoi-diem-dom-viewchild-ngafterviewinit.ts)

## So sanh Angular vs React

| Khai niem | Angular | React |
|---|---|---|
| Khi mount | `ngOnInit`, `ngAfterViewInit` | `useEffect(() => {}, [])` |
| Khi props doi | `ngOnChanges` | `useEffect(() => {}, [props.x])` |
| Cleanup | `ngOnDestroy` | return function trong `useEffect` |
| DOM sau render | `ngAfterViewInit`, `afterNextRender` | `useLayoutEffect` |
| Moi render/check | `ngDoCheck`, `ngAfterViewChecked` | (khong co — React re-render toan component) |
| Signal effect | `effect()` (v17+) | (khong co) |

> **Cách đọc bảng này:** mỗi dòng là một thời điểm trong vòng đời (mount, props đổi, cleanup...); so ngang để thấy Angular chia nhiều hook nhỏ còn React gói gần hết vào `useEffect` với dependency array.

> 📄 **Code ví dụ:** [`examples/07-so-sanh-angular-vs-react.tsx`](examples/07-so-sanh-angular-vs-react.tsx)

Diem khac biet lon nhat: React co 1 hook duy nhat (`useEffect`) phu thuoc dependency array; Angular co nhieu hooks chia nho theo giai doan. Angular v17+ signal `effect()` da gan giong React `useEffect` (tu track dependencies).

> **Tóm gọn 1 câu:** React gói vòng đời vào một `useEffect`, Angular chia thành nhiều hook theo giai đoạn — hiểu đúng từng giai đoạn là hết sợ vòng đời.

## Loi thuong gap

### 1. Logic nang trong constructor

Constructor chi dung de inject dependencies. Bat ky logic can input binding hoac DOM deu phai de o `ngOnInit` / `ngAfterViewInit`. Tranh goi API trong constructor vi input chua duoc bind.

### 2. Quen unsubscribe -> memory leak

Subscribing Observable trong component ma khong unsubscribe thi callback van chay sau khi component destroy, gay memory leak va trang thai "ghost". Dung `takeUntilDestroyed` (khuyen nghi), `async` pipe, hoac unsubscribe trong `ngOnDestroy`.

### 3. Sua DOM trong ngAfterViewChecked -> ExpressionChangedAfterItHasBeenChecked

Sua data trong `ngAfterViewChecked` hoac `ngAfterContentChecked` de dan den vong lap change detection vo han va loi `ExpressionChangedAfterItHasBeenCheckedError`. Neu can cap nhat data, dung `signal` hoac `setTimeout` / `afterNextRender`.

> ⚠️ **Dung chuan hoa:** `setTimeout` o day chi la hack "an may kien truc" — no chay duoc la nho Zone.js goi them mot CD tick. Len zoneless (mac dinh tu v21) thi no khong con keo theo tick nao, callback chay tren DOM cu va hong im lang. Ban hop dong dung la `effect()` / `afterRenderEffect()` cho viec ghi state, `afterNextRender` cho viec cham DOM — giai thich day du nam trong [`../../4_angular-new-feature/4_angular-17/2_lifecycle-performance/4_afterRender-afterNextRender/README.md`](../../4_angular-new-feature/4_angular-17/2_lifecycle-performance/4_afterRender-afterNextRender/README.md) (muc "Vi sao `setTimeout(0)` tung chay duoc").

### 4. ngOnChanges khong chay khi object mutate

> 📄 **Code ví dụ:** [`examples/08-4-ngonchanges-khong-chay-khi-object-mutate.ts`](examples/08-4-ngonchanges-khong-chay-khi-object-mutate.ts)

### 5. setInterval ma khong clear

Timer khong clear trong `ngOnDestroy` van chay nen memory leak. Luon clear trong cleanup.

### 6. SSR va window/document

Trong `ngOnInit` va constructor, truy cap `window` / `document` gay loi khi SSR (khong co browser API). Dung `afterNextRender()` hoac check `isPlatformBrowser(platformId)`.

> **Tóm gọn 1 câu:** Đa số lỗi vòng đời đều là "đặt code sai thời điểm": logic nặng trong constructor, quên unsubscribe, sửa DOM trong hook checked, hoặc đụng `window` khi SSR.

## Best practices

1. **Uu tien signal input + effect()** cho logic phan ung thay doi props, giam dung `ngOnChanges`.
2. **Constructor chi inject** — logic o `ngOnInit` hoac `effect`.
3. **Cleanup la buoc bat buoc** — subscription, timer, listener phai duoc huy o `ngOnDestroy` / `DestroyRef.onDestroy` / `takeUntilDestroyed`.
4. **DOM code dua vao `afterNextRender`** (SSR-safe) thay vi truy cap DOM trong `ngOnInit`.
5. **Khong dung `ngDoCheck`** neu khong thuc su can — chay rat nhieu lan, de anh huong hieu nang.
6. **`viewChild`/`viewChildren` signal** (v17+) thay `@ViewChild` de co the dung trong `effect`.

> **Tóm gọn 1 câu:** Công thức an toàn: constructor chỉ inject, logic vào `ngOnInit`/`effect`, DOM vào `afterNextRender`, và mọi subscription/timer/listener phải được dọn sạch khi destroy.

## Bai tap

1. **Bai 1**: Viet component log toan bo lifecycle vao console. Nhap 2 instance, kiem tra thu tu hooks.

2. **Bai 2**: Viet component tao interval tang so dem 1s/lan, co nut stop + tu dong clear khi destroy (dung 3 cach: `ngOnDestroy`, `DestroyRef`, `takeUntilDestroyed`).

3. **Bai 3**: Refactor component dung `@Input` + `ngOnChanges` sang `input()` + `effect()`, kiem tra khong thay doi hanh vi.

4. **Bai 4**: Viet component do width cua window voi `resize` listener, tu cleanup, va hien thi so luong ngat chuoi khi destroy (dung `inject(Injector)` + `assertInInjectionContext` de test).

## Reference

- [Lifecycle hooks — Angular.dev](https://angular.dev/guide/components/lifecycle)
- [input() signal](https://angular.dev/guide/components/inputs)
- [effect()](https://angular.dev/guide/signals#effects)
- [DestroyRef](https://angular.dev/api/core/DestroyRef)
- [afterNextRender](https://angular.dev/api/core/afterNextRender)
- [takeUntilDestroyed](https://angular.dev/api/core/rxjs-interop/takeUntilDestroyed)
