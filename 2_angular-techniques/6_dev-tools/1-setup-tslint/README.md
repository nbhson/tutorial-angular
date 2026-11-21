# ESLint + @angular-eslint — Flat Config (v22)

> Nguồn: https://github.com/angular-eslint/angular-eslint — https://angular.dev/cli/lint — https://eslint.org/docs/latest/use/migrate-to-9.0

## TSLint đã khai tử

Mục này nói về việc TSLint đã "nghỉ hưu" vĩnh viễn. Đọc để khỏi mất công tìm cách revive nó — mọi con đường hiện nay đều dẫn tới ESLint.

TSLint chính thức discontinued từ 2021 (Palantir dừng phát triển), codebase Angular đã xóa hoàn toàn. Ví von: TSLint giống một mẫu điện thoại ngừng hỗ trợ cập nhật — máy vẫn bật được, nhưng không ai vá lỗi hay làm app mới cho nó nữa. Mọi project Angular hiện đại dùng **ESLint** — và từ Angular v22 / `@angular-eslint` v22, chỉ hỗ trợ **ESLint v9/v10 flat config** (`eslint.config.js`). eslintrc (`.eslintrc.json`) đã không còn được hỗ trợ.

> **Tóm gọn 1 câu:** TSLint chết từ 2021 — từ Angular 22 mọi lint đều qua ESLint v9/v10 với flat config `eslint.config.js`.

## Cài đặt từ đầu (project mới)

Mục này nói về bước khởi động: cài bộ lint cho project mới. Đọc để có bộ cài chuẩn ngay từ ngày đầu.

> 📄 **Code ví dụ:** [`examples/01-cai-at-tu-au-project-moi.sh`](examples/01-cai-at-tu-au-project-moi.sh)

## eslint.config.js — cấu hình flat config

Mục này nói về "bộ não" của ESLint đời mới. Đọc để hiểu flat config tổ chức rules thế nào — khác hoàn toàn file .eslintrc cũ.

File gốc của mỗi Angular project (sinh tự động, hoặc bạn viết tay):

> 📄 **Code ví dụ:** [`examples/02-eslint-config-js-cau-hinh-flat-config.js`](examples/02-eslint-config-js-cau-hinh-flat-config.js)

### Giải thích các khối

**`@eslint/js`** — core rules của ESLint (no-undefined, no-eval...).  
**`typescript-eslint`** — parser và rules cho TypeScript (no-unused-vars, no-explicit-any...).  
**`angular.configs.tsRecommended`** — rules áp dụng cho `.ts` files: lifecycle interface implement, no-input-rename, no-output-rename, prefer-control-flow, `inject()` at top of class.  
**`angular.configs.templateRecommended/templateAccessibility`** — rules cho `.html`: no-negated-true, alt-text, click-events-have-key-events (WCAG).  
**`processor: angular.processInlineTemplates`** — magic của angular-eslint: trích inline template từ file TS và lint bằng rules HTML, báo lỗi đúng vị trí dòng trong TS. Không cần cấu hình thêm.

Ví von cho flat config: nếu eslintrc cũ là những tủ hồ sơ phân tầng riêng lẻ, flat config là một bảng tính duy nhất — mỗi dòng (block) khai báo rõ "áp dụng cho file nào, chạy rules nào", đọc từ trên xuống.

> **Tóm gọn 1 câu:** Flat config là một file `eslint.config.js` duy nhất, chia block theo loại file — TS dùng rules typescript + angular, HTML dùng rules template, còn processor inline template lo cả template viết trong file TS.

## Chạy lint

Mục này nói về cách vận hành bộ lint hằng ngày. Đọc để nhớ vài lệnh và cờ thường dùng.

> 📄 **Code ví dụ:** [`examples/03-chay-lint.sh`](examples/03-chay-lint.sh)

> 📄 **Code ví dụ:** [`examples/04-chay-lint.json`](examples/04-chay-lint.json)

## Override cho thư viện/library

> 📄 **Code ví dụ:** [`examples/05-override-cho-thu-vien-library.js`](examples/05-override-cho-thu-vien-library.js)

## Các rule quan trọng của @angular-eslint

> 📄 **Code ví dụ:** [`examples/06-cac-rule-quan-trong-cua-angular-eslint.json`](examples/06-cac-rule-quan-trong-cua-angular-eslint.json)

## Di chuyển từ tslint.json cũ

> 📄 **Code ví dụ:** [`examples/07-di-chuyen-tu-tslint-json-cu.sh`](examples/07-di-chuyen-tu-tslint-json-cu.sh)

Schematic cố gắng map rule TSLint sang rule ESLint tương đương (không hoàn hảo — cần review lại sau đó).

> **Tóm gọn 1 câu:** Có schematic chuyển tslint.json sang ESLint giúp bạn — nhưng nó chỉ "dịch thô", bắt buộc review lại từng rule sau khi chạy.

## Cấu hình trong CI/CD

Mục này nói về việc đưa lint vào pipeline. Đọc để hiểu tại sao lint nên chạy tự động trước khi code kịp vào main.

> 📄 **Code ví dụ:** [`examples/08-cau-hinh-trong-ci-cd.yaml`](examples/08-cau-hinh-trong-ci-cd.yaml)

## Lỗi thường gặp

- **"Could not find 'processInlineTemplates'"** — thiếu `processor: angular.processInlineTemplates` trong block `*.ts`.
- **"No files matching '**/*.ts'"** — thiếu `files: ['**/*.ts']` trong config block.
- **"plugin:@angular-eslint/* not found"** — cố dùng `extends: ['plugin:@angular-eslint/recommended']` kiểu eslintrc trong flat config. Flat config dùng `...angular.configs.tsRecommended`.
- **Conflicting rules giữa typescript-eslint và angular-eslint** — bỏ `@typescript-eslint/no-unused-vars` và dùng `@angular-eslint/component-class-suffix` thay vì cấu hình trùng lặp.

> **Tóm gọn 1 câu:** Lỗi flat config hầu hết là "cú pháp đời mới gọi bằng cú pháp đời cũ" — nhớ `...angular.configs.tsRecommended` và `processor: angular.processInlineTemplates` là thoát 80% rắc rối.

## Checklist

- [ ] Đã gỡ `tslint.json` (nếu có).
- [ ] File `eslint.config.js` có `files: ['**/*.ts']` + `processor: angular.processInlineTemplates`.
- [ ] Có block `files: ['**/*.html']` cho template rules.
- [ ] Chạy `ng lint --fix` không lỗi.

## Tham khảo

- [angular-eslint README](https://github.com/angular-eslint/angular-eslint)
- [Configuring ESLint for Angular](https://github.com/angular-eslint/angular-eslint/blob/main/docs/CONFIGURING_ESLINT.md)
- [eslint.org — Migrate to flat config](https://eslint.org/docs/latest/use/migrate-to-9.0)
