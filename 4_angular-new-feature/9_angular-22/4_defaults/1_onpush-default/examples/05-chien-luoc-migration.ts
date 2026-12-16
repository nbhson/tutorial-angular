// Mỗi kết quả Eager là một ứng viên để chuyển sang OnPush
@Component({
  changeDetection: ChangeDetectionStrategy.Eager // ← Xóa đi và dùng signals
})
