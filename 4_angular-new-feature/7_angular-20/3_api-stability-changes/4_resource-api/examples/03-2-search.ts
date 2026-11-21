@Component({
  selector: 'app-search',
  template: `
    <input [value]="query()" (input)="onSearch($event)" />
    @if (results.isLoading()) {
      <p>Searching...</p>
    } @else {
      @for (item of results.value(); track item.id) {
        <div>{{ item.name }}</div>
      }
    }
  `
})
export class SearchComponent {
  query = signal('');

  results = resource({
    params: () => ({ q: this.query() }),
    loader: async ({ params }) => {
      if (!params.q) return [];
      const res = await fetch(`/api/search?q=${encodeURIComponent(params.q)}`);
      return res.json();
    }
  });

  onSearch(event: Event) {
    this.query.set((event.target as HTMLInputElement).value);
  }
}
