export class ProductComponent implements OnInit, OnDestroy {
  subscription = Subscription.EMPTY;

  constructor(private activatedRouter: ActivatedRoute) {
  }

  ngOnInit(): void {
    this.subscription = this.activatedRouter.queryParamMap.pipe(
      mergeMap(query => {
        // do something with query
        console.log(query);
        return interval(1000);
      })
    ).subscribe({
      next: data => {
        console.log(data);
      }
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
