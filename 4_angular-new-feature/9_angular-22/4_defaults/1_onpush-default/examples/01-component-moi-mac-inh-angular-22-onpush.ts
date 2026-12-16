// Không cần changeDetection - OnPush là mặc định
@Component({
  selector: 'app-counter',
  template: `{{ count() }}`
})
export class Counter {
  count = signal(0); // OnPush + signals: cập nhật tự hoạt động
}
