// Shape thật của SimpleChanges/SimpleChange trong source @angular/core từ Angular 21.0.0
// (PR #64535 "make SimpleChanges generic"). README mục "SimpleChanges generic là gì?".
// File tham khảo, KHÔNG phải demo chạy được — chép nguyên dạng từ declaration, phần
// "T[Key], tự unwrap signal input" là chú thích rút gọn của source.
//
// Điểm vàng: không truyền generic thì mọi thứ y như cũ (SimpleChange<any> theo index
// signature) — nâng cấp không vỡ code.
//
// Đọc tiếp: 01-tai-sao-can-thay-oi.ts (trước — any toàn tập),
// 02-tai-sao-can-thay-oi.ts (sau — typed), 04-component-class.ts (dùng thật).

// packages/core — từ v21
class SimpleChange<T = any> { previousValue: T; currentValue: T; firstChange: boolean; }

type SimpleChanges<T = unknown> = T extends object
  ? { [Key in keyof T]?: SimpleChange< /* T[Key], tự unwrap signal input */ > }
  : { [propName: string]: SimpleChange };  // ← signature cũ, giữ tương thích ngược
