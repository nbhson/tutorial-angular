// Cũ (vẫn support)
@Component({
  styleUrls: ['styles.css'],
  styles: [`h1 { color: red; }`]
})

// New syntax — gọn hơn
@Component({
  styleUrl: 'styles.css',       // string thay vì array
  styles: `h1 { color: red; }`  // string thay vì array
})
