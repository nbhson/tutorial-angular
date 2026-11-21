// Mỗi form field có scope riêng
createFieldInjector(field: FormField): Injector {
  return Injector.create({
    providers: [
      { provide: FIELD_CONFIG, useValue: field },
      { provide: FieldValidator, deps: [FIELD_CONFIG] },
      { provide: FieldFormatter, deps: [FIELD_CONFIG] },
    ],
    parent: this.formInjector
  });
}

// Khi xóa field - cleanup resources
removeField(fieldId: string) {
  const injector = this.fieldInjectors.get(fieldId);
  injector?.destroy();
  this.fieldInjectors.delete(fieldId);
}
