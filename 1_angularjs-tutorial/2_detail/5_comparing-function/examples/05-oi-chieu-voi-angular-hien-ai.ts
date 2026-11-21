// Modern: signals tu biet thay doi — khong can $watch + angular.equals
@Injectable({ providedIn: 'root' })
export class ProfileStore {
  private http = inject(HttpClient);
  profile = signal<Profile | null>(null);
  original = signal<Profile | null>(null);

  // computed thay cho hasChanges() + angular.equals
  hasChanges = computed(() =>
    this.profile() !== null && this.profile() !== this.original()
  );

  load() {
    this.http.get<Profile>('/api/profile').subscribe(p => {
      this.profile.set(p);
      this.original.set(p);
    });
  }
}
