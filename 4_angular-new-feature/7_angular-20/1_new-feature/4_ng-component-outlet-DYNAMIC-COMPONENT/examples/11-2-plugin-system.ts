@Component({
  imports: [NgComponentOutlet],
  template: `
    @for (plugin of activePlugins; track plugin.name) {
      <ng-container
        [ngComponentOutlet]="plugin.component"
        [ngComponentOutletInputs]="plugin.config"
        [ngComponentOutletOutputs]="plugin.handlers"
      />
    }
  `
})
export class PluginHostComponent {
  activePlugins = this.pluginService.getActivePlugins();
}
