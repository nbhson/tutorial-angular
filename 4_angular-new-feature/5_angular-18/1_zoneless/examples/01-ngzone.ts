// Angular tự động wrap event handler trong Zone.js
<button (click)="counter++">Click</button>

// Bên trong Angular làm như sau:
Zone.current.run(() => {
  // Event handler được thực thi trong NgZone
  this.counter++;
  // Sau đó trigger change detection
});
