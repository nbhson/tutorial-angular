// ✅ Angular 19 — custom equality function
const array = toSignal(array$, {
  initialValue: [],
  equal: (a, b) => a.length === b.length && a.every((v, i) => v === b[i])
});
array$.next([1, 2, 3]);
array$.next([1, 2, 3]); // Không trigger update!
