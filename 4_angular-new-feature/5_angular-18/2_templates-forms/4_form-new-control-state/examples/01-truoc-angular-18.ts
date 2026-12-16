// Cần subscribe riêng cho từng loại changes
control.valueChanges.subscribe(value => console.log('Value:', value));
control.statusChanges.subscribe(status => console.log('Status:', status));
