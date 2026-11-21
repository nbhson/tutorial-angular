import { toSignal } from '@angular/core/rxjs-interop';

@Component({ template: '<span>{{ search() }}</span>' })
export class SearchComponent {
  query = signal('');
  private debounced$ = toObservable(this.search).pipe(
    debounceTime(300),
    switchMap((q) => this.api.search(q)),
  );
  results = toSignal(this.search$, { initialValue: [] }); // signal từ stream
}
