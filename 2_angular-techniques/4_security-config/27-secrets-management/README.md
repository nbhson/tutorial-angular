# Quản lý Secrets trong ứng dụng Angular

> Nguồn: https://angular.dev/tools/cli/environments — https://angular.dev/guide/http — https://12factor.net/config

## Nguyên tắc số một: frontend không có secret

Mục này nói về quy tắc quan trọng nhất của cả bài. Đọc trước đã, vì mọi kỹ thuật phía sau đều chỉ là cách thực hiện đúng quy tắc này.

Mọi thứ nằm trong bundle Angular đều **đọc được bởi người dùng**. Hãy hình dung bundle như một món hàng bán công khai ở chợ: ai mua cũng mở vali ra xem hết — minify chỉ là gói hàng đẹp hơn, không phải khóa vali. Build đã minify, biến số thành mã khó đọc — nhưng chỉ cần mở DevTools → Sources, hoặc vào tab Network là thấy hết:

> 📄 **Code ví dụ:** [`examples/01-nguyen-tac-so-mot-frontend-khong-co-secret.sh`](examples/01-nguyen-tac-so-mot-frontend-khong-co-secret.sh)

Vì vậy, phân loại trước:

| Loại | Ví dụ | Đặt ở đâu |
|---|---|---|
| **Secret thật** | API key của Stripe/PayOS (server-side), DB password, JWT signing key, SMTP password | **Chỉ server** — env var, secret manager |
| **Key công khai** | Firebase/Pusher publishable key, Google Maps key (chặn theo referrer) | `environment.ts` — chấp nhận được |
| **Config thông thường** | URL API, feature flag, timeout | `environment.ts` hoặc runtime config |

> **Cách đọc bảng này:** đọc theo cột "Đặt ở đâu" là chính — dòng nào ghi "Chỉ server" thì tuyệt đối không xuất hiện trong frontend; dòng "chấp nhận được" là key được thiết kế để công khai nhưng phải kèm giới hạn.

> Publishable key (Firebase...) được thiết kế để lộ — bảo mật nằm ở **quyền hạn của key trên server** và các giới hạn (domain/HTTP referrer, App Check). API key server-side thì **không bao giờ** xuất hiện trong frontend, kể cả key "chỉ dùng cho test".

> **Tóm gọn 1 câu:** Phân loại trước khi đặt: secret thật chỉ sống ở server, key công khai thì kèm giới hạn, config thường thì thoải mái — bundle frontend là vali ai cũng mở được.

## Sai lầm phổ biến: giấu key trong environment.ts

Mục này kể về cái bẫy "nghe có vẻ hợp lý" mà rất nhiều dev dính. Đọc để khỏi lặp lại.

> 📄 **Code ví dụ:** [`examples/02-sai-lam-pho-bien-giau-key-trong-environment.ts`](examples/02-sai-lam-pho-bien-giau-key-trong-environment.ts)

`ng build` chỉ là **thay text** vào bundle — không mã hóa, không che giấu; giống viết thư rồi chỉ gấp giấy lại chứ không bỏ phong bì. .gitignore cũng không cứu được key đã commit: vào GitHub search tên key là ra. Nếu lỡ commit: **revoke và xoay key ngay**, history vẫn còn đó.

## Kiến trúc đúng: secret nằm sau backend

Mục này nói về vị trí đúng của secret trong sơ đồ tổng thể. Đọc để hình dung lần lượt: frontend gọi ai, ai giữ chìa khóa.

```
Angular (public) ── HTTPS ──► API Backend (secret) ──► Thanh toán, DB, LLM...
                              ▲
                       key nằm ở đây
```

- Angular chỉ gọi API của **chính bạn** (`/api/payments`); server đích đến gọi service bên thứ ba với secret giữ ở env var.
- Cần gọi service third-party trực tiếp từ browser? Đi qua **backend-for-frontend (BFF)**: một endpoint mỏng giữ key, kèm rate-limit và kiểm tra session.

> 📄 **Code ví dụ:** [`examples/03-kien-truc-ung-secret-nam-sau-backend.ts`](examples/03-kien-truc-ung-secret-nam-sau-backend.ts)

## Environment trong Angular v22

Ví von dễ nhớ cho cả mục trên: Angular là lễ tân, không được cầm chìa khóa két sắt; muốn mở két thì nhờ nhân viên phía sau (backend) — lễ tân chỉ đưa yêu cầu và nhận kết quả.

> **Tóm gọn 1 câu:** Secret cầm ở backend, frontend chỉ gọi API của chính mình — cần gọi third-party trực tiếp thì dựng BFF làm "người giữ chìa khóa".

