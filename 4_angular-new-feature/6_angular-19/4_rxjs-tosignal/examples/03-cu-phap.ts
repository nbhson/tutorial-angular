toSignal<T>(observable: Observable<T>, options?: {
  initialValue?: T;
  equal?: (a: T, b: T) => boolean;  // ← Custom equality mới
  injector?: Injector;
}): Signal<T>
