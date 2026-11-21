{
  provide: 'API_ENDPOINT',
  useClass: SupermanService,
  multi: true
},
{
  provide: 'API_ENDPOINT',
  useClass: BatmanService,
  multi: true
},
