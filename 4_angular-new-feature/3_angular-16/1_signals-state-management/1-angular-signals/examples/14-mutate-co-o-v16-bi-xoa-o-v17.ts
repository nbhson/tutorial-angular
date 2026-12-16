qtyAvailable = signal([1, 2, 3, 4, 5]);

// ✅ Thay thế mutate bằng update + spread operator
addQuantity() {
  this.qtyAvailable.update(prev => [...prev, prev[prev.length - 1] + 1]);
}

// ✅ Thay thế mutate cho object
selectedVehicle = signal({ id: 1, name: 'AT-AT', price: 10000 });

updatePrice() {
  // ❌ mutate (deprecated)
  // this.selectedVehicle.mutate(v => v.price = v.price + (v.price * 0.2));

  // ✅ update (cách đúng)
  this.selectedVehicle.update(prev => ({
    ...prev,
    price: prev.price + (prev.price * 0.2)
  }));
}
