import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap } from 'rxjs';
import { tapResponse } from '@ngrx/operators';

withMethods((store, api = inject(FlightService)) => ({
  // RxJS flow — xử lý cancel, error, loading
  search: rxMethod<string>(
    pipe(
      debounceTime(300),
      switchMap((query) => api.search(query).pipe(
        tapResponse({
          next: (flights) => patchState(store, { flights, loading: false }),
          error: () => patchState(store, { loading: false }),
        }),
      )),
    ),
  ),
}))
