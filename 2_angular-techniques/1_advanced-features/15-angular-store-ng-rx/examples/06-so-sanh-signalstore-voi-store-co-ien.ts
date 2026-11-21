// CỔ ĐIỂN (Redux-style) — ~4 file, nhiều boilerplate
// actions.ts / reducer.ts / effects.ts / selectors.ts
export const loadFlights = createAction('[Flights] Load');
export const loadFlightsSuccess = createAction(
  '[Flights API] Load Success',
  props<{ flights: Flight[] }>(),
);

// SIGNALSTORE — 1 file, type-safe tự động
export const FlightsStore = signalStore(
  withState({ flights: [], loading: false }),
  withMethods((store, api = inject(FlightService)) => ({
    async load() {
      patchState(store, { loading: true });
      patchState(store, { flights: await api.getAll(), loading: false });
    },
  })),
);
