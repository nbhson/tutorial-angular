// ❌ Trước Angular 19 — mỗi emission đều trigger update
const array$ = new Subject<number[]>();
const array = toSignal(array$, { initialValue: [] });

array$.next([1, 2, 3]);
array$.next([1, 2, 3]); // Trigger update dù giá trị giống hệt!
