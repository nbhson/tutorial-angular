# Cải Thiện Compiler và Type-Safety

## Tổng quan

Mục này nói về cách compiler Angular 22 soi template chặt hơn. Đọc để biết vì sao sau khi upgrade có thể xuất hiện diagnostic mới — và đó là điều tốt, không phải hỏng hóc.

Angular 22 tăng cường type safety ở tầng template expression — nổi bật là 2 feat compiler: **safe-navigation narrowing** và **optional-chaining trả `undefined`**. Kèm theo là các diagnostic chặt hơn (có migration tắt tạm 2 rules mới nếu nhiễu). Ví von: compiler giờ như giáo viên chấm bài kỹ hơn — sai chính tả lúc trước "lọt", nay bị gạch đỏ ngay trên bản nháp thay vì đợi chạy thật mới vỡ lẽ.

## Tính năng chính (theo changelog thật)

Mục này liệt kê 5 nhóm thay đổi của compiler. Đọc để biết thay đổi nào có lợi ngay, thay đổi nào là breaking cần kiểm tra project.

- **Safe navigation narrowing nullables**: `allow safe navigation to correctly narrow down nullables` — `?.` thu hẹp kiểu đúng trong type-check
- **Optional chaining trả `undefined`**: `Angular expressions with optional chaining returns undefined` — nhất quán với JS, kèm migration `safe optional chaining` (idempotent)
- **Diagnostics mới bật theo mặc định**: `nullishCoalescingNotNullable` + `optionalChainNotNullable` có thể báo trên project cũ — migration `ng update` có option tắt tạm
- **Chặt chẽ hóa bindings**: `data-` attributes không còn bind inputs/outputs; throw khi trùng inputs/outputs; throw khi dùng `in` trong template expression; type-check `for` loops invalid
- **NG8023**: Compile-time diagnostic khi duplicate selectors

## Ví dụ Code

### Safe-navigation narrowing

> 📄 **Code ví dụ:** [`examples/01-safe-navigation-narrowing.ts`](examples/01-safe-navigation-narrowing.ts)

### Optional chaining trả `undefined`

> 📄 **Code ví dụ:** [`examples/02-optional-chaining-tra-undefined.ts`](examples/02-optional-chaining-tra-undefined.ts)

### Diagnostics mới sau khi lên v22

> 📄 **Code ví dụ:** [`examples/03-diagnostics-moi-sau-khi-len-v22.ts`](examples/03-diagnostics-moi-sau-khi-len-v22.ts)

### Bindings bị siết (breaking cần biết)

> 📄 **Code ví dụ:** [`examples/04-bindings-bi-siet-breaking-can-biet.ts`](examples/04-bindings-bi-siet-breaking-can-biet.ts)

## Cải Thiện Type Safety

| Tính năng | Changelog v22 |
|---------|-------|
| **Safe navigation narrowing** | ✅ `allow safe navigation to correctly narrow down nullables` |
| **Optional chaining `undefined`** | ✅ `Angular expressions with optional chaining returns undefined` |
| **Diagnostics `nullishCoalescingNotNullable`/`optionalChainNotNullable`** | ✅ Bật mặc định, có migration tắt tạm |
| **Duplicate selectors (NG8023)** | ✅ Compile-time error mới |
| **`data-` / trùng IO / `in` / for invalid** | ✅ Throw/validate chặt hơn |

> **Cách đọc bảng này:** cột Tính năng là thay đổi bạn cảm nhận, cột Changelog v22 trích nguyên văn mục tương ứng để đối chiếu với release notes chính thức.

> **Tóm gọn 1 câu:** Compiler v22 chấm bài kỹ hơn: `?.` thu hẹp kiểu đúng, optional chaining nhất quán với JS, và lỗi trùng selector hay binding lạ bị gạch đỏ lúc compile thay vì lúc chạy.

## Tham khảo
- [Angular v22 changelog — compiler: safe navigation narrowing, optional chaining undefined, NG8023](https://github.com/angular/angular/releases/tag/v22.0.0)
- [Angular 22 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v22-c52bb83a4664)
