// ============================================================================
// COMPUTED SIGNALS — Angular Signal
// ============================================================================
//
// computed() tạo ra một "derived signal" — giá trị được tính toán từ một
// hoặc nhiều signal khác, và tự động cập nhật khi các signal nguồn thay đổi.
//
// Đặc điểm quan trọng:
//   1. Read-only — không có setter, chỉ đọc.
//   2. Memoization — cache kết quả, chỉ tính lại khi dependency thay đổi.
//   3. Lazy evaluation — chỉ tính khi bạn gọi computed() (đọc giá trị).
//   4. Nesting — có thể lồng computed() với computed() khác.
//
// ⚠️  QUY TẮC VÀNG — Conditional Read Gotcha:
//
//    Angular Signal tracking hoạt động theo cơ chế "read-based": mỗi lần
//    bạn gọi signal(), Angular ghi nhận đó là dependency. Nếu signal bị
//    bỏ qua trong một nhánh if/else, nó KHÔNG được tracking.
//
//    → Luôn đọc signal ở đầu function, trước bất kỳ điều kiện nào.
//
// ============================================================================

// ============================================================================
// ❌ SAI — Conditional Read Gotcha (Version 1)
// ============================================================================
//
//    derivedCounter = computed(() => {
//      if (this.multiplier() < 10) return 0;
//      return this.counter() * this.multiplier();
//    });
//
//    ❌ Vấn đề: dependency tracking phụ thuộc vào code path đầu tiên.
//
//    Giả sử multiplier = 5 (nhỏ hơn 10):
//      - Lần chạy đầu tiên → nhánh if được chọn → counter() KHÔNG được gọi
//      - Angular chỉ ghi nhận multiplier là dependency, KHÔNG ghi nhận counter
//      - Khi counter thay đổi → derivedCounter vẫn là 0 (stale value!)
//
//    Timeline:
//      multiplier = 5  →  derivedCounter = 0    ✅
//      counter = 100   →  derivedCounter = 0    ❌ (không re-compute!)
//      multiplier = 15 →  derivedCounter = 1500  ✅ (nhưng đã quá muộn)
//
// ============================================================================

counter = signal(0);
multiplier = signal(5);

// ❌ BAD — counter() chỉ được đọc khi multiplier >= 10
// Khi multiplier < 10, counter() bị bỏ qua → không được tracking
derivedCounter = computed(() => {
  if (this.multiplier() < 10) return 0;
  return this.counter() * this.multiplier();  // counter() không được gọi ở nhánh này!
});

// ============================================================================
// ✅ ĐÚNG — Unconditional Read (Version 2)
// ============================================================================
//
//    derivedCounter = computed(() => {
//      const count = this.counter();          // ← đọc UNCONDITIONALLY
//      if (this.multiplier() < 10) return 0;
//      return count * this.multiplier();
//    });
//
//    ✅ Tại sao đúng:
//      - counter() được gọi ngay từ đầu, bất kể nhánh nào
//      - Angular ghi nhận cả counter và multiplier là dependency
//      - Khi counter thay đổi → computed luôn re-evaluate
//
//    Timeline:
//      multiplier = 5  →  derivedCounter = 0    ✅
//      counter = 100   →  derivedCounter = 0    ✅ (re-compute đúng)
//      multiplier = 15 →  derivedCounter = 1500  ✅
//
// ============================================================================

// ✅ GOOD — đọc counter() UNCONDITIONALLY ở đầu function
derivedCounter = computed(() => {
  const count = this.counter();  // ← đọc trước, bất kể điều kiện
  if (this.multiplier() < 10) return 0;
  return count * this.multiplier();
});
