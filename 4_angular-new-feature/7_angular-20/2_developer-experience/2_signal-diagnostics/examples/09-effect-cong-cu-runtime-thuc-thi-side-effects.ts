const count = signal(0);

// effect THỰC HIỆN một hành động khi count thay đổi
effect(() => {
  localStorage.setItem('count', count());  // Side effect: ghi localStorage
});

effect(() => {
  analytics.track('count_changed', count());  // Side effect: gửi analytics
});

effect(() => {
  document.title = `Count: ${count()}`;  // Side effect: cập nhật DOM
});
