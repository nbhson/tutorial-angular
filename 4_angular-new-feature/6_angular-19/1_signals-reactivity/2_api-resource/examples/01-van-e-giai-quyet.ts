// Cách truyền thống — nhiều boilerplate
items$ = this.route.paramMap.pipe(
  switchMap(params => this.http.get(`/api/items/${params.get('id')}`))
);
