// Component class - bị buộc phải thêm property chỉ vì template cần
export class AppComponent {
  // Business logic
  user = signal<User | null>(null);

  // ❌ Presentation logic bị "lạc" vào class
  get fullName(): string {
    return this.user()?.firstName + ' ' + this.user()?.lastName;
  }
  get isLoggedIn(): boolean {
    return this.user() !== null;
  }
  get displayItems(): string {
    return this.items().length + ' sản phẩm';
  }
}
