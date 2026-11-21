const tempF2 = linkedSignal(() => (tempC() * 9) / 5 + 32, {
  set: (valF, rawSet) => {
    // Vừa write-back về source, vừa ghi trực tiếp để tránh recompute đắt đỏ
    tempC.set(((valF - 32) * 5) / 9);
    rawSet(valF);
  },
});
