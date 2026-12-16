// Dùng update + spread để tạo object mới (immutable) khi data thật sự đổi
this.todosSignal.update(todos => todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

// Nếu cần tránh re-compute khi data giống nhau, truyền custom `equal`
state = signal({ id: 1, title: 'Angular' }, {
  equal: (a, b) => a.id === b.id && a.title === b.title,
});
