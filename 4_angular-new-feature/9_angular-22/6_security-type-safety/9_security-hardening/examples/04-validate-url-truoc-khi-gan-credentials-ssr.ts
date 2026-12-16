// Kẻ tấn công chèn leading Unicode whitespace (U+00A0) để qua mặt new URL() check
// nhưng platform-server trim khác WHATWG → thành //attacker.example/collect
const target = new URL(input, trustedOrigin);
if (target.origin !== trustedOrigin.origin) {
  throw new Error('Cross-origin request blocked');
}
// Nên strip leading unicode whitespace + validate input trước khi clone headers Authorization
