const items = resource({
  params: () => ({ cat: this.category() }),
  loader: async ({ params }) => {
    const res = await fetch(`/api/items?category=${params.cat}`);
    return res.json();
  },
  defaultValue: []  // Giá trị mặc định trước khi load xong
});
