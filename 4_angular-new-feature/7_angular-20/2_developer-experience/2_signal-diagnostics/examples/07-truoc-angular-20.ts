// Không có debug tools
const count = signal(0);

// Phải console.log thủ công
effect(() => {
  console.log('count changed:', count());
});
