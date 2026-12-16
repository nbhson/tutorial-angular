# OnPush Là Mặc Định Mới

## OnPush mặc định là gì?

Mục này giới thiệu thay đổi mặc định lớn nhất của Angular 22: cách Angular "kiểm tra" component để cập nhật màn hình. Đọc để hiểu vì sao component mới của bạn tự động nhanh hơn mà không cần cấu hình.

Từ Angular 22, component **không khai báo** `changeDetection` sẽ dùng `ChangeDetectionStrategy.OnPush` thay vì hành vi "check luôn mọi thứ" cũ. Đây là kết quả tự nhiên của định hướng zoneless, signal-first. Hành vi cũ không bị xóa — nó được đặt tên mới là `Eager`. Ví von: trước đây mỗi lần có tiếng động, cả căn nhà dậy kiểm tra cửa — giờ chỉ kiểm đúng căn phòng có tiếng động.

| Đại | Ý nghĩa |
|---|---|
| `ChangeDetectionStrategy.OnPush` (mặc định mới) | Chỉ check view khi input đổi tham chiếu, có sự kiện DOM từ view, `markForCheck()`, hoặc **signal được ghi** (zoneless) |
| `ChangeDetectionStrategy.Eager` | Hành vi "check always" cũ — tên mới, introduced từ v21.2 |
| `ChangeDetectionStrategy.Default` | Alias cũ của `Eager`, nay **deprecated** |

> **Cách đọc bảng này:** hàng đầu là mặc định mới bạn nhận miễn phí; hàng `Eager` là hành vi cũ được đặt tên lại; hàng cuối là tên deprecated — đừng dùng nữa.

> **Tóm gọn 1 câu:** V22 đổi mặc định change detection của component mới sang `OnPush`, và gói hành vi cũ lại dưới tên `Eager` để app cũ không vỡ.

## Vấn đề giải quyết

Mục này nói về lý do Angular đổi mặc định — cái gì được và cái gì rủi ro.

| Nhu cầu | Mặc định cũ ("check always") | Mặc định mới (`OnPush`) |
|---|---|---|
| Component mới ăn hiệu năng sẵn có | ❌ phải tự nhớ bật OnPush | ✅ bật sẵn, miễn phí |
| App cũ mutate object thường xuyên | ✅ chạy đúng | ⚠️ có thể lỗi "không thấy update" |
| Dùng signals + zoneless | ✅ nhưng lãng phí — check cả cây | ✅ chỉ re-render view thực sự đọc signal |

> **Cách đọc bảng này:** so ba nhu cầu dọc cột trái — ô ✅ cho biết mặc định mới phục vụ ngay, ô ⚠️ là chỗ bạn phải tự kiểm tra.

Nếu chỉ có hai lựa chọn cũ, developer luôn phải **nhớ** khai báo OnPush từng component — quên một cái là mất hiệu năng. Mặc định mới đảo ngược mặc định đó: quên khai báo = vẫn nhanh.

> **Tóm gọn 1 câu:** Đổi mặc định để "làm điều đúng" thành điều mặc định — không cần nhớ cấu hình nữa, còn app cũ được di cư sang `Eager` nên không vỡ.

## Cú pháp

Mục này trích code thật trong thư mục `examples/` của demo này.

### Component mới — không cần viết gì, đã là OnPush

> 📄 **Code ví dụ:** [`examples/01-component-moi-mac-inh-angular-22-onpush.ts`](examples/01-component-moi-mac-inh-angular-22-onpush.ts)

- Component mới **không cần viết gì** — không khai báo `changeDetection` vẫn là OnPush; signal write tự cập nhật.

### Component cũ — migration gắn nhãn `Eager` để giữ nguyên hành vi

> 📄 **Code ví dụ:** [`examples/02-component-cu-migration-them-eager.ts`](examples/02-component-cu-migration-them-eager.ts)

- Migration `change-detection-eager` gắn `changeDetection: ChangeDetectionStrategy.Eager` vào component cũ để giữ nguyên hành vi.

### App zoneless — từ v21 không cần provider, v22 chỉ thêm OnPush mặc định

> 📄 **Code ví dụ:** [`examples/03-cau-hinh-app-zoneless-v21-a-la-default.ts`](examples/03-cau-hinh-app-zoneless-v21-a-la-default.ts)

- `app.config.ts` chỉ cần `provideRouter(routes)` — zoneless đã là default từ v21, không còn provider zone tường minh.

> **Tóm gọn 1 câu:** Component mới cứ viết bình thường (đã OnPush); component cũ sau upgrade sẽ được dán nhãn `Eager` như một "to-do list" dọn dần.

## Flow hoạt động từng bước

Mục này mô tả kịch bản từ lúc upgrade đến lúc dọn xong app — đọc theo thứ tự để biết chính xác Angular làm gì, bạn làm gì.

### Bước 1 — Upgrade và chạy migration

