// Kiểu KeyValue giờ tương thích với Partial<T> / optional properties,
// nên strict template + IDE autocomplete hoạt động chính xác hơn.
user = signal<Partial<User>>({ name: 'Nguyen Van A' });
