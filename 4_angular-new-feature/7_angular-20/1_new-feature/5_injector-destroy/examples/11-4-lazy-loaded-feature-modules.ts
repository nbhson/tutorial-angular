// Feature module với scoped services
loadFeature(featureName: string): Injector {
  return Injector.create({
    providers: [
      { provide: FEATURE_NAME, useValue: featureName },
      { provide: FeatureApiService, deps: [FEATURE_NAME] },
      { provide: FeatureCacheService, deps: [] },
    ],
    parent: this.appInjector
  });
}

// Unload feature
unloadFeature(injector: Injector) {
  injector.destroy(); // Cleanup feature-specific services
}
