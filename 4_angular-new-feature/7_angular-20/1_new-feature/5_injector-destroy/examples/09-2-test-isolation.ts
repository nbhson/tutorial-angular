describe('DataService', () => {
  let injector: Injector;

  beforeEach(() => {
    injector = Injector.create({
      providers: [
        { provide: DataService, deps: [] },
        { provide: MockApiService, deps: [] },
      ]
    });
  });

  afterEach(() => {
    injector.destroy(); // Cleanup sau mỗi test
  });

  it('should fetch data', () => {
    const service = injector.get(DataService);
    expect(service).toBeTruthy();
  });
});
