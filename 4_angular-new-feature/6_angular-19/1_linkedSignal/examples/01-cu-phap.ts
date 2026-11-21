// Dạng options đầy đủ
linkedSignal<S, D>({
  source: () => S,
  computation: (source: S, previous?: { source: S; value: D }) => D,
  equal?: ValueEqualityFn<D>,
  debugName?: string,
}): WritableSignal<D>

// Dạng shorthand — computation trực tiếp (không cần source tách riêng)
linkedSignal<D>(computation: () => D, options?: {
  equal?: ValueEqualityFn<D>,
  debugName?: string,
}): WritableSignal<D>
