@Component({
  selector: 'app-dashboard',
  template: `<div>Dashboard</div>`
})
export class DashboardComponent implements OnDestroy {
  private customInjector: Injector;
  private logger: LoggerService;

  constructor() {
    // Tạo custom injector với scoped services
    this.customInjector = Injector.create({
      providers: [
        { provide: LoggerService, deps: [] },
        { provide: DataService, deps: [LoggerService] },
        { provide: CacheService, deps: [] },
      ],
      parent: inject(EnvironmentInjector)
    });

    this.logger = this.customInjector.get(LoggerService);
  }

  ngOnDestroy() {
    // Cleanup tất cả services trong custom injector
    this.customInjector.destroy();
  }
}
