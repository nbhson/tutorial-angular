@Component({
  selector: 'app-heavy',
  template: `<div *ngIf="loading">Loading...</div>`
})
export class HeavyComponent implements OnInit, OnDestroy {
  loading = true;
  private destroy$ = new Subject<void>();

  ngOnInit() {
    this.loadData();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadData() {
    this.http.get('/api/heavy-data').pipe(
      takeUntil(this.destroy$)
    ).subscribe(data => {
      this.loading = false;
      this.data = data;
    });
  }
}
