const count = signal(0);
const double = computed(() => count() * 2);
double();  // Tự cập nhật khi count thay đổi
