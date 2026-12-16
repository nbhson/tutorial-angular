// ✅ ĐÚNG - required input không có default value, dùng `!` (definite assignment)
@Component(...)
export class App {
  @Input({ required: true }) title!: string;
}
