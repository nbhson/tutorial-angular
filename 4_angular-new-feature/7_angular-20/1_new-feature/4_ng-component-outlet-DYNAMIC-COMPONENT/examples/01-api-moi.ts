@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-container [ngComponentOutlet]="currentComponent" />
  `
})
export class DashboardComponent {
  currentComponent = AdminPanelComponent;
}
