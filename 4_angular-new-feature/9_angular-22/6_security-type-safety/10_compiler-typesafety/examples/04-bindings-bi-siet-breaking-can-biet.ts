// ❌ Trước v22 lỡ bind được, v22 throw:
// <div [data-foo]="x"> — data- attributes không bind inputs/outputs nữa
// inputs/outputs trùng nhau — throw lúc compile (NG8023 cho selectors trùng)
// `in` trong template expression — throw
