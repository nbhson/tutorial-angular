// Native DOM API, không biết gì về Angular
button.addEventListener('click', () => {
  // Chạy ngoài NgZone
  this.counter++;
  // Không có change detection
});
