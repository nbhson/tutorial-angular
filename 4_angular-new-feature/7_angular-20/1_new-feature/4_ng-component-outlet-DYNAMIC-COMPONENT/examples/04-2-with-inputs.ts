@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-container
      [ngComponentOutlet]="currentComponent"
      [ngComponentOutletInputs]="componentInputs"
    />
  `
})
export class DashboardComponent {
  currentComponent = AdminPanelComponent;
  componentInputs = {
    title: 'Admin Dashboard',
    isAdmin: true,
    data: this.dashboardData
  };
}
