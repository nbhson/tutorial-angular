@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-container
      [ngComponentOutlet]="currentComponent"
      [ngComponentOutletInputs]="inputs"
      [ngComponentOutletOutputs]="outputs"
    />
  `
})
export class DashboardComponent {
  currentComponent = AdminPanelComponent;
  inputs = { data: this.data };
  outputs = {
    onAction: (event: any) => this.handleAction(event)
  };
}
