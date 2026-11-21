// ❌ Cách cũ — phải dùng shared service
@Injectable({ providedIn: 'root' })
export class SharedDataService {
  data = signal<FighterList>({ ids: [], isSith: false });
}

// Parent set data
this.shared.data.set(fighterIds);

// Child inject service
constructor(private shared: SharedDataService) {}
