@Component({...})
export class SearchComponent {
  query = signal('');
  results = signal<string[]>([]);

  constructor() {
    effect(() => {
      const q = this.query();
      // ✅ Không cần allowSignalWrites nữa!
      this.results.set(this.filterResults(q));
    });
  }

  filterResults(q: string): string[] {
    return items.filter(item => item.includes(q));
  }
}
