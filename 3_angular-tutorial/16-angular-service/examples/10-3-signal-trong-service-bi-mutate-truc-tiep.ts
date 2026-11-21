// Sai: component sua state cua service tu do
const items = this.cart.items(); // read-only signal tra ve array
items.push(newItem);             // mutate array ben trong signal!

// Dung: phai qua method cua service
this.cart.addItem(newItem);
