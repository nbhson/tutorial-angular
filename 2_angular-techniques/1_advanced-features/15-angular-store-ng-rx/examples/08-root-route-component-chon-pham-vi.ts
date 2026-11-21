// Toàn app
export const SessionStore = signalStore({ providedIn: 'root' }, ...);

// Theo route
providers: [FlightsStore] // trong route config

// Theo component — mỗi instance một store riêng
@Component({ providers: [EditorStore] })
export class EditorComponent {}
