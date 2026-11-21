private route = inject(ActivatedRoute);

ngOnInit() {
  this.route.paramMap.subscribe(params => {
    this.loadUser(params.get('id')!); // chay lai khi doi id
  });
}
