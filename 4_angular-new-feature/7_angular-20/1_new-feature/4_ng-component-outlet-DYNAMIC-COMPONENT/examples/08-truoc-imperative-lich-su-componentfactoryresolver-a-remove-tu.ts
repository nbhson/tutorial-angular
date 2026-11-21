@Component({
  selector: 'app-dashboard',
  template: `<div #container></div>`
})
export class DashboardComponent implements AfterViewInit, OnDestroy {
  @ViewChild('container', { read: ViewContainerRef })
  container!: ViewContainerRef;

  private componentRef: ComponentRef<any>;

  constructor(
    private componentFactoryResolver: ComponentFactoryResolver,
    private injector: Injector
  ) {}

  ngAfterViewInit() {
    this.loadComponent(AdminPanelComponent);
  }

  loadComponent(component: Type<any>) {
    const factory = this.componentFactoryResolver.resolveComponentFactory(component);
    this.container.clear();
    this.componentRef = this.container.createComponent(factory);

    // Manual input/output binding
    this.componentRef.instance.data = this.data;
    this.componentRef.instance.onAction.subscribe((event: any) => {
      this.handleAction(event);
    });
  }

  ngOnDestroy() {
    if (this.componentRef) {
      this.componentRef.destroy();
    }
  }
}
