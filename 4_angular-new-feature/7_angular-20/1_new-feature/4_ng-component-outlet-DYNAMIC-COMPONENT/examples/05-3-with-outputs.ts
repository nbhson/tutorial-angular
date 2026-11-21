@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-container
      [ngComponentOutlet]="currentComponent"
      [ngComponentOutletInputs]="componentInputs"
      [ngComponentOutletOutputs]="componentOutputs"
    />
  `
})
export class DashboardComponent {
  currentComponent = UserPanelComponent;

  componentInputs = {
    title: 'User Dashboard'
  };

  componentOutputs = {
    onAction: (event: any) => this.handleAction(event),
    onLogout: () => this.handleLogout()
  };

  handleAction(event: any) {
    console.log('Action received:', event);
  }

  handleLogout() {
    console.log('User logged out');
  }
}
