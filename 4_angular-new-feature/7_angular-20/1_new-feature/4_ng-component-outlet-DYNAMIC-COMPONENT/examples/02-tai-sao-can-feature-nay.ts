// Trước Angular 20 - Phức tạp!
@Component({
  selector: 'app-dashboard',
  template: `<div #container></div>`
})
export class DashboardComponent implements AfterViewInit {
  @ViewChild('container', { read: ViewContainerRef })
  container!: ViewContainerRef;

  ngAfterViewInit() {
    const factory = this.componentFactoryResolver.resolveComponentFactory(
      AdminPanelComponent
    );
    this.container.clear();
    const componentRef = this.container.createComponent(factory);
    componentRef.instance.data = this.data;
  }
}
