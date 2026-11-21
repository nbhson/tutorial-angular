// Cũ syntax — array (vẫn support)
@Component({
  styles: [`
    h2 {
      color: red;
      font-size: 24px;
    }
  `]
})

// New syntax — string gọn hơn
@Component({
  styles: `
    h2 {
      color: red;
      font-size: 24px;
    }
  `
})
