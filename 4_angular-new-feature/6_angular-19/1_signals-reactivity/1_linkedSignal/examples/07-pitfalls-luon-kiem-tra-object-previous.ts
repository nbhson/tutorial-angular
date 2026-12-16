// pitfalls #1 — `previous` là object `{ source, value }`, KHÔNG phải giá trị thô:
// luôn kiểm tra nó tồn tại trước khi đọc.
// README mục "Lưu ý khi dùng (pitfalls)" — ý 1 (và liên quan ý 2: tránh truthy-check).
//
// Snippet nguyên văn trong README — dạng rút gọn, `{ ... }` là chỗ trống nên không biên dịch được:
if (previous && previous.value !== null) { ... }

// --- So sánh 3 cách đọc `previous` trong computation của linkedSignal ---

// ❌ Thiếu guard — `previous` là undefined ở lần chạy đầu tiên → runtime error
// if (previous.value !== null) { ... }

// ✅ Đúng: kiểm tra object tồn tại rồi mới đọc `.value`
// if (previous && previous.value !== null) { ... }

// ⚠️ Vẫn thiếu — truthy-check nuốt các giá trị falsy hợp lệ (0, '', false):
// const value = previous?.value || fallback;   // sai khi previous.value === 0

// Code thiệt dùng guard này: examples/02-src-app-app-component-ts-component-chinh.ts
// và bản chạy thật trong src/app/app.component.ts.
