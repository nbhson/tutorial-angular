const createOrder = httpResource(() => ({
  url: '/api/orders',
  method: 'POST',
  body: orderData()
}));

// Trigger
createOrder.reload();
