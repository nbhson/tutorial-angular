# Tailwind CSS + Angular

> Nguồn: https://angular.dev/guide/tailwind

## Tổng quan
Tailwind v4 tích hợp qua `@tailwindcss/vite` (Vite pipeline là default từ v17). Không cần config cồng kềnh như v2/v3. Ví von: nếu tích hợp Tailwind ngày xưa giống lắp nội thất cả phòng, bây giờ chỉ là cắm sạc một ổ — plugin Vite là đủ chạy.

## Điểm chính
- Cài `@tailwindcss/vite` + `@tailwindcss/postcss` (tùy setup), import `"tailwindcss"` trong CSS global.
- Class tiện ích dùng trực tiếp trong template `@if/@for`.

> **Tóm gọn 1 câu:** Tailwind v4 trên Angular là chuyện "cài plugin Vite, import một dòng CSS" — hết thời config dài ba file như v2/v3.

## Ví dụ Code
> 📄 **Code ví dụ:** [`examples/01-vi-du-code.sh`](examples/01-vi-du-code.sh)

> 📄 **Code ví dụ:** [`examples/02-vi-du-code.css`](examples/02-vi-du-code.css)

> 📄 **Code ví dụ:** [`examples/03-vi-du-code.ts`](examples/03-vi-du-code.ts)

> 📄 **Code ví dụ:** [`examples/04-vi-du-code.html`](examples/04-vi-du-code.html)

## Tham khảo
- [Tailwind](https://angular.dev/guide/tailwind)
