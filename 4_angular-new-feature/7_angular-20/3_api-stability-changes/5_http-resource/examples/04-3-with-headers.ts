const data = httpResource(() => ({
  url: '/api/protected',
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token()}`
  }
}));
