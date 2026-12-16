// Theo dõi đồng thời nhiều signals
effect(() => {
  console.log(Date.now(), this.signalInput(), this.signalCount());
});

// Hoặc theo dõi riêng lẻ
effect(() => {
  console.log(Date.now(), this.signalInput());
});

effect(() => {
  console.log(Date.now(), this.signalCount());
});