## Environment trong Angular v22

Mục này nói về "hộp config" chính thức của Angular. Đọc để biết hộp này chứa được gì và tuyệt đối không được chứa gì.

Angular CLI sinh `environments/` khi bạn bật tùy chọn qua `ng g environments` (từ v15 environment không sinh mặc định). Dùng để chứa **cấu hình công khai**:

> 📄 **Code ví dụ:** [`examples/04-environment-trong-angular-v22.sh`](examples/04-environment-trong-angular-v22.sh)

> 📄 **Code ví dụ:** [`examples/05-environment-trong-angular-v22.ts`](examples/05-environment-trong-angular-v22.ts)

> 📄 **Code ví dụ:** [`examples/06-environment-trong-angular-v22.sh`](examples/06-environment-trong-angular-v22.sh)

> Chỉ đặt trong `environment.*.ts` những thứ đã được phân loại "công khai" ở bảng trên. Muốn cấm git commit cấu hình thật: giữ `environment.prod.ts` chỉ chứa placeholder, inject giá trị thật lúc deploy.

## Runtime config — một bundle, nhiều môi trường

Cách build một lần cho mọi môi trường (container/k8s): inject config lúc **khởi động**, đọc từ `window` hoặc file JSON mount vào.

> 📄 **Code ví dụ:** [`examples/07-runtime-config-mot-bundle-nhieu-moi-truong.ts`](examples/07-runtime-config-mot-bundle-nhieu-moi-truong.ts)

> 📄 **Code ví dụ:** [`examples/08-runtime-config-mot-bundle-nhieu-moi-truong.ts`](examples/08-runtime-config-mot-bundle-nhieu-moi-truong.ts)

> 📄 **Code ví dụ:** [`examples/09-runtime-config-mot-bundle-nhieu-moi-truong.json`](examples/09-runtime-config-mot-bundle-nhieu-moi-truong.json)

Từ Angular v20, `provideAppInitializer` là cách hiện đại thay `APP_INITIALIZER` — trả về Promise/Observable, Angular chờ hoàn tất trước khi bootstrap.

> **Tóm gọn 1 câu:** Runtime config cho phép build một lần, rồi mỗi môi trường "tiêm" config riêng lúc khởi động — một bundle chạy khắp mọi nơi.

## Secrets trong CI/CD và container

Mục này nói về hành trình của secret sau khi rời máy dev. Đọc để biết giữ key an toàn trên CI và trong container — nơi rất nhiều vụ leak bắt đầu.

- **Không commit** file env thật; commit `.env.example` với placeholder.
- CI (GitHub Actions): dùng **repository secrets**, inject lúc deploy — không in ra log:

> 📄 **Code ví dụ:** [`examples/10-secrets-trong-ci-cd-va-container.yaml`](examples/10-secrets-trong-ci-cd-va-container.yaml)

- Container: truyền secret qua runtime (k8s Secret, docker secret), **không** `ENV` vào image — image cũ/ai kéo được image là đọc được.
- Cục dev: `.env` vào `.gitignore`; dùng dotenv ở server, nhưng chỉ load biến có prefix cho phép sang client nếu thật sự cần.

## Key công khai vẫn phải giới hạn

Kể cả key "được phép lộ", luôn thêm lớp giới hạn:

- Google Maps: chặn theo HTTP referrer + quota.
- Firebase: Security Rules chặt, bật **App Check** để chỉ app thật dùng được key.
- Chạy `npm audit`/bật Dependabot — key hợp lệ + dependency độc là combo thường gặp trong các vụ leak.

> **Tóm gọn 1 câu:** Key "được phép lộ" vẫn phải đeo dây an toàn: giới hạn referrer, quota, Security Rules và App Check.

## Checklist

- [ ] `grep -r` token/key trên `dist/` trước khi deploy (thêm vào CI pipeline).
- [ ] Secret thật chỉ nằm ở server: env var, secret manager, không trong bundle.
- [ ] Một bundle cho mọi môi trường: dùng runtime config thay `environment.prod`.
- [ ] Key công khai có giới hạn domain/referrer/quota.
- [ ] Lệch tay lộ key? Xoay ngay + audit lịch sử git.

## Tham khảo

- [Angular — Configure application environments](https://angular.dev/tools/cli/environments)
- [OWASP Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)
- [12-Factor App — Config](https://12factor.net/config)
- [Angular — provideAppInitializer](https://angular.dev/api/core/provideAppInitializer)
