const data = resource({
  params: () => ({ id: someSignal() }), // đúng: params function
  loader: async ({ params }) => {
    return await fetchData(params.id);
  }
});
