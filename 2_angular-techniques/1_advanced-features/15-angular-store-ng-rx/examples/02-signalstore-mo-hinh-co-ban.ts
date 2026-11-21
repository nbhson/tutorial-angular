// flights.store.ts
import { signalStore, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
import { inject } from '@angular/core';
import { computed } from '@angular/core';
import { FlightService } from './flight.service';

export interface Flight {
  id: number;
  from: string;
  to: string;
  price: number;
}

interface FlightsState {
  flights: Flight[];
  filter: string;
  loading: boolean;
}

export const FlightsStore = signalStore(
  { providedIn: 'root' },

  // 1. State
  withState<FlightsState>({ flights: [], filter: '', loading: false }),

  // 2. Derived state
  withComputed(({ flights, filter }) => ({
    visible: computed(() =>
      flights().filter((f) => f.to.includes(filter()))
    ),
    totalPrice: computed(() =>
      flights().reduce((sum, f) => sum + f.price, 0)
    ),
  })),

  // 3. Methods — cách DUY NHẬT thay đổi state
  withMethods((store, flightService = inject(FlightService)) => ({
    setFilter(filter: string) {
      patchState(store, { filter });
    },
    async load() {
      patchState(store, { loading: true });
      const flights = await flightService.getAll();
      patchState(store, { flights, loading: false });
    },
  })),

  // 4. Hooks — lifecycle
  withHooks({
    onInit: async ({ load }) => {
      await load();
    },
  }),
);
