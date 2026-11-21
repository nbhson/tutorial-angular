// Load plugin với scoped injector
loadPlugin(config: PluginConfig): Injector {
  return Injector.create({
    providers: [
      { provide: PLUGIN_CONFIG, useValue: config },
      { provide: PluginService, deps: [PLUGIN_CONFIG] },
    ],
    parent: this.rootInjector
  });
}

// Unload plugin - cleanup tự động
unloadPlugin(injector: Injector) {
  injector.destroy(); // Cleanup tất cả plugin services
}
