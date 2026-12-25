# IV. API Stability Changes (Angular 20 — đã hiệu chỉnh)

Tổng hợp trạng thái API **đúng với release v20**: batch stable trong v20 là
`effect`, `linkedSignal` (#60741/#60865), `toSignal` (#60442), `toObservable` (#60449).
`signal()` / `computed()` stable từ **v17.0**; `input()` / `output()` / `model()` stable từ
**v19.0** (commit `1b1519224d`) — cả hai nhóm đều **trước** v20.

## Danh sách Features

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [Signal Inputs Stable](1_signal-inputs-stable/README.md) | `input()` stable từ **v19.0** — nhắc lại, không phải mới v20 |
| 2 | [Model Inputs Stable](2_model-inputs-stable/README.md) | `model()` stable từ **v19.0** — nhắc lại, không phải mới v20 |
| 3 | [Linked Signals Stable](3_linked-signals-stable/README.md) | `linkedSignal()` stable **trong v20** |
| 4 | [Resource API](4_resource-api/README.md) | `resource()` **experimental trong v20** (stable v22) |
| 5 | [HttpResource](5_http-resource/README.md) | `httpResource()` **experimental trong v20** (stable v22) |
| 6 | [Content Projection](6_content-projection-ng-content/README.md) | Content projection chuẩn: `ng-content` + `select` + fallback (không có `ng-slot`) |
| 7 | [View Encapsulation](7_css-native-encapsulation/README.md) | ⚠️ **Đính chính**: v20 **không** thêm option encapsulation nào; `ExperimentalIsolatedShadowDom` là của **v21** (experimental) |

> **Cách đọc bảng này:** cột Mô tả chính là "tem trạng thái" của từng API — phân biệt 3 mức: stable trước v20 (nhắc lại), stable trong v20 (mới chín), experimental (chưa nên dùng production), và 2 dòng cuối là các đính chính về nội dung sai.

> **Tóm gọn 1 câu:** File này là bảng xếp hạng độ chín của các API quanh v20: cái nào đã chín, cái nào đang ủ, và cái nào... không tồn tại.

## Tổng quan

Mục này gom 3 bảng trạng thái theo nhóm: signal APIs, experimental APIs, và template changes — đọc để có bức tranh toàn cảnh trước khi đi vào chi tiết.

### Signal APIs — trạng thái đúng

| API | Trạng thái trong v20 |
|---|---|
| `signal()` / `computed()` | Đã stable từ **v17.0** |
| `input()` / `output()` / `model()` | Đã stable từ **v19.0** (commit `1b1519224d`) |
| `effect` / `linkedSignal` / `toSignal` / `toObservable` | ✅ Stable **trong v20** |

> **Cách đọc bảng này:** dòng nào ghi "trước v20" nghĩa là chỉ được nhắc lại; dòng ghi "trong v20" mới là hàng mới về trong bản này.

### Experimental trong v20 (stable v22)

| API | Mô tả |
|---|---|
| `resource()` | Async data loading — `params` + `loader` (không phải `request`/`query`) |
| `httpResource()` | `request` bắt buộc là reactive function, `parse` (không phải `map`) |

> **Cách đọc bảng này:** hai API này còn "xanh" trong v20 — cột Mô tả ghi luôn cả cú pháp đúng để tránh nhầm với bản docs cũ.

### Template Changes — đính chính

| API | Trạng thái thật |
|---|---|
| `ng-slot` | ⛔ KHÔNG tồn tại — vẫn dùng `ng-content` + fallback |
| `encapsulation: 'none'` | Có từ lâu — **v20 không đổi gì**; option cách ly mới `ExperimentalIsolatedShadowDom` thuộc **v21** |

> **Cách đọc bảng này:** đây là bảng "bắt lỗi": cột trái là những gì nghe đồn, cột phải là sự thật theo docs chính thức.

> **Tóm gọn 1 câu:** Ba bảng chốt một chuyện: trong v20 chỉ có batch signal APIs là mới stable, còn lại hoặc nhắc lại, experimental, hoặc... không hề tồn tại.

## Mục đích

Mục này giải thích chữ "Stable" nghĩa là gì trên thực tế. Đọc để hiểu sao stable đáng tin cậy hơn preview.

Việc chuyển từ **Developer Preview** sang **Stable** có nghĩa là:
- **Không có breaking changes** trong tương lai gần
- **Safe to use** trong production
- **Được guarantee** bởi Angular team
- **Full documentation** và support

> Ví von dễ hiểu: Developer Preview như món ăn đang thử nghiệm ở bếp, Stable là món đã lên menu chính thức — bếp cam kết không đổi công thức, và có phiếu bảo hành.

> **Tóm gọn 1 câu:** Stable = Angular team cam kết không phá API của bạn — như nhà hàng cam kết không đổi món đã lên menu.

## Yêu cầu

Mục này nêu điều kiện tối thiểu để chạy các demo.

- Angular 20+
- Node.js >=20.11.1 (drop Node 18)

> **Tóm gọn 1 câu:** Cần Angular 20+ và Node 20.11.1+ là đủ chạy các demo.

## Chạy thử

Mục này hướng dẫn chạy demo. **Lưu ý:** cả 7 folder trong nhóm này **chỉ chứa `examples/` (snippet), không có `package.json`** — không `ng serve` trực tiếp được. Hãy chép code vào một project Angular 20 để chạy.

- Lệnh chạy: tự tạo project Angular 20, chép snippet từ `examples/` của từng folder vào rồi `npm install` + `ng serve`.

> 📄 **Code ví dụ:** [`examples/01-chay-thu.sh`](examples/01-chay-thu.sh)

> **Tóm gọn 1 câu:** Nhóm API-stability toàn folder examples-only — muốn chạy phải chép code vào project Angular 20 tự tạo.

## Reference URL chính thức

- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0)
- [Announcing Angular v20 — blog chính thức](https://blog.angular.dev/announcing-angular-v20-b5c9c06cf301)
- [Signals API — Angular](https://angular.dev/guide/signals) · [`ViewEncapsulation` — Angular API](https://angular.dev/api/core/ViewEncapsulation)
- [What's new in Angular v21 (`ExperimentalIsolatedShadowDom`) — Ninja Squad](https://blog.ninja-squad.com/2025-11-20/what-is-new-angular-21.0)
