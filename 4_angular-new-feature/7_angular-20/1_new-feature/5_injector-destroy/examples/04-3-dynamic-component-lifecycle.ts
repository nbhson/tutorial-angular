@Component({
  selector: 'app-plugin-host',
  template: `
    @for (plugin of activePlugins; track plugin.id) {
      <div [id]="'plugin-' + plugin.id">
        <!-- Dynamic plugin content -->
      </div>
    }
  `
})
export class PluginHostComponent {
  private injectors = new Map<string, Injector>();
  activePlugins: PluginConfig[] = [];

  loadPlugin(config: PluginConfig) {
    // Tạo injector riêng cho mỗi plugin
    const injector = Injector.create({
      providers: [
        { provide: PLUGIN_CONFIG, useValue: config },
        { provide: PluginDataService, deps: [PLUGIN_CONFIG] },
      ],
      parent: inject(EnvironmentInjector)
    });

    this.injectors.set(config.id, injector);
    this.activePlugins.push(config);
  }

  unloadPlugin(pluginId: string) {
    const injector = this.injectors.get(pluginId);
    if (injector) {
      injector.destroy(); // Cleanup plugin resources
      this.injectors.delete(pluginId);
      this.activePlugins = this.activePlugins.filter(p => p.id !== pluginId);
    }
  }

  ngOnDestroy() {
    // Cleanup tất cả plugins
    this.injectors.forEach(injector => injector.destroy());
    this.injectors.clear();
  }
}
