user = httpResource<User>(() => {
  const id = this.userId();
  // Transform URL params ở đây
  return {
    url: `/api/users/${id}`,
    method: 'GET',
    headers: { 'X-Request-Id': crypto.randomUUID() }
  };
});
