ngOnInit() {
  button.addEventListener('click', () => {
    // Chạy ngoài NgZone
    // Zone.js không biết về event listener này
    // Không có change detection
  });
}
