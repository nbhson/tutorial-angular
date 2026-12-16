// Cách mới — reactive, signal-based
items = resource({
  request: () => this.itemId(),
  loader: async (params) => {
    return await fetch(`/api/items/${params.request}`);
  }
});
