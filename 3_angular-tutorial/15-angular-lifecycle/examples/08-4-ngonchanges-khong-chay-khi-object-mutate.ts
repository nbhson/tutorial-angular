// Khong trigger ngOnChanges (chi mutate)
this.config.timeout = 3000;

// Trigger ngOnChanges (new reference)
this.config = { ...this.config, timeout: 3000 };
