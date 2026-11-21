@NgModule({
  providers: [
    { provide: Computer, useClass: Computer },
    { provide: Server, useExisting: Computer }
  ]
})
