export class OrderComponent {
  items = signal<CartItem[]>([]);
  total = computed(() =>
    this.items().reduce((sum, i) => sum + i.price * i.qty, 0)
  ); // items() không đổi → lần đọc sau trả cache, không tính lại
}
