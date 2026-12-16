// examples/01-cu-phap.ts — Dạng options đầy đủ
linkedSignal<S, D>({
  source: () => S,                        // signal nguồn — đổi là computation chạy lại
  computation: (source: S, previous?: { source: S; value: D }) => D,
  equal?: ValueEqualityFn<D>,             // tùy chọn: tự so sánh giá trị mới vs cũ
  debugName?: string,                     // tùy chọn: tên hiển thị trong DevTools
}): WritableSignal<D>

// Dạng shorthand — computation trực tiếp (không cần source tách riêng)
linkedSignal<D>(computation: () => D, options?: {
  equal?: ValueEqualityFn<D>,
  debugName?: string,
}): WritableSignal<D>
