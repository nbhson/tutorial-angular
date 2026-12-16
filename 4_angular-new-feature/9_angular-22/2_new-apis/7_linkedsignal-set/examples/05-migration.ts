// Pattern cũ vẫn chạy
const counter = linkedSignal(() => this.source());
counter.set(10);

// Pattern mới v22 — khi cần convert ngược / update parent
const tempF = linkedSignal(() => (tempC() * 9) / 5 + 32, {
  set: (valF) => tempC.set(((valF - 32) * 5) / 9),
});
