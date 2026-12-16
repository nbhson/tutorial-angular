const product = signal({
  name: '',
  price: 0,
  description: ''
});

const productForm = form(product, (path) => {
  required(path.name);
  minLength(path.name, 5);
  required(path.price);
  minLength(path.description, 20);
});