`ng update @angular/core@22` tự chạy migration **`change-detection-eager`**: nó thêm `changeDetection: ChangeDetectionStrategy.Eager` vào các component để giữ nguyên hành vi cũ.

> 📄 **Code ví dụ:** [`examples/04-chien-luoc-migration.sh`](examples/04-chien-luoc-migration.sh)

> ⚠️ **Đính chính:** file demo ghi `ng generate @angular/core:change-detection-migration` — thực tế trong `@angular/core@22` **không có** schematic generate tên này; migration nằm trong danh sách migrations chạy tự động khi `ng update` (tên `change-detection-eager`, theo `schematics/migrations.json` của package).

### Bước 2 — Quan sát hành vi runtime

- Signal write đổi state → chỉ view nào ĐỌC signal đó bị đánh dấu dirty rồi mới được check → UI cập nhật; không có gì đổi thì không view nào bị check, không tốn CPU.

> 📄 **Kịch bản:** [`examples/06-kich-ban-change-detection-zoneless.txt`](examples/06-kich-ban-change-detection-zoneless.txt)

### Bước 3 — Dọn `Eager` từng component

Mỗi marker `Eager` tìm thấy là một component chưa "làm vệ sinh" xong:

> 📄 **Code ví dụ:** [`examples/05-chien-luoc-migration.ts`](examples/05-chien-luoc-migration.ts)

- Mỗi kết quả `Eager` là một ứng viên để chuyển sang OnPush — việc cần làm là **xóa dòng `Eager`** và dùng signals.

Quy trình dọn: đổi state mutate → signal/immutable → xóa dòng `Eager` → chạy thử, nếu UI vẫn cập nhật đúng thì xong.

> **Tóm gọn 1 câu:** Migration dán nhãn `Eager` giữ app cũ chạy nguyên → bạn dọn từng nhãn một: thay mutate bằng signal rồi xóa `Eager` để nhận OnPush.

## Khi nào dùng `Eager`?

Mục này trả lời câu hỏi "bao giờ được phép giữ `Eager`". Đọc để không xóa mù quáng cũng không giữ mãi.

**Nên giữ `Eager` tạm thời khi:**

- Component vẫn mutate object sâu (`this.user.address.city = …`) mà chưa kịp đổi sang immutable/signal
- Component phụ thuộc MutationObserver/setTimeout ngoài DI để trigger update
- Bạn cần upgrade gấp và chưa có timebox dọn change detection

**Nên xóa `Eager` (về mặc định OnPush) khi:**

- State của component đến từ signal inputs hoặc `signal()`/`computed()` — OnPush + zoneless lo hết
- Đã đổi mutate → gán tham chiếu mới

> Lưu ý version: `Eager` là alias có từ **v21.2.0** (`add ChangeDetectionStrategy.Eager alias for Default`); OnPush thành mặc định + migration là **v22.0.0**; `Default` còn trong enum nhưng deprecated.

> **Tóm gọn 1 câu:** `Eager` là vé quá khứ — giữ ở đâu thì coi như nợ ở đó, trả nợ bằng cách chuyển state sang signal rồi xóa marker.

## Lưu ý khi dùng (pitfalls)

1. **OnPush + mutate = UI đơ.** Đây là bug phổ biến nhất sau khi xóa `Eager`: mutate thuộc tính object mà không đổi tham chiếu thì view không check lại. Dùng signal hoặc gán object mới.
2. **`markForCheck()` là lối thoát hiểm**, không phải giải pháp dài hạn — dùng khi nhận event từ code ngoài Angular.
3. **Zoneless ≠ OnPush.** Zoneless (default từ v21) bỏ zone.js làm trigger; OnPush quyết định view nào được check. Cả hai bổ trợ nhau — signal write vừa là trigger (zoneless) vừa xác định view dirty (OnPush).
4. **Thư viện cũ publish trước v22** dùng hành vi check-always: nếu app của bạn OnPush mà render component của chúng, kiểm tra kỹ (xem mục "Deprecations" trong changelog).

> **Tóm gọn 1 câu:** Nhớ ba điều: mutate thì UI đơ, `markForCheck()` chỉ là lối thoát, và OnPush hoạt động ăn ý nhất khi đi cùng zoneless + signals.

## Reference

- [Angular v22.0.0 changelog — Set default Component changeDetection strategy to OnPush](https://github.com/angular/angular/releases/tag/v22.0.0)
- [ChangeDetectionStrategy API](https://angular.dev/api/core/ChangeDetectionStrategy)
- [Angular v22 Release — angular.dev/events/v22](https://angular.dev/events/v22)
- [Migrations reference](https://angular.dev/reference/migrations)
- [What's new in Angular 22.0 — Ninja Squad](https://blog.ninja-squad.com/2026-06-03/what-is-new-angular-22.0)
- [Angular 22 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v22-c52bb83a4664)
